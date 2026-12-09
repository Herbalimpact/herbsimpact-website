/*!
 * blood-sugar-converter.js — blood sugar (glucose) converter mmol/L <-> mg/dL with general reference ranges (Herbal Impact).
 * Needs calc-kit.js (window.CalcKit in the browser, require() in Node for tests).
 * compute() and validate() are pure and tested in tests/blood-sugar-converter.test.js.
 * Facts checked 2026-12-07:
 *   Glucose molar mass 180.16 g/mol (KEGG C00267), so 1 mmol/L = 180.16 mg/L = 18.016 mg/dL (often rounded to 18).
 *   Adults without diabetes (ADA Standards of Care in Diabetes—2026, section 2, Tables 2.1 and 2.2):
 *     fasting (no food for 8 h): normal < 100 mg/dL (5.6 mmol/L); 100–125 (5.6–6.9) prediabetes range; >= 126 (7.0) diabetes range
 *     2 h after a 75 g glucose drink (OGTT): < 140 (7.8) normal; 140–199 (7.8–11.0) prediabetes range; >= 200 (11.1) diabetes range
 *     random: >= 200 (11.1) with classic symptoms = diabetes range
 *     WHO puts the lower fasting limit of the prediabetes range at 110 mg/dL (6.1 mmol/L) — mentioned in the text.
 *   People with diabetes (ADA 2026, section 6, Tables 6.2–6.4, many non-pregnant adults):
 *     before meals 80–130 mg/dL (4.4–7.2 mmol/L); peak after meals < 180 (10.0); time in range 70–180 (3.9–10.0)
 *     low (level 1) < 70 (3.9); very low (level 2) < 54 (3.0)
 * Each band is compared in the unit the person typed (mmol/L to 1 dp, mg/dL to a whole number), exactly as ADA
 * prints both, so 11.1 mmol/L and 200 mg/dL both count as "diabetes range" (11.1 x 18.016 = 199.98).
 */
(function (root, factory) {
  var K = (typeof module === 'object' && module.exports) ? require('./calc-kit.js') : root.CalcKit;
  var api = factory(K);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.SugarCalc = api; api.wire(); }
})(typeof self !== 'undefined' ? self : this, function (K) {
  'use strict';

  var FACTOR = 18.016; // mg/dL per mmol/L (180.16 g/mol / 10)
  var LIMITS = { mmol: [1, 50], mg: [18, 900] };

  // Band edges, written as in ADA 2026 in both units. Each band: reading >= from (inclusive) and <= to (inclusive).
  // `from`/`to` pairs are [mmol, mg]. null = no limit.
  var LOWS = [
    { key: 'veryLow', from: null, to: [2.9, 53] },
    { key: 'low', from: [3.0, 54], to: [3.8, 69] }
  ];
  var BANDS = {
    none: {
      fasting: [
        { key: 'normal', from: [3.9, 70], to: [5.5, 99] },
        { key: 'pre', from: [5.6, 100], to: [6.9, 125] },
        { key: 'diab', from: [7.0, 126], to: null }
      ],
      after: [
        { key: 'normal', from: [3.9, 70], to: [7.7, 139] },
        { key: 'pre', from: [7.8, 140], to: [11.0, 199] },
        { key: 'diab', from: [11.1, 200], to: null }
      ],
      random: [
        { key: 'noSign', from: [3.9, 70], to: [11.0, 199] },
        { key: 'highRandom', from: [11.1, 200], to: null }
      ]
    },
    diabetes: {
      fasting: [
        { key: 'belowTarget', from: [3.9, 70], to: [4.3, 79] },
        { key: 'inTarget', from: [4.4, 80], to: [7.2, 130] },
        { key: 'aboveTarget', from: [7.3, 131], to: null }
      ],
      after: [
        { key: 'inTarget', from: [3.9, 70], to: [9.9, 179] },
        { key: 'aboveTarget', from: [10.0, 180], to: null }
      ],
      random: [
        { key: 'inRange', from: [3.9, 70], to: [10.0, 180] },
        { key: 'aboveRange', from: [10.1, 181], to: null }
      ]
    }
  };
  // How worried to be: 'ok' | 'watch' | 'see' | 'low' | 'urgent' (used for colour and the advice line).
  var LEVEL = {
    veryLow: 'urgent', low: 'low', normal: 'ok', pre: 'watch', diab: 'see', noSign: 'ok', highRandom: 'see',
    belowTarget: 'watch', inTarget: 'ok', aboveTarget: 'watch', inRange: 'ok', aboveRange: 'watch'
  };

  var W = {
    en: {
      big: { mmol: 'Your reading in mg/dL', mg: 'Your reading in mmol/L' },
      reading: 'Your reading', same: 'The same reading in',
      meaning: 'What this reading usually means',
      when: { fasting: 'Fasting (no food for 8+ hours) or before a meal', after: 'About 2 hours after eating', random: 'Any time of day (random)' },
      whenLabel: 'When it was taken',
      band: {
        veryLow: 'Very low blood sugar (below 3.0 mmol/L or 54 mg/dL)',
        low: 'Low blood sugar (below 3.9 mmol/L or 70 mg/dL, the alert level used in diabetes care)',
        normal: 'In the usual range for people without diabetes',
        pre: 'Above the usual range: the "prediabetes" range',
        diab: 'In the diabetes range',
        noSign: 'No warning sign from this one reading',
        highRandom: 'High: in the diabetes range for a random reading',
        belowTarget: 'A little below the usual target before meals (4.4–7.2 mmol/L)',
        inTarget: 'Within the usual target for people with diabetes',
        aboveTarget: 'Above the usual target for people with diabetes',
        inRange: 'Within the usual "time in range" band (3.9–10.0 mmol/L)',
        aboveRange: 'Above the usual "time in range" band (3.9–10.0 mmol/L)'
      },
      advice: {
        urgent: 'This is very low. Eat or drink something sugary now (for example juice, soda that is not diet, or glucose tablets), check again after 15 minutes, and get medical help at once if you feel confused, faint or cannot swallow.',
        low: 'This is lower than usual. If you take diabetes medicine, follow your low-sugar plan: eat or drink some quick sugar (for example half a cup, about 120 ml, of juice or regular soda), check again after 15 minutes, then eat a snack or meal. If low readings keep happening, talk to your doctor.',
        see: 'Please talk to a doctor or health worker soon. One meter reading cannot diagnose diabetes: a doctor confirms it with a lab test, usually repeated on another day.',
        watch: 'Keep an eye on it. Check again another day and discuss your readings with a doctor or health worker at your next visit.',
        ok: 'Good. Keep checking as your health worker advises.'
      },
      targetNote: 'Your own target may be different. Follow the target your doctor gave you.',
      share: 'My blood sugar reading',
      err: { mmol: 'Enter a reading from 1 to 50 mmol/L.', mg: 'Enter a reading from 18 to 900 mg/dL.' },
      hint: { mmol: 'A number this big looks like mg/dL. Try choosing "mg/dL" above.', mg: 'A number this small looks like mmol/L. Try choosing "mmol/L" above.' },
      checked: 'Facts last checked'
    },
    sw: {
      big: { mmol: 'Kipimo chako kwa mg/dL', mg: 'Kipimo chako kwa mmol/L' },
      reading: 'Kipimo chako', same: 'Kipimo hichohicho kwa',
      meaning: 'Kipimo hiki kwa kawaida kina maana gani',
      when: { fasting: 'Ukiwa hujala kwa saa 8 au zaidi (fasting), au kabla ya mlo', after: 'Karibu saa 2 baada ya kula', random: 'Wakati wowote wa siku (random)' },
      whenLabel: 'Ulipima lini',
      band: {
        veryLow: 'Sukari iko chini sana (chini ya 3.0 mmol/L au 54 mg/dL)',
        low: 'Sukari iko chini (chini ya 3.9 mmol/L au 70 mg/dL, kiwango cha tahadhari kwa wenye kisukari)',
        normal: 'Iko kwenye kiwango cha kawaida kwa mtu asiye na kisukari',
        pre: 'Iko juu ya kiwango cha kawaida: kiwango cha "dalili za awali za kisukari" (prediabetes)',
        diab: 'Iko kwenye kiwango cha kisukari (diabetes)',
        noSign: 'Kipimo hiki kimoja hakionyeshi dalili ya hatari',
        highRandom: 'Iko juu: kiwango cha kisukari kwa kipimo cha wakati wowote',
        belowTarget: 'Iko chini kidogo ya lengo la kawaida kabla ya mlo (4.4–7.2 mmol/L)',
        inTarget: 'Iko ndani ya lengo (target) la kawaida kwa mwenye kisukari',
        aboveTarget: 'Iko juu ya lengo (target) la kawaida kwa mwenye kisukari',
        inRange: 'Iko ndani ya kiwango kinachotakiwa siku nzima (time in range: 3.9–10.0 mmol/L)',
        aboveRange: 'Iko juu ya kiwango kinachotakiwa siku nzima (time in range: 3.9–10.0 mmol/L)'
      },
      advice: {
        urgent: 'Sukari iko chini sana. Kula au kunywa kitu chenye sukari sasa hivi (mfano juisi, soda isiyo ya "diet", au vidonge vya glukosi). Pima tena baada ya dakika 15. Ukihisi kuchanganyikiwa, kuzimia au huwezi kumeza, tafuta msaada wa matibabu mara moja.',
        low: 'Sukari iko chini kuliko kawaida. Kama unatumia dawa za kisukari, fuata mpango wako wa sukari ikishuka: kula au kunywa sukari ya haraka (mfano nusu kikombe, karibu mililita 120, cha juisi au soda ya kawaida), pima tena baada ya dakika 15, kisha kula kitafunwa au mlo. Kama sukari inashuka mara kwa mara, mwambie daktari wako.',
        see: 'Tafadhali onana na daktari au mtaalamu wa afya mapema. Kipimo kimoja cha mashine ya nyumbani (glucometer) hakitoshi kusema una kisukari. Daktari anathibitisha kwa kipimo cha maabara, mara nyingi kinarudiwa siku nyingine.',
        watch: 'Endelea kufuatilia. Pima tena siku nyingine, kisha zungumza na daktari au mtaalamu wa afya kuhusu vipimo vyako utakapomwona.',
        ok: 'Vizuri. Endelea kupima kama mtaalamu wako wa afya anavyokushauri.'
      },
      targetNote: 'Lengo lako binafsi linaweza kuwa tofauti. Fuata lengo ulilopewa na daktari wako.',
      share: 'Kipimo changu cha sukari',
      err: { mmol: 'Andika kipimo kati ya 1 na 50 mmol/L.', mg: 'Andika kipimo kati ya 18 na 900 mg/dL.' },
      hint: { mmol: 'Namba kubwa hivi inaonekana ni mg/dL. Jaribu kuchagua "mg/dL" hapo juu.', mg: 'Namba ndogo hivi inaonekana ni mmol/L. Jaribu kuchagua "mmol/L" hapo juu.' },
      checked: 'Taarifa hizi zilihakikiwa mara ya mwisho'
    }
  };

  function within(x, r) { return typeof x === 'number' && isFinite(x) && x >= r[0] && x <= r[1]; }

  // Returns { ok, wrongUnit } — wrongUnit is true when the number fits the other unit much better.
  function validate(input) {
    var unit = input.unit === 'mg' ? 'mg' : 'mmol', v = input.value;
    var ok = within(v, LIMITS[unit]);
    var wrongUnit = false;
    if (typeof v === 'number' && isFinite(v)) {
      if (unit === 'mmol' && v > LIMITS.mmol[1] && within(v, LIMITS.mg)) wrongUnit = true;
      if (unit === 'mg' && v < LIMITS.mg[0] && within(v, LIMITS.mmol)) wrongUnit = true;
    }
    return { ok: ok, wrongUnit: wrongUnit };
  }

  function toMg(mmol) { return mmol * FACTOR; }
  function toMmol(mg) { return mg / FACTOR; }

  function inBand(x, b, i) {
    if (b.from && x < b.from[i]) return false;
    if (b.to && x > b.to[i]) return false;
    return true;
  }

  // Finds the band for a reading given in `unit`, rounded the way it is shown (mmol 1 dp, mg whole number).
  function bandOf(value, unit, when, hasDiabetes) {
    var i = unit === 'mg' ? 1 : 0;
    var x = unit === 'mg' ? K.round(value, 0) : K.round(value, 1);
    var j;
    for (j = 0; j < LOWS.length; j++) if (inBand(x, LOWS[j], i)) return LOWS[j].key;
    var list = BANDS[hasDiabetes ? 'diabetes' : 'none'][when] || BANDS.none.random;
    for (j = 0; j < list.length; j++) if (inBand(x, list[j], i)) return list[j].key;
    return list[list.length - 1].key;
  }

  // input: { value, unit: 'mmol'|'mg', when: 'fasting'|'after'|'random', diabetes: true|false }
  function compute(input) {
    var unit = input.unit === 'mg' ? 'mg' : 'mmol';
    var when = BANDS.none[input.when] ? input.when : 'random';
    var mmol = unit === 'mg' ? toMmol(input.value) : input.value;
    var mg = unit === 'mg' ? input.value : toMg(input.value);
    var band = bandOf(input.value, unit, when, !!input.diabetes);
    return {
      unit: unit, when: when, diabetes: !!input.diabetes, value: input.value,
      mmol: mmol, mg: mg, mmolText: K.fmt(mmol, 1), mgText: K.fmt(mg, 0),
      band: band, level: LEVEL[band]
    };
  }

  function shown(r, unit) { return unit === 'mg' ? r.mgText + ' mg/dL' : r.mmolText + ' mmol/L'; }
  function other(unit) { return unit === 'mg' ? 'mmol' : 'mg'; }

  function big(r) { return shown(r, other(r.unit)); }

  function lines(r, l) {
    var w = W[l] || W.en, a = [];
    a.push([w.reading, shown(r, r.unit)]);
    a.push([w.same + ' ' + (r.unit === 'mg' ? 'mmol/L' : 'mg/dL'), big(r), 'total']);
    a.push([w.whenLabel, w.when[r.when], 'wrap']);
    a.push([w.meaning + ': ' + w.band[r.band], '', 'note']);
    a.push([w.advice[r.level], '', 'note']);
    if (r.diabetes && r.band !== 'veryLow' && r.band !== 'low') a.push([w.targetNote, '', 'note']);
    return a;
  }

  function shareText(r, l) {
    var w = W[l] || W.en;
    return w.share + ': ' + shown(r, r.unit) + ' = ' + big(r) + ' (' + w.when[r.when] + '). ' + w.band[r.band] + '.';
  }

  function wire() {
    if (typeof document === 'undefined') return;
    var l = K.lang(), w = W[l] || W.en, form = K.$('#ck-form'), last = '';
    if (!form) return;
    var input = K.$('#reading');
    var unit = function () { return K.$('input[name="unit"]:checked').value; };
    var unitLabel = K.$('#reading-unit');
    var syncUnit = function () {
      var u = unit();
      if (unitLabel) unitLabel.textContent = u === 'mg' ? 'mg/dL' : 'mmol/L';
      input.setAttribute('min', LIMITS[u][0]); input.setAttribute('max', LIMITS[u][1]);
    };
    K.$all('input[name="unit"]').forEach(function (x) { x.addEventListener('change', syncUnit); });
    syncUnit();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var u = unit(), v = K.toNumber(input.value);
      var when = K.$('#when').value;
      var dia = K.$('input[name="diabetes"]:checked').value === 'yes';
      var check = validate({ unit: u, value: v });
      input.setAttribute('aria-invalid', check.ok ? 'false' : 'true');
      K.$('#ck-error').textContent = check.ok ? '' : w.err[u] + (check.wrongUnit ? ' ' + w.hint[u] : '');
      if (!check.ok) { K.$('#ck-result').hidden = true; return; }
      var r = compute({ value: v, unit: u, when: when, diabetes: dia });
      K.$('#ck-big-label').textContent = w.big[u];
      K.$('#ck-big').textContent = big(r);
      K.$('#ck-result').setAttribute('data-level', r.level);
      K.$('#ck-lines').innerHTML = lines(r, l).map(function (x) {
        if (x[2] === 'note') return '<li class="ck-note"><span>' + K.esc(x[0]) + '</span></li>';
        return '<li' + (x[2] === 'total' ? ' class="ck-total"' : '') + '><span>' + K.esc(x[0]) + '</span><b' + (x[2] === 'wrap' ? ' class="ck-wrap"' : '') + '>' + K.esc(x[1]) + '</b></li>';
      }).join('');
      last = shareText(r, l);
      var canon = K.$('link[rel="canonical"]');
      K.$all('[data-ck-share]').forEach(function (a) { a.href = K.whatsappUrl(last, canon ? canon.href : location.href); });
      K.$('#ck-result').hidden = false;
    });
    form.addEventListener('reset', function () {
      K.$('#ck-result').hidden = true; K.$('#ck-error').textContent = '';
      input.setAttribute('aria-invalid', 'false');
      setTimeout(syncUnit, 0);
    });
    if (K.T[l]) K.T[l].lastChecked = w.checked;
    K.init({ shareText: function () { return last || document.title; }, emailSummary: function () { return last; } });
  }

  return { FACTOR: FACTOR, LIMITS: LIMITS, BANDS: BANDS, LOWS: LOWS, LEVEL: LEVEL, W: W, toMg: toMg, toMmol: toMmol, bandOf: bandOf, validate: validate, compute: compute, lines: lines, big: big, shareText: shareText, wire: wire };
});
