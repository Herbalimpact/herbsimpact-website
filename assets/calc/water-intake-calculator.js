/*!
 * water-intake-calculator.js — daily water needs (Herbal Impact).
 * Needs calc-kit.js (window.CalcKit in the browser, require() in Node for tests).
 * compute() and validate() are pure and tested in tests/water-intake-calculator.test.js.
 * Facts checked 2026-12-08:
 *   EFSA Dietary Reference Values for water (2010; DRV summary report 2017, Table 2), adequate intake of TOTAL water
 *   (drinks + water in food), for moderate temperature and moderate activity, litres per day:
 *     adult women 2.0, adult men 2.5 (older adults the same), pregnancy 2.3 (+0.3), breastfeeding 2.7 (+0.7),
 *     boys 14–17 2.5, girls 14–17 2.0, boys 9–13 2.1, girls 9–13 1.9, children 4–8 1.6.
 *   Share from drinks: about 80% (US National Academies 2004 report: ~80% from drinks, ~20% from food;
 *   EFSA: food gives about 20–30%). The tool uses 80% for the "from drinks" figure.
 *   Extra for sweaty activity: NATA position statement 2017 (McDermott et al., J Athl Train 52(9)): adult sweat
 *   rates during exercise 0.5–4.0 L/h, and people should not drink more than they lose. The tool adds the low end,
 *   0.5 L per hour, as a starting point, and tells the reader to use thirst and urine colour for more.
 *   Glass = 250 ml.
 */
(function (root, factory) {
  var K = (typeof module === 'object' && module.exports) ? require('./calc-kit.js') : root.CalcKit;
  var api = factory(K);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.WaterCalc = api; api.wire(); }
})(typeof self !== 'undefined' ? self : this, function (K) {
  'use strict';

  // EFSA adequate intake of total water, litres/day
  var AI = {
    man: 2.5, woman: 2.0, pregnant: 2.3, breastfeeding: 2.7,
    boy14: 2.5, girl14: 2.0, boy9: 2.1, girl9: 1.9, child4: 1.6
  };
  var DRINK_SHARE = 0.8;      // about 80% of total water comes from drinks
  var SWEAT_L_PER_HOUR = 0.5; // low end of adult sweat rates (NATA 2017)
  var GLASS_L = 0.25;
  var MAX_MIN = 480;          // up to 8 hours of sweaty activity

  var W = {
    en: {
      who: {
        man: 'Adult man (18+)', woman: 'Adult woman (18+)', pregnant: 'Pregnant woman', breastfeeding: 'Breastfeeding mother',
        boy14: 'Boy 14–17', girl14: 'Girl 14–17', boy9: 'Boy 9–13', girl9: 'Girl 9–13', child4: 'Child 4–8'
      },
      big: 'Water to drink each day',
      total: 'Total water a day (drinks + food)',
      fromFood: 'Comes from food (about 20%)',
      drinks: 'From drinks on an ordinary day',
      extra: 'Extra for your sweaty activity',
      drinkTotal: 'Drinks in total today',
      glasses: 'glasses',
      glassNote: 'A glass here means 250 ml (a quarter of a litre).',
      hot: 'Hot day or hot workplace: you will need more than this. Drink when you feel thirsty and check that your urine (pee) is pale yellow.',
      sport: 'Heavy sweaters can lose up to 4 litres an hour. Drink a little more if you are still thirsty, but do not drink so much that you feel bloated or gain weight during exercise.',
      count: 'Water, tea, milk, juice and soup all count. Fruit and vegetables add water too. Plain water is the best choice.',
      child: 'Children often forget to drink while playing. Offer water often, especially at school and in hot weather.',
      share: 'My daily water needs',
      err: { minutes: 'Enter minutes from 0 to 480 (8 hours).' },
      checked: 'Facts last checked'
    },
    sw: {
      who: {
        man: 'Mwanaume mzima (miaka 18+)', woman: 'Mwanamke mzima (miaka 18+)', pregnant: 'Mama mjamzito', breastfeeding: 'Mama anayenyonyesha',
        boy14: 'Mvulana wa miaka 14–17', girl14: 'Msichana wa miaka 14–17', boy9: 'Mvulana wa miaka 9–13', girl9: 'Msichana wa miaka 9–13', child4: 'Mtoto wa miaka 4–8'
      },
      big: 'Maji ya kunywa kila siku',
      total: 'Maji yote kwa siku (vinywaji + chakula)',
      fromFood: 'Yanatoka kwenye chakula (karibu 20%)',
      drinks: 'Kutoka kwenye vinywaji, siku ya kawaida',
      extra: 'Ziada kwa kazi au mazoezi ya kutoa jasho',
      drinkTotal: 'Vinywaji vyote leo',
      glasses: 'glasi',
      glassNote: 'Glasi moja hapa ni mililita 250 (ml 250), yaani robo lita.',
      hot: 'Siku ya joto kali au kazi sehemu yenye joto: utahitaji zaidi ya kiasi hiki. Kunywa ukihisi kiu, na hakikisha mkojo wako una rangi ya njano hafifu (pale yellow).',
      sport: 'Wanaotoa jasho jingi wanaweza kupoteza hadi lita 4 kwa saa. Ongeza kidogo kama bado una kiu, lakini usinywe kupita kiasi hadi tumbo kujaa au uzito kuongezeka wakati wa mazoezi.',
      count: 'Maji, chai, maziwa, juisi na supu vyote vinahesabika. Matunda na mboga pia vina maji. Maji ya kawaida ndiyo chaguo bora zaidi.',
      child: 'Watoto mara nyingi husahau kunywa wakicheza. Mpe maji mara kwa mara, hasa shuleni na wakati wa joto.',
      share: 'Kiasi changu cha maji kwa siku',
      err: { minutes: 'Andika dakika kati ya 0 na 480 (saa 8).' },
      checked: 'Taarifa hizi zilihakikiwa mara ya mwisho'
    }
  };

  function validate(input) {
    var m = input.minutes;
    return { ok: !!AI[input.who] && typeof m === 'number' && isFinite(m) && m >= 0 && m <= MAX_MIN };
  }

  // input: { who, minutes (sweaty activity per day), hot: true|false }
  function compute(input) {
    var who = AI[input.who] ? input.who : 'woman';
    var minutes = input.minutes > 0 ? input.minutes : 0;
    var total = AI[who];
    var drinks = K.round(total * DRINK_SHARE, 1);
    var food = K.round(total - drinks, 1);
    var extra = K.round(minutes / 60 * SWEAT_L_PER_HOUR, 1);
    var drinkTotal = K.round(drinks + extra, 1);
    return {
      who: who, minutes: minutes, hot: !!input.hot,
      total: total, food: food, drinks: drinks, extra: extra, drinkTotal: drinkTotal,
      glasses: Math.round(drinkTotal / GLASS_L),
      child: /^(boy|girl|child)/.test(who)
    };
  }

  // Swahili puts the number after the noun: "lita 1.6", "glasi 6".
  function litres(x, l) { return l === 'sw' ? 'lita ' + K.fmt(x, 1) : K.fmt(x, 1) + ' litres'; }
  function glasses(n, l) { var w = W[l] || W.en; return l === 'sw' ? w.glasses + ' ' + n : n + ' ' + w.glasses; }
  function big(r, l) { return litres(r.drinkTotal, l) + ' ≈ ' + glasses(r.glasses, l); }

  function lines(r, l) {
    var w = W[l] || W.en, a = [];
    a.push([w.total, litres(r.total, l)]);
    a.push([w.fromFood, litres(r.food, l)]);
    a.push([w.drinks, litres(r.drinks, l)]);
    if (r.extra > 0) a.push([w.extra, litres(r.extra, l)]);
    a.push([w.drinkTotal, big(r, l), 'total']);
    a.push([w.glassNote, '', 'note']);
    if (r.hot) a.push([w.hot, '', 'note']);
    if (r.extra > 0) a.push([w.sport, '', 'note']);
    if (r.child) a.push([w.child, '', 'note']);
    a.push([w.count, '', 'note']);
    return a;
  }

  function shareText(r, l) {
    var w = W[l] || W.en;
    return w.share + ' (' + w.who[r.who] + '): ' + big(r, l) + '.';
  }

  function wire() {
    if (typeof document === 'undefined') return;
    var l = K.lang(), w = W[l] || W.en, form = K.$('#ck-form'), last = '';
    if (!form) return;
    var mins = K.$('#minutes');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = { who: K.$('#who').value, minutes: K.toNumber(mins.value === '' ? '0' : mins.value), hot: K.$('#hot').checked };
      var check = validate(input);
      mins.setAttribute('aria-invalid', check.ok ? 'false' : 'true');
      K.$('#ck-error').textContent = check.ok ? '' : w.err.minutes;
      if (!check.ok) { K.$('#ck-result').hidden = true; return; }
      var r = compute(input);
      K.$('#ck-big-label').textContent = w.big;
      K.$('#ck-big').textContent = big(r, l);
      K.$('#ck-lines').innerHTML = lines(r, l).map(function (x) {
        if (x[2] === 'note') return '<li class="ck-note"><span>' + K.esc(x[0]) + '</span></li>';
        return '<li' + (x[2] === 'total' ? ' class="ck-total"' : '') + '><span>' + K.esc(x[0]) + '</span><b>' + K.esc(x[1]) + '</b></li>';
      }).join('');
      last = shareText(r, l);
      var canon = K.$('link[rel="canonical"]');
      K.$all('[data-ck-share]').forEach(function (a) { a.href = K.whatsappUrl(last, canon ? canon.href : location.href); });
      K.$('#ck-result').hidden = false;
    });
    form.addEventListener('reset', function () {
      K.$('#ck-result').hidden = true; K.$('#ck-error').textContent = ''; mins.setAttribute('aria-invalid', 'false');
    });
    if (K.T[l]) K.T[l].lastChecked = w.checked;
    K.init({ shareText: function () { return last || document.title; }, emailSummary: function () { return last; } });
  }

  return { AI: AI, DRINK_SHARE: DRINK_SHARE, SWEAT_L_PER_HOUR: SWEAT_L_PER_HOUR, MAX_MIN: MAX_MIN, W: W, validate: validate, compute: compute, lines: lines, big: big, shareText: shareText, wire: wire };
});
