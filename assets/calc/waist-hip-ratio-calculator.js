/*!
 * waist-hip-ratio-calculator.js — waist-to-hip ratio and waist size (Herbal Impact).
 * Needs calc-kit.js (window.CalcKit in the browser, require() in Node for tests).
 * compute() and validate() are pure and tested in tests/waist-hip-ratio-calculator.test.js.
 * Facts checked 2026-12-14 — WHO, Waist circumference and waist-hip ratio: report of a WHO expert consultation
 * (Geneva, 8–11 Dec 2008; published 2011), Table A1 "WHO cut-off points and risk of metabolic complications":
 *   waist > 94 cm (men) / > 80 cm (women): increased risk; > 102 cm / > 88 cm: substantially increased risk;
 *   waist–hip ratio ≥ 0.90 (men) / ≥ 0.85 (women): substantially increased risk.
 *   Waist: midpoint between the lowest rib and the top of the hip bone (iliac crest); hip: widest part of the buttocks.
 *   1 inch = 2.54 cm. The ratio is rounded to 2 decimals and the rounded value is compared with the cut-off.
 */
(function (root, factory) {
  var K = (typeof module === 'object' && module.exports) ? require('./calc-kit.js') : root.CalcKit;
  var api = factory(K);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.WHRCalc = api; api.wire(); }
})(typeof self !== 'undefined' ? self : this, function (K) {
  'use strict';

  var CUT = {
    man: { whr: 0.90, waistUp: 94, waistHigh: 102 },
    woman: { whr: 0.85, waistUp: 80, waistHigh: 88 }
  };
  var IN = 2.54;
  var LIMITS = { waistMin: 40, waistMax: 250, hipMin: 50, hipMax: 250 }; // cm

  var W = {
    en: {
      big: 'Your waist-to-hip ratio',
      ratio: 'Waist-to-hip ratio', waist: 'Waist', hip: 'Hip', cutoff: 'WHO cut-off for ',
      sex: { man: 'men', woman: 'women' },
      whrRisk: 'Risk from the ratio', waistRisk: 'Risk from waist size alone',
      risk: { none: 'Not increased', up: 'Increased', high: 'Substantially increased' },
      msgLow: 'Your ratio is below the WHO cut-off. Fat stored around the belly is the kind most linked to diabetes and heart disease, so keep your waist in check as you get older.',
      msgHigh: 'Your ratio is at or above the WHO cut-off. This suggests extra fat around the belly, which is linked to a higher risk of type 2 diabetes, high blood pressure and heart disease. It is not a diagnosis. A health worker can check your blood pressure, blood sugar and cholesterol.',
      msgWaist: 'Your ratio is below the WHO cut-off, but your waist size alone is above the WHO level for increased risk. Belly fat is linked to type 2 diabetes, high blood pressure and heart disease, so it is worth acting now. A health worker can check your blood pressure and blood sugar.',
      help: 'What helps: walk or move for at least 30 minutes most days, eat more vegetables, beans and whole grains, cut sugary drinks and fried snacks, sleep well and limit alcohol. Even a few centimetres off the waist makes a difference.',
      how: 'Measure on bare skin with a soft tape, standing straight, after breathing out normally. Waist: halfway between your lowest rib and the top of your hip bone. Hip: around the widest part of your buttocks.',
      share: 'My waist-to-hip ratio',
      err: {
        waist: 'Enter your waist between 40 and 250 cm (16 and 98 inches).',
        hip: 'Enter your hip between 50 and 250 cm (20 and 98 inches).',
        sex: 'Choose man or woman: the WHO cut-offs are different for each.'
      },
      checked: 'Facts last checked'
    },
    sw: {
      big: 'Uwiano (ratio) wa kiuno na nyonga',
      ratio: 'Uwiano wa kiuno na nyonga (waist-to-hip ratio)', waist: 'Kiuno (waist)', hip: 'Nyonga (hip)', cutoff: 'Kiwango cha WHO kwa ',
      sex: { man: 'wanaume', woman: 'wanawake' },
      whrRisk: 'Hatari kwa uwiano (ratio)', waistRisk: 'Hatari kwa ukubwa wa kiuno peke yake',
      risk: { none: 'Haijaongezeka', up: 'Imeongezeka', high: 'Imeongezeka sana' },
      msgLow: 'Uwiano wako uko chini ya kiwango cha WHO. Mafuta yanayokaa tumboni ndiyo yanayohusishwa zaidi na kisukari na magonjwa ya moyo, kwa hiyo linda kiuno chako kadiri umri unavyoongezeka.',
      msgHigh: 'Uwiano wako umefikia au umezidi kiwango cha WHO. Hii inaonyesha mafuta ya ziada tumboni, ambayo yanahusishwa na hatari kubwa ya kisukari aina ya 2, presha ya juu na magonjwa ya moyo. Huu si uchunguzi kamili (diagnosis). Mtaalamu wa afya anaweza kukupima presha, sukari na lehemu (cholesterol).',
      msgWaist: 'Uwiano wako uko chini ya kiwango cha WHO, lakini ukubwa wa kiuno chako peke yake umezidi kiwango cha WHO cha hatari iliyoongezeka. Mafuta ya tumboni yanahusishwa na kisukari aina ya 2, presha ya juu na magonjwa ya moyo, kwa hiyo ni vizuri kuchukua hatua sasa. Mtaalamu wa afya anaweza kukupima presha na sukari.',
      help: 'Kinachosaidia: tembea au fanya mazoezi angalau dakika 30 siku nyingi, kula mboga, maharage na nafaka zisizokobolewa kwa wingi, punguza vinywaji vyenye sukari na vitafunio vya kukaanga, lala vizuri na punguza pombe. Hata sentimita chache kiunoni zinaleta tofauti.',
      how: 'Pima kwenye ngozi tupu kwa utepe laini wa kupimia, ukiwa umesimama wima, baada ya kutoa pumzi kawaida. Kiuno: katikati ya ubavu wa chini kabisa na juu ya mfupa wa nyonga. Nyonga: sehemu pana zaidi ya makalio.',
      share: 'Uwiano wangu wa kiuno na nyonga',
      err: {
        waist: 'Andika kiuno kati ya sentimita 40 na 250 (inchi 16 hadi 98).',
        hip: 'Andika nyonga kati ya sentimita 50 na 250 (inchi 20 hadi 98).',
        sex: 'Chagua mwanaume au mwanamke: viwango vya WHO ni tofauti kwa kila mmoja.'
      },
      checked: 'Taarifa hizi zilihakikiwa mara ya mwisho'
    }
  };

  function toCm(v, unit) { return unit === 'in' ? v * IN : v; }

  // input: { sex: 'man'|'woman', waist, hip, unit: 'cm'|'in' }
  function validate(input) {
    if (!CUT[input.sex]) return { ok: false, error: 'sex', field: 'sex' };
    var w = toCm(input.waist, input.unit), h = toCm(input.hip, input.unit);
    if (typeof w !== 'number' || !isFinite(w) || w < LIMITS.waistMin || w > LIMITS.waistMax) return { ok: false, error: 'waist', field: 'waist' };
    if (typeof h !== 'number' || !isFinite(h) || h < LIMITS.hipMin || h > LIMITS.hipMax) return { ok: false, error: 'hip', field: 'hip' };
    return { ok: true };
  }

  function compute(input) {
    var c = CUT[input.sex];
    var waist = toCm(input.waist, input.unit), hip = toCm(input.hip, input.unit);
    var ratio = K.round(waist / hip, 2);
    var waistRisk = waist > c.waistHigh ? 'high' : (waist > c.waistUp ? 'up' : 'none');
    return {
      sex: input.sex, unit: input.unit === 'in' ? 'in' : 'cm', waist: waist, hip: hip, ratio: ratio, cutoff: c.whr,
      whrHigh: ratio >= c.whr, waistRisk: waistRisk, waistUp: c.waistUp, waistHigh: c.waistHigh
    };
  }

  function size(cm, r, l) {
    var c = K.fmt(K.round(cm, 1), 1).replace(/\.0$/, ''), i = K.fmt(K.round(cm / IN, 1), 1).replace(/\.0$/, '');
    if (l === 'sw') return 'sentimita (cm) ' + c + (r.unit === 'in' ? ' (inchi ' + i + ')' : '');
    return c + ' cm' + (r.unit === 'in' ? ' (' + i + ' in)' : '');
  }
  function lines(r, l) {
    var w = W[l] || W.en, a = [];
    a.push([w.waist, size(r.waist, r, l)]);
    a.push([w.hip, size(r.hip, r, l)]);
    a.push([w.ratio, K.fmt(r.ratio, 2), 'total']);
    a.push([w.cutoff + w.sex[r.sex], K.fmt(r.cutoff, 2)]);
    a.push([w.whrRisk, r.whrHigh ? w.risk.high : w.risk.none]);
    a.push([w.waistRisk, w.risk[r.waistRisk]]);
    a.push([r.whrHigh ? w.msgHigh : (r.waistRisk !== 'none' ? w.msgWaist : w.msgLow), '', 'note']);
    a.push([w.help, '', 'note']);
    a.push([w.how, '', 'note']);
    return a;
  }
  function big(r, l) { var w = W[l] || W.en; return K.fmt(r.ratio, 2) + ' · ' + (r.whrHigh ? w.risk.high : w.risk.none); }
  function shareText(r, l) { var w = W[l] || W.en; return w.share + ': ' + K.fmt(r.ratio, 2) + ' (' + w.whrRisk + ': ' + (r.whrHigh ? w.risk.high : w.risk.none) + ').'; }

  function wire() {
    if (typeof document === 'undefined') return;
    var l = K.lang(), w = W[l] || W.en, form = K.$('#ck-form'), last = '';
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var sexEl = K.$('input[name="sex"]:checked');
      var input = { sex: sexEl ? sexEl.value : '', unit: K.$('#unit').value,
        waist: K.toNumber(K.$('#waist').value), hip: K.toNumber(K.$('#hip').value) };
      ['waist', 'hip'].forEach(function (id) { K.$('#' + id).setAttribute('aria-invalid', 'false'); });
      var check = validate(input);
      if (!check.ok) {
        if (check.field !== 'sex') K.$('#' + check.field).setAttribute('aria-invalid', 'true');
        K.$('#ck-error').textContent = w.err[check.error];
        K.$('#ck-result').hidden = true;
        return;
      }
      K.$('#ck-error').textContent = '';
      var r = compute(input);
      K.$('#ck-big-label').textContent = w.big;
      K.$('#ck-big').textContent = big(r, l);
      K.$('#ck-lines').innerHTML = lines(r, l).map(function (x) {
        if (x[2] === 'note') return '<li class="ck-note"><span>' + K.esc(x[0]) + '</span></li>';
        return '<li' + (x[2] === 'total' ? ' class="ck-total"' : '') + '><span>' + K.esc(x[0]) + '</span><b class="ck-wrap">' + K.esc(x[1]) + '</b></li>';
      }).join('');
      last = shareText(r, l);
      var canon = K.$('link[rel="canonical"]');
      K.$all('[data-ck-share]').forEach(function (a) { a.href = K.whatsappUrl(last, canon ? canon.href : location.href); });
      K.$('#ck-result').hidden = false;
    });
    form.addEventListener('reset', function () {
      K.$('#ck-result').hidden = true; K.$('#ck-error').textContent = '';
      ['waist', 'hip'].forEach(function (id) { K.$('#' + id).setAttribute('aria-invalid', 'false'); });
    });
    if (K.T[l]) K.T[l].lastChecked = w.checked;
    K.init({ shareText: function () { return last || document.title; }, emailSummary: function () { return last; } });
  }

  return { CUT: CUT, IN: IN, LIMITS: LIMITS, W: W, validate: validate, compute: compute, lines: lines, big: big, shareText: shareText, wire: wire };
});
