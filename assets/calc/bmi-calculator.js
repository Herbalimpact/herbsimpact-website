/*!
 * bmi-calculator.js — BMI + healthy (ideal) weight calculator for adults (Herbal Impact).
 * Needs calc-kit.js (window.CalcKit in the browser, require() in Node for tests).
 * compute() and validate() are pure and tested in bmi-calculator.test.js.
 * Facts checked 2026-12-04:
 *   BMI = weight (kg) / height (m)^2; adults: overweight >= 25, obesity >= 30
 *     — WHO, Obesity and overweight fact sheet (7 Oct 2026), https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight
 *   Underweight < 18.5; healthy 18.5 to < 25; obesity classes 30 / 35 / 40
 *     — CDC, Adult BMI Categories, https://www.cdc.gov/obesity/basics/adult-defining.html (reviewed 19 Mar 2024)
 *   Lower thresholds (23 / 27.5) for people of Black African, African-Caribbean, Asian or Middle Eastern background
 *     — NHS, Obesity: diagnosis (reviewed 29 Apr 2026), https://www.nhs.uk/conditions/obesity/diagnosis/
 * The category uses the BMI rounded to 1 decimal place, so the label always matches the number shown.
 */
(function (root, factory) {
  var K = (typeof module === 'object' && module.exports) ? require('./calc-kit.js') : root.CalcKit;
  var api = factory(K);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.BmiCalc = api; api.wire(); }
})(typeof self !== 'undefined' ? self : this, function (K) {
  'use strict';

  var KG_PER_LB = 0.45359237, CM_PER_IN = 2.54;
  var HEALTHY_LOW = 18.5, HEALTHY_HIGH = 24.9, MIDDLE = 22;
  // Upper limits of each category (BMI rounded to 1 dp is compared with "< to").
  var CATS = [
    { key: 'under', to: 18.5 },
    { key: 'healthy', to: 25 },
    { key: 'over', to: 30 },
    { key: 'ob1', to: 35 },
    { key: 'ob2', to: 40 },
    { key: 'ob3', to: Infinity }
  ];
  // Accepted input ranges (adults).
  var LIMITS = {
    cm: [100, 250], kg: [20, 300],
    ft: [3, 8], inch: [0, 11.99], lb: [44, 660]
  };

  var W = {
    en: {
      cat: { under: 'Underweight', healthy: 'Healthy weight', over: 'Overweight', ob1: 'Obesity (class 1)', ob2: 'Obesity (class 2)', ob3: 'Obesity (class 3, severe)' },
      bmi: 'Your BMI', category: 'Category', range: 'Healthy weight for your height', middle: 'Middle of the healthy range (BMI 22)',
      toLose: 'To reach the healthy range, lose about', toGain: 'To reach the healthy range, gain about', inRange: 'You are inside the healthy range',
      inRangeVal: 'Yes', height: 'Height',
      noteAfrican: 'Note: for people of Black African, African-Caribbean, Asian or Middle Eastern background, the UK NHS says health risks start at a lower BMI: 23 and above counts as overweight, and 27.5 and above as obesity.',
      share: 'My BMI result',
      errM: ['from 100 to 250 cm', 'from 20 to 300 kg'], errI: ['from 3 to 8 feet (and 0 to 11 inches)', 'from 44 to 660 lb'],
      errH: 'Height must be {h}.', errW: 'Weight must be {w}.',
      checked: 'Facts last checked'
    },
    sw: {
      cat: { under: 'Uzito mdogo kupita kiasi (underweight)', healthy: 'Uzito unaofaa (healthy weight)', over: 'Uzito uliozidi (overweight)', ob1: 'Unene uliokithiri, daraja la 1 (obesity class 1)', ob2: 'Unene uliokithiri, daraja la 2 (obesity class 2)', ob3: 'Unene uliokithiri sana, daraja la 3 (obesity class 3)' },
      bmi: 'BMI yako', category: 'Kundi lako', range: 'Uzito unaofaa kwa urefu wako', middle: 'Katikati ya uzito unaofaa (BMI 22)',
      toLose: 'Ili ufike kwenye uzito unaofaa, punguza karibu', toGain: 'Ili ufike kwenye uzito unaofaa, ongeza karibu', inRange: 'Uko ndani ya uzito unaofaa',
      inRangeVal: 'Ndiyo', height: 'Urefu',
      noteAfrican: 'Kumbuka: kwa watu wenye asili ya Afrika (Black African), Asia au Mashariki ya Kati, NHS ya Uingereza inasema hatari za kiafya zinaanza kwenye BMI ndogo zaidi: BMI ya 23 au zaidi ni uzito uliozidi (overweight), na 27.5 au zaidi ni unene uliokithiri (obesity).',
      share: 'Jibu langu la BMI',
      errH: 'Urefu uwe kati ya {h}.', errW: 'Uzito uwe kati ya {w}.',
      checked: 'Taarifa hizi zilihakikiwa mara ya mwisho',
      errM: ['sentimita (cm) 100 hadi 250', 'kilo (kg) 20 hadi 300'], errI: ['futi (feet) 3 hadi 8 (na inchi 0 hadi 11)', 'pound (lb) 44 hadi 660']
    }
  };

  function within(x, r) { return typeof x === 'number' && isFinite(x) && x >= r[0] && x <= r[1]; }

  // Returns { heightOk, weightOk } for the given input.
  function validate(input) {
    if (input.unit === 'imperial') {
      return {
        heightOk: within(input.heightFt, LIMITS.ft) && within(input.heightIn === undefined ? 0 : input.heightIn, LIMITS.inch),
        weightOk: within(input.weightLb, LIMITS.lb)
      };
    }
    return { heightOk: within(input.heightCm, LIMITS.cm), weightOk: within(input.weightKg, LIMITS.kg) };
  }

  function categoryOf(bmi1) {
    for (var i = 0; i < CATS.length; i++) if (bmi1 < CATS[i].to) return CATS[i].key;
    return 'ob3';
  }

  // input: { unit: 'metric', heightCm, weightKg } or { unit: 'imperial', heightFt, heightIn, weightLb }
  function compute(input) {
    var imperial = input.unit === 'imperial';
    var cm = imperial ? ((input.heightFt || 0) * 12 + (input.heightIn || 0)) * CM_PER_IN : input.heightCm;
    var kg = imperial ? input.weightLb * KG_PER_LB : input.weightKg;
    var m2 = Math.pow(cm / 100, 2);
    var bmi = kg / m2;
    var bmi1 = K.round(bmi, 1);
    var cat = categoryOf(bmi1);
    var low = HEALTHY_LOW * m2, high = HEALTHY_HIGH * m2, mid = MIDDLE * m2;
    var change = 0, direction = 'none';
    if (bmi1 < HEALTHY_LOW) { change = low - kg; direction = 'gain'; }
    else if (bmi1 >= 25) { change = kg - high; direction = 'lose'; }
    return {
      unit: imperial ? 'imperial' : 'metric', heightCm: cm, weightKg: kg,
      bmi: bmi, bmi1: bmi1, category: cat,
      lowKg: low, highKg: high, midKg: mid, changeKg: Math.max(0, change), direction: direction,
      lowerThresholdNote: (bmi1 >= 23 && bmi1 < 25) || (bmi1 >= 27.5 && bmi1 < 30)
    };
  }

  // Weight shown in the user's own unit, 1 decimal place.
  function wt(kg, unit) {
    return unit === 'imperial' ? K.fmt(kg / KG_PER_LB, 1) + ' lb' : K.fmt(kg, 1) + ' kg';
  }

  function lines(r, l) {
    var w = W[l] || W.en, a = [];
    a.push([w.category, w.cat[r.category], 'total']);
    a.push([w.range, wt(r.lowKg, r.unit) + ' – ' + wt(r.highKg, r.unit)]);
    a.push([w.middle, wt(r.midKg, r.unit)]);
    if (r.direction === 'lose') a.push([w.toLose, wt(r.changeKg, r.unit)]);
    else if (r.direction === 'gain') a.push([w.toGain, wt(r.changeKg, r.unit)]);
    else a.push([w.inRange, w.inRangeVal]);
    if (r.lowerThresholdNote) a.push([w.noteAfrican, '', 'note']);
    return a;
  }

  function big(r) { return K.fmt(r.bmi1, 1); }

  function shareText(r, l) {
    var w = W[l] || W.en;
    return w.share + ': BMI ' + big(r) + ' — ' + w.cat[r.category] + '. ' + w.range + ': ' + wt(r.lowKg, r.unit) + ' – ' + wt(r.highKg, r.unit) + '.';
  }

  function wire() {
    if (typeof document === 'undefined') return;
    var l = K.lang(), w = W[l] || W.en, form = K.$('#ck-form'), last = '';
    if (!form) return;
    var groups = { metric: K.$('#g-metric'), imperial: K.$('#g-imperial') };
    var unit = function () { return K.$('input[name="unit"]:checked').value; };
    var syncUnit = function () { var u = unit(); groups.metric.hidden = u !== 'metric'; groups.imperial.hidden = u !== 'imperial'; };
    K.$all('input[name="unit"]').forEach(function (x) { x.addEventListener('change', syncUnit); });
    syncUnit();

    var num = function (id) { var el = K.$(id), v = K.toNumber(el.value); return { el: el, v: el.value.trim() === '' && id === '#height-in' ? 0 : v }; };
    var mark = function (els, ok) { els.forEach(function (el) { el.setAttribute('aria-invalid', ok ? 'false' : 'true'); }); };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var u = unit(), input, hEls, wEls;
      if (u === 'imperial') {
        var ft = num('#height-ft'), inch = num('#height-in'), lb = num('#weight-lb');
        input = { unit: u, heightFt: ft.v, heightIn: inch.v, weightLb: lb.v }; hEls = [ft.el, inch.el]; wEls = [lb.el];
      } else {
        var cm = num('#height-cm'), kg = num('#weight-kg');
        input = { unit: u, heightCm: cm.v, weightKg: kg.v }; hEls = [cm.el]; wEls = [kg.el];
      }
      var v = validate(input), lim = u === 'imperial' ? w.errI : w.errM, msg = [];
      mark(hEls, v.heightOk); mark(wEls, v.weightOk);
      if (!v.heightOk) msg.push(w.errH.replace('{h}', lim[0]));
      if (!v.weightOk) msg.push(w.errW.replace('{w}', lim[1]));
      K.$('#ck-error').textContent = msg.join(' ');
      if (msg.length) { K.$('#ck-result').hidden = true; return; }
      var r = compute(input);
      K.$('#ck-big-label').textContent = w.bmi;
      K.$('#ck-big').textContent = big(r);
      K.$('#ck-result').setAttribute('data-cat', r.category);
      K.$('#ck-lines').innerHTML = lines(r, l).map(function (x) {
        if (x[2] === 'note') return '<li class="ck-note"><span>' + K.esc(x[0]) + '</span></li>';
        return '<li' + (x[2] === 'total' ? ' class="ck-total"' : '') + '><span>' + K.esc(x[0]) + '</span><b' + (x[2] === 'total' ? ' class="ck-wrap"' : '') + '>' + K.esc(x[1]) + '</b></li>';
      }).join('');
      last = shareText(r, l);
      var canon = K.$('link[rel="canonical"]');
      K.$all('[data-ck-share]').forEach(function (a) { a.href = K.whatsappUrl(last, canon ? canon.href : location.href); });
      K.$('#ck-result').hidden = false;
    });
    form.addEventListener('reset', function () {
      K.$('#ck-result').hidden = true; K.$('#ck-error').textContent = '';
      K.$all('input[aria-invalid]', form).forEach(function (x) { x.setAttribute('aria-invalid', 'false'); });
      setTimeout(syncUnit, 0);
    });
    // Health page: "facts" were checked, not tax "rates".
    if (K.T[l]) K.T[l].lastChecked = w.checked;
    K.init({ shareText: function () { return last || document.title; }, emailSummary: function () { return last; } });
  }

  return { compute: compute, validate: validate, categoryOf: categoryOf, lines: lines, big: big, wt: wt, shareText: shareText, wire: wire, W: W, LIMITS: LIMITS };
});
