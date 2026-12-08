/*!
 * calorie-needs-calculator.js — daily calorie (energy) needs for adults (Herbal Impact).
 * Needs calc-kit.js (window.CalcKit in the browser, require() in Node for tests).
 * compute() and validate() are pure and tested in tests/calorie-needs-calculator.test.js.
 * Facts checked 2026-12-08:
 *   Resting energy (BMR/REE), Mifflin–St Jeor (Mifflin MD et al., Am J Clin Nutr 1990;51(2):241-7; formula as in the
 *   MSD Manual calculator): kcal/day = 10 x weight kg + 6.25 x height cm - 5 x age years + 5 (men) / - 161 (women).
 *   Accuracy: about 82% of estimates within 10% of measured values (Clin Nutr 2013;32(6), 337 adults; lower in obesity),
 *   so the tool also shows a +/-10% range.
 *   Daily needs = resting energy x physical activity level (PAL). PAL values 1.4 / 1.6 / 1.8 / 2.0 as used by EFSA
 *   (DRV summary report 2017, Table 1: low active (sedentary), moderately active, active, very active), inside the
 *   FAO/WHO/UNU 2001 (published 2004) ranges, Table 5.3: sedentary/light 1.40–1.69, active/moderately active
 *   1.70–1.99, vigorous 2.00–2.40.
 *   1 kcal = 4.184 kJ. Results rounded to the nearest 10 kcal.
 *   Adults 18–80 only (the equation was built on ages 19–78); not for pregnancy, breastfeeding or children.
 */
(function (root, factory) {
  var K = (typeof module === 'object' && module.exports) ? require('./calc-kit.js') : root.CalcKit;
  var api = factory(K);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.CalorieCalc = api; api.wire(); }
})(typeof self !== 'undefined' ? self : this, function (K) {
  'use strict';

  var PAL = { low: 1.4, moderate: 1.6, active: 1.8, very: 2.0 };
  var LIMITS = { age: [18, 80], weight: [30, 250], height: [120, 230] };
  var KJ = 4.184;

  var W = {
    en: {
      big: 'Calories a day to keep your weight steady',
      bmr: 'Resting energy (what your body burns at complete rest)',
      pal: 'Activity level',
      palName: { low: 'Mostly sitting', moderate: 'Moderately active', active: 'Active', very: 'Very active' },
      needs: 'Daily needs (resting energy × activity)',
      range: 'Likely range for most people (±10%)',
      kj: 'The same in kilojoules',
      kcal: 'kcal', perDay: 'a day',
      note: 'This is an estimate for keeping your weight about the same. Your real needs can be a little higher or lower. Watch your weight over a few weeks: if it stays steady, you are eating about the right amount.',
      noDiet: 'This tool does not set a diet. If you want to lose or gain weight, or you have diabetes, kidney or heart disease, ask a doctor, nurse or nutritionist for a plan that suits you.',
      share: 'My daily calorie needs',
      err: { age: 'Enter an age from 18 to 80 years.', weight: 'Enter a weight from 30 to 250 kg.', height: 'Enter a height from 120 to 230 cm.' },
      checked: 'Facts last checked'
    },
    sw: {
      big: 'Kalori (calories) kwa siku ili uzito usibadilike',
      bmr: 'Nishati ya mapumziko (resting energy): mwili unachotumia ukiwa umepumzika kabisa',
      pal: 'Kiwango cha shughuli (activity level)',
      palName: { low: 'Muda mwingi umekaa', moderate: 'Shughuli za wastani', active: 'Shughuli nyingi', very: 'Shughuli nyingi sana' },
      needs: 'Mahitaji ya siku (nishati ya mapumziko × shughuli)',
      range: 'Kiwango kinachowezekana kwa watu wengi (juu au chini kwa 10%)',
      kj: 'Kiasi hichohicho kwa kilojuli (kilojoules, kJ)',
      kcal: 'kcal', perDay: 'kwa siku',
      note: 'Haya ni makadirio ya kukusaidia kubaki na uzito uleule. Mahitaji yako halisi yanaweza kuwa juu au chini kidogo. Fuatilia uzito wako kwa wiki chache: ukibaki palepale, unakula kiasi kinachokufaa.',
      noDiet: 'Zana hii haikupangii mlo (diet). Kama unataka kupunguza au kuongeza uzito, au una kisukari, ugonjwa wa figo au wa moyo, muulize daktari, muuguzi au mtaalamu wa lishe (nutritionist) akupangie mpango unaokufaa.',
      share: 'Mahitaji yangu ya kalori kwa siku',
      err: { age: 'Andika umri kati ya miaka 18 na 80.', weight: 'Andika uzito kati ya kilo 30 na 250.', height: 'Andika urefu kati ya sentimita 120 na 230.' },
      checked: 'Taarifa hizi zilihakikiwa mara ya mwisho'
    }
  };

  function within(x, r) { return typeof x === 'number' && isFinite(x) && x >= r[0] && x <= r[1]; }

  // Returns { ok, bad: [field names] }
  function validate(input) {
    var bad = [];
    ['age', 'weight', 'height'].forEach(function (f) { if (!within(input[f], LIMITS[f])) bad.push(f); });
    return { ok: bad.length === 0, bad: bad };
  }

  function bmr(sex, weight, height, age) {
    return 10 * weight + 6.25 * height - 5 * age + (sex === 'male' ? 5 : -161);
  }
  function r10(x) { return K.round(x / 10, 0) * 10; }

  // input: { sex: 'male'|'female', age, weight (kg), height (cm), activity: 'low'|'moderate'|'active'|'very' }
  function compute(input) {
    var sex = input.sex === 'male' ? 'male' : 'female';
    var activity = PAL[input.activity] ? input.activity : 'low';
    var rest = bmr(sex, input.weight, input.height, input.age);
    var need = rest * PAL[activity];
    return {
      sex: sex, activity: activity, pal: PAL[activity],
      bmrExact: rest, needExact: need,
      bmr: r10(rest), need: r10(need), low: r10(need * 0.9), high: r10(need * 1.1),
      kj: r10(need * KJ)
    };
  }

  // Swahili writes the unit first: "kcal 1,800".
  function kcal(x, l) { return l === 'sw' ? 'kcal ' + K.fmt(x, 0) : K.fmt(x, 0) + ' kcal'; }
  function span(a, b, l) { return l === 'sw' ? 'kcal ' + K.fmt(a, 0) + '–' + K.fmt(b, 0) : K.fmt(a, 0) + '–' + K.fmt(b, 0) + ' kcal'; }
  function big(r, l) { var w = W[l] || W.en; return kcal(r.need, l) + ' ' + w.perDay; }

  function lines(r, l) {
    var w = W[l] || W.en;
    return [
      [w.bmr, kcal(r.bmr, l)],
      [w.pal, w.palName[r.activity] + ' (× ' + K.fmt(r.pal, 1) + ')', 'wrap'],
      [w.needs, kcal(r.need, l), 'total'],
      [w.range, span(r.low, r.high, l)],
      [w.kj, l === 'sw' ? 'kJ ' + K.fmt(r.kj, 0) : K.fmt(r.kj, 0) + ' kJ'],
      [w.note, '', 'note'],
      [w.noDiet, '', 'note']
    ];
  }

  function shareText(r, l) {
    var w = W[l] || W.en;
    return w.share + ': ' + big(r, l) + ' (' + w.palName[r.activity] + ').';
  }

  function wire() {
    if (typeof document === 'undefined') return;
    var l = K.lang(), w = W[l] || W.en, form = K.$('#ck-form'), last = '';
    if (!form) return;
    var f = { age: K.$('#age'), weight: K.$('#weight'), height: K.$('#height') };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = {
        sex: K.$('input[name="sex"]:checked').value, activity: K.$('#activity').value,
        age: K.toNumber(f.age.value), weight: K.toNumber(f.weight.value), height: K.toNumber(f.height.value)
      };
      var check = validate(input);
      Object.keys(f).forEach(function (k) { f[k].setAttribute('aria-invalid', check.bad.indexOf(k) >= 0 ? 'true' : 'false'); });
      K.$('#ck-error').textContent = check.bad.map(function (k) { return w.err[k]; }).join(' ');
      if (!check.ok) { K.$('#ck-result').hidden = true; return; }
      var r = compute(input);
      K.$('#ck-big-label').textContent = w.big;
      K.$('#ck-big').textContent = big(r, l);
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
      Object.keys(f).forEach(function (k) { f[k].setAttribute('aria-invalid', 'false'); });
    });
    if (K.T[l]) K.T[l].lastChecked = w.checked;
    K.init({ shareText: function () { return last || document.title; }, emailSummary: function () { return last; } });
  }

  return { PAL: PAL, LIMITS: LIMITS, KJ: KJ, W: W, bmr: bmr, validate: validate, compute: compute, lines: lines, big: big, shareText: shareText, wire: wire };
});
