/*!
 * blood-pressure-checker.js — which range a blood pressure reading falls in (Herbal Impact).
 * Needs calc-kit.js (window.CalcKit in the browser, require() in Node for tests).
 * compute() and validate() are pure and tested in tests/blood-pressure-checker.test.js.
 * Facts checked 2026-12-14:
 *   AHA/ACC 2025 High Blood Pressure Guideline (adults): normal <120 and <80; elevated 120–129 and <80;
 *     stage 1 130–139 or 80–89; stage 2 ≥140 or ≥90; severe above 180/120 (the higher category of the two numbers wins).
 *   WHO hypertension fact sheet (25 Sep 2025): hypertension is diagnosed when readings on two different days are
 *     ≥140 systolic and/or ≥90 diastolic; very high pressure (usually 180/120 or more) with severe headache, chest pain,
 *     dizziness, difficulty breathing, confusion or abnormal heart rhythm needs care immediately.
 *   NHS (reviewed 11 Jul 2023): low blood pressure is a reading below 90/60 mmHg.
 *   Two readings are averaged (rounded to whole mmHg) and the average is classified.
 */
(function (root, factory) {
  var K = (typeof module === 'object' && module.exports) ? require('./calc-kit.js') : root.CalcKit;
  var api = factory(K);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.BPCheck = api; api.wire(); }
})(typeof self !== 'undefined' ? self : this, function (K) {
  'use strict';

  var LIMITS = { sysMin: 60, sysMax: 300, diaMin: 30, diaMax: 200 };

  var W = {
    en: {
      cat: {
        low: 'Low blood pressure', normal: 'Normal', elevated: 'Elevated',
        stage1: 'High blood pressure: stage 1', stage2: 'High blood pressure: stage 2', severe: 'Very high (severe)'
      },
      big: 'Your reading is in this range',
      reading: 'Your reading', average: 'Average of your 2 readings', top: 'Top number (systolic)', bottom: 'Bottom number (diastolic)',
      range: 'Range', who: 'By the WHO rule (140/90 or more on two different days)',
      whoYes: 'This reading is in the high range', whoNo: 'This reading is below 140/90',
      msg: {
        low: 'Below 90/60. Many healthy people have low blood pressure and feel fine. If you often feel dizzy, faint or very weak, see a health worker.',
        normal: 'A healthy range. Keep it there: move your body most days, eat less salt, plenty of vegetables and fruit, and do not smoke. Check again at least once a year.',
        elevated: 'Higher than ideal, but not yet high blood pressure. This is the best time to act: less salt, more movement, a healthy weight and less alcohol can bring it down. Check again within a few months.',
        stage1: 'This is in the high blood pressure range used by the American Heart Association. Measure again on another day. If it stays this high, see a health worker. Lifestyle changes help a lot at this stage.',
        stage2: 'This is high blood pressure. One reading is not a diagnosis, so measure again on another day, but please see a health worker soon, even if you feel well. High blood pressure often has no signs.',
        severe: 'This reading is very high. Rest quietly for 5 minutes and measure again. If it is still this high, see a health worker today. If you also have chest pain, a severe headache, trouble breathing, confusion, weakness on one side, or trouble seeing or speaking, get emergency help now.'
      },
      tip: 'For a true reading: sit quietly for 5 minutes first, back supported, feet flat, arm resting at heart level. No coffee, smoking or exercise in the 30 minutes before.',
      note: 'One reading can be high because of stress, pain or rushing. Doctors look at readings taken on different days.',
      share: 'My blood pressure check',
      err: {
        sys: 'Enter the top number (systolic) between 60 and 300.',
        dia: 'Enter the bottom number (diastolic) between 30 and 200.',
        order: 'The top number (systolic) should be bigger than the bottom number (diastolic). Please check the order.',
        pair: 'For a second reading, enter both numbers, or leave both boxes empty.'
      },
      checked: 'Facts last checked'
    },
    sw: {
      cat: {
        low: 'Shinikizo la damu (presha) la chini', normal: 'Kawaida (normal)', elevated: 'Juu kidogo (elevated)',
        stage1: 'Shinikizo la damu (presha) la juu: hatua ya 1', stage2: 'Shinikizo la damu (presha) la juu: hatua ya 2', severe: 'Juu sana (severe)'
      },
      big: 'Kipimo chako kiko kwenye kundi hili',
      reading: 'Kipimo chako', average: 'Wastani (average) wa vipimo vyako 2', top: 'Namba ya juu (systolic)', bottom: 'Namba ya chini (diastolic)',
      range: 'Kundi', who: 'Kwa kanuni ya WHO (140/90 au zaidi kwa siku mbili tofauti)',
      whoYes: 'Kipimo hiki kiko kwenye kiwango cha juu', whoNo: 'Kipimo hiki kiko chini ya 140/90',
      msg: {
        low: 'Chini ya 90/60. Watu wengi wenye afya wana presha ya chini na wanajisikia vizuri. Kama mara nyingi unahisi kizunguzungu, kuzimia au udhaifu mkubwa, muone mtaalamu wa afya.',
        normal: 'Kiwango kizuri. Kilinde: fanya mazoezi siku nyingi, punguza chumvi, kula mboga na matunda kwa wingi, na usivute sigara. Pima tena angalau mara moja kwa mwaka.',
        elevated: 'Iko juu kidogo kuliko inavyofaa, lakini bado si presha ya juu. Huu ni wakati mzuri wa kuchukua hatua: punguza chumvi, ongeza mazoezi, linda uzito wako na punguza pombe. Pima tena ndani ya miezi michache.',
        stage1: 'Hiki ni kiwango cha presha ya juu kwa kipimo cha Chama cha Moyo cha Marekani (American Heart Association). Pima tena siku nyingine. Kama kinabaki juu hivi, muone mtaalamu wa afya. Kubadili mtindo wa maisha husaidia sana katika hatua hii.',
        stage2: 'Hii ni presha ya juu. Kipimo kimoja si uchunguzi kamili (diagnosis), kwa hiyo pima tena siku nyingine, lakini tafadhali muone mtaalamu wa afya mapema, hata kama unajisikia vizuri. Presha ya juu mara nyingi haina dalili.',
        severe: 'Kipimo hiki kiko juu sana. Pumzika kimya kwa dakika 5, kisha pima tena. Kama bado kiko juu hivi, muone mtaalamu wa afya leo. Kama pia una maumivu ya kifua, kichwa kinauma sana, unashindwa kupumua, unachanganyikiwa, upande mmoja wa mwili umelegea, au unashindwa kuona au kuongea, tafuta msaada wa dharura sasa hivi.'
      },
      tip: 'Ili kupata kipimo sahihi: kaa kimya kwa dakika 5 kwanza, mgongo umeegemea, miguu chini, mkono umepumzika usawa wa moyo. Usinywe kahawa, usivute sigara wala kufanya mazoezi dakika 30 kabla.',
      note: 'Kipimo kimoja kinaweza kuwa juu kwa sababu ya msongo wa mawazo, maumivu au haraka. Madaktari huangalia vipimo vya siku tofauti.',
      share: 'Kipimo changu cha shinikizo la damu (presha)',
      err: {
        sys: 'Andika namba ya juu (systolic) kati ya 60 na 300.',
        dia: 'Andika namba ya chini (diastolic) kati ya 30 na 200.',
        order: 'Namba ya juu (systolic) inapaswa kuwa kubwa kuliko namba ya chini (diastolic). Tafadhali angalia mpangilio.',
        pair: 'Kwa kipimo cha pili, andika namba zote mbili, au acha visanduku vyote viwili vitupu.'
      },
      checked: 'Taarifa hizi zilihakikiwa mara ya mwisho'
    }
  };

  function num(v) { return typeof v === 'number' && isFinite(v); }
  function okPair(s, d) {
    if (!num(s) || s < LIMITS.sysMin || s > LIMITS.sysMax) return 'sys';
    if (!num(d) || d < LIMITS.diaMin || d > LIMITS.diaMax) return 'dia';
    if (s <= d) return 'order';
    return null;
  }

  // input: { sys1, dia1, sys2 (or null), dia2 (or null) }
  function validate(input) {
    var e = okPair(input.sys1, input.dia1);
    if (e) return { ok: false, error: e, field: e === 'dia' ? 'dia1' : 'sys1' };
    var has2 = input.sys2 !== null && input.sys2 !== undefined, hasD2 = input.dia2 !== null && input.dia2 !== undefined;
    if (has2 !== hasD2) return { ok: false, error: 'pair', field: has2 ? 'dia2' : 'sys2' };
    if (has2) {
      e = okPair(input.sys2, input.dia2);
      if (e) return { ok: false, error: e, field: e === 'dia' ? 'dia2' : 'sys2' };
    }
    return { ok: true };
  }

  function category(s, d) {
    if (s > 180 || d > 120) return 'severe';
    if (s >= 140 || d >= 90) return 'stage2';
    if (s >= 130 || d >= 80) return 'stage1';
    if (s >= 120) return 'elevated';
    if (s < 90 || d < 60) return 'low';
    return 'normal';
  }

  function compute(input) {
    var two = input.sys2 !== null && input.sys2 !== undefined;
    var s = two ? K.round((input.sys1 + input.sys2) / 2, 0) : K.round(input.sys1, 0);
    var d = two ? K.round((input.dia1 + input.dia2) / 2, 0) : K.round(input.dia1, 0);
    return { sys: s, dia: d, two: two, cat: category(s, d), whoHigh: s >= 140 || d >= 90 };
  }

  function lines(r, l) {
    var w = W[l] || W.en, a = [];
    a.push([r.two ? w.average : w.reading, r.sys + '/' + r.dia + ' mmHg']);
    a.push([w.top, r.sys + ' mmHg']);
    a.push([w.bottom, r.dia + ' mmHg']);
    a.push([w.range, w.cat[r.cat], 'total']);
    a.push([w.who, r.whoHigh ? w.whoYes : w.whoNo]);
    a.push([w.msg[r.cat], '', 'note']);
    if (r.cat !== 'normal' && r.cat !== 'low') a.push([w.note, '', 'note']);
    a.push([w.tip, '', 'note']);
    return a;
  }
  function big(r, l) { var w = W[l] || W.en; return w.cat[r.cat] + ' · ' + r.sys + '/' + r.dia; }
  function shareText(r, l) { var w = W[l] || W.en; return w.share + ': ' + r.sys + '/' + r.dia + ' mmHg, ' + w.cat[r.cat] + '.'; }

  function wire() {
    if (typeof document === 'undefined') return;
    var l = K.lang(), w = W[l] || W.en, form = K.$('#ck-form'), last = '';
    if (!form) return;
    var ids = ['sys1', 'dia1', 'sys2', 'dia2'];
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = {};
      ids.forEach(function (id) { var x = K.$('#' + id).value.trim(); v[id] = x === '' ? null : K.toNumber(x); K.$('#' + id).setAttribute('aria-invalid', 'false'); });
      if (v.sys1 === null) v.sys1 = NaN;
      if (v.dia1 === null) v.dia1 = NaN;
      var check = validate(v);
      if (!check.ok) {
        K.$('#' + check.field).setAttribute('aria-invalid', 'true');
        K.$('#ck-error').textContent = w.err[check.error];
        K.$('#ck-result').hidden = true;
        return;
      }
      K.$('#ck-error').textContent = '';
      var r = compute(v);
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
      ids.forEach(function (id) { K.$('#' + id).setAttribute('aria-invalid', 'false'); });
    });
    if (K.T[l]) K.T[l].lastChecked = w.checked;
    K.init({ shareText: function () { return last || document.title; }, emailSummary: function () { return last; } });
  }

  return { LIMITS: LIMITS, W: W, validate: validate, category: category, compute: compute, lines: lines, big: big, shareText: shareText, wire: wire };
});
