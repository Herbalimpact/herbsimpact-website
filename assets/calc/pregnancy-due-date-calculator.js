/*!
 * pregnancy-due-date-calculator.js — estimated due date and current week of pregnancy (Herbal Impact).
 * Needs calc-kit.js (window.CalcKit in the browser, require() in Node for tests).
 * compute() and validate() are pure and tested in tests/pregnancy-due-date-calculator.test.js.
 * Facts checked 2026-12-15:
 *   ACOG Committee Opinion 700 (May 2017): due date = 280 days after the first day of the last menstrual period,
 *     assuming a 28-day cycle with ovulation on day 14; an ultrasound up to 13 weeks 6 days is the most accurate dating.
 *   NHS due date calculator (reviewed 21 Aug 2024): adjust for a longer or shorter cycle; pregnancy normally lasts 37–42 weeks.
 *     Cycle adjustment used here: due date moves by (cycle length − 28) days.
 *   NHS week-by-week guide: trimesters = weeks up to 12, 13–27, 28 onwards.
 *   NICHD / ACOG term definitions: early term 37w0d–38w6d, full term 39w0d–40w6d, late term 41w0d–41w6d, post-term 42w0d+.
 *   WHO antenatal care recommendations (2016): 8 contacts — first within 12 weeks, then 20, 26, 30, 34, 36, 38, 40 weeks.
 * Dates are handled as whole UTC day numbers, so time zones and clock changes cannot move a result by a day.
 */
(function (root, factory) {
  var K = (typeof module === 'object' && module.exports) ? require('./calc-kit.js') : root.CalcKit;
  var api = factory(K);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.DueDateCalc = api; api.wire(); }
})(typeof self !== 'undefined' ? self : this, function (K) {
  'use strict';

  var TERM = 280, CYCLE = 28, CYCLE_MIN = 21, CYCLE_MAX = 35, MAX_GA = 308; // days; 308 = 44 weeks
  var VISITS = [12, 20, 26, 30, 34, 36, 38, 40];
  var DAY = 86400000;

  var W = {
    en: {
      big: 'Your estimated due date',
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      now: 'How far along you are today', tri: 'Stage (trimester)', left: 'Time left until the due date',
      past: 'Days past the due date', due0: 'Today is the due date',
      triN: ['First trimester (up to week 12)', 'Second trimester (weeks 13 to 27)', 'Third trimester (week 28 onwards)'],
      window: 'Most babies come between (37 to 42 weeks)', to: ' to ',
      full: 'Full term starts (39 weeks)', third: 'Third trimester starts (28 weeks)',
      visits: 'Clinic visit dates (WHO schedule of 8 visits)',
      visit: function (w) { return w === 12 ? 'Visit 1: by 12 weeks' : 'Visit ' + (VISITS.indexOf(w) + 1) + ': ' + w + ' weeks'; },
      passed: ' (passed)',
      start: 'If you have not started antenatal clinic yet, go now. The World Health Organization advises a first visit within the first 12 weeks, but it is never too late to start.',
      late: 'You are past 41 weeks. Contact your clinic or hospital today if they have not already made a plan with you. After 42 weeks the risks for the baby go up.',
      near: 'You are at 37 weeks or more, so labour can start any day. Keep your bag, transport and clinic card ready.',
      est: 'This is an estimate. Only about 4 or 5 in every 100 babies arrive on the exact date. An early ultrasound scan is more accurate; if your clinic gives you a different date, use theirs.',
      danger: 'Go to hospital straight away for heavy bleeding, leaking fluid, severe headache, blurred vision, swollen face or hands, fever, severe belly pain, trouble breathing, or if the baby moves less than usual.',
      share: function (d, g) { return 'Estimated due date: ' + d + '. Today: ' + g + '.'; },
      err: {
        date: 'Choose a full date: day, month and year.',
        future: 'The first day of your last period cannot be in the future. Check the date.',
        old: 'That date is more than 44 weeks ago. Check the year, or ask your clinic to work out your dates.',
        cycle: 'Choose a cycle length between 21 and 35 days.',
        dueFar: 'That due date is more than 40 weeks away. Check the month and year.',
        dueOld: 'That due date passed more than 4 weeks ago. Check the month and year.'
      },
      checked: 'Facts last checked'
    },
    sw: {
      big: 'Tarehe yako ya makadirio ya kujifungua (due date)',
      days: ['Jumapili', 'Jumatatu', 'Jumanne', 'Jumatano', 'Alhamisi', 'Ijumaa', 'Jumamosi'],
      now: 'Umri wa mimba leo', tri: 'Kipindi cha mimba (trimester)', left: 'Muda uliobaki hadi tarehe hiyo',
      past: 'Siku zilizopita tangu tarehe hiyo', due0: 'Leo ndiyo tarehe ya makadirio',
      triN: ['Miezi 3 ya kwanza (first trimester): hadi wiki 12', 'Miezi 3 ya pili (second trimester): wiki 13 hadi 27', 'Miezi 3 ya mwisho (third trimester): kuanzia wiki 28'],
      window: 'Watoto wengi huzaliwa kati ya (wiki 37 hadi 42)', to: ' hadi ',
      full: 'Mimba inatimia kikamilifu (full term), wiki 39', third: 'Miezi 3 ya mwisho (third trimester) inaanza, wiki 28',
      visits: 'Tarehe za kwenda kliniki (ratiba ya WHO ya mahudhurio 8)',
      visit: function (w) { return w === 12 ? 'Hudhurio (visit) la 1: kabla ya wiki 12 kuisha' : 'Hudhurio (visit) la ' + (VISITS.indexOf(w) + 1) + ': wiki ' + w; },
      passed: ' (imepita)',
      start: 'Kama bado hujaanza kliniki ya wajawazito, nenda sasa. Shirika la Afya Duniani (WHO) linashauri uende mara ya kwanza ndani ya wiki 12 za mwanzo, lakini hujachelewa kuanza.',
      late: 'Umepita wiki 41. Wasiliana na kliniki au hospitali yako leo kama bado hamjapanga cha kufanya. Baada ya wiki 42 hatari kwa mtoto huongezeka.',
      near: 'Umefika wiki 37 au zaidi, kwa hiyo uchungu (labour) unaweza kuanza siku yoyote. Weka tayari begi, usafiri na kadi ya kliniki.',
      est: 'Hii ni tarehe ya makadirio (estimate). Ni watoto 4 au 5 tu kati ya 100 wanaozaliwa siku hiyo hasa. Kipimo cha ultrasound cha mapema ni sahihi zaidi; kliniki ikikupa tarehe tofauti, tumia ya kliniki.',
      danger: 'Nenda hospitali mara moja ukitokwa damu nyingi au maji ukeni, kichwa kikiuma sana, ukiona ukungu (blurred vision), uso au mikono ikivimba, ukipata homa, tumbo likiuma sana, ukishindwa kupumua vizuri, au mtoto akicheza kidogo kuliko kawaida.',
      share: function (d, g) { return 'Tarehe ya makadirio ya kujifungua (due date): ' + d + '. Umri wa mimba leo: ' + g + '.'; },
      err: {
        date: 'Chagua tarehe kamili: siku, mwezi na mwaka.',
        future: 'Siku ya kwanza ya hedhi (period) yako ya mwisho haiwezi kuwa siku ambayo bado haijafika. Angalia tarehe tena.',
        old: 'Tarehe hiyo ni zaidi ya wiki 44 zilizopita. Angalia mwaka, au omba kliniki ikusaidie kuhesabu.',
        cycle: 'Chagua mzunguko wa hedhi (cycle) kati ya siku 21 na 35.',
        dueFar: 'Tarehe hiyo ya kujifungua iko mbele zaidi ya wiki 40. Angalia mwezi na mwaka.',
        dueOld: 'Tarehe hiyo ya kujifungua ilipita zaidi ya wiki 4 zilizopita. Angalia mwezi na mwaka.'
      },
      checked: 'Taarifa hizi zilihakikiwa mara ya mwisho'
    }
  };

  // '2026-06-10' -> whole day number (UTC); NaN if it is not a real date.
  function toDay(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '').trim());
    if (!m) return NaN;
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3]), d = new Date(t);
    if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return NaN;
    return t / DAY;
  }
  function toIso(day) { return new Date(day * DAY).toISOString().slice(0, 10); }
  // Today's date on the user's own clock.
  function todayIso() {
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  // input: { mode: 'lmp'|'due', date: ISO, cycle: days (lmp only), today: ISO }
  function validate(input) {
    var d = toDay(input.date), t = toDay(input.today);
    if (isNaN(d) || isNaN(t)) return { ok: false, error: 'date', field: 'date' };
    if (input.mode === 'due') {
      if (d - t > TERM) return { ok: false, error: 'dueFar', field: 'date' };
      if (t - d > MAX_GA - TERM) return { ok: false, error: 'dueOld', field: 'date' };
      return { ok: true };
    }
    if (d > t) return { ok: false, error: 'future', field: 'date' };
    if (t - d > MAX_GA) return { ok: false, error: 'old', field: 'date' };
    var c = input.cycle;
    if (typeof c !== 'number' || !isFinite(c) || Math.floor(c) !== c || c < CYCLE_MIN || c > CYCLE_MAX) return { ok: false, error: 'cycle', field: 'cycle' };
    return { ok: true };
  }

  function compute(input) {
    var d = toDay(input.date), t = toDay(input.today);
    var due = input.mode === 'due' ? d : d + TERM + (input.cycle - CYCLE);
    var start = due - TERM;              // day 0 of the pregnancy count, after any cycle adjustment
    var ga = Math.max(0, t - start);     // days of pregnancy today
    var at = function (w) { return toIso(start + w * 7); };
    return {
      due: toIso(due), weekday: new Date(due * DAY).getUTCDay(), gaDays: ga, weeks: Math.floor(ga / 7), days: ga % 7,
      trimester: ga < 13 * 7 ? 1 : (ga < 28 * 7 ? 2 : 3), left: due - t,
      from37: at(37), full39: at(39), to42: at(42), third28: at(28),
      visits: VISITS.map(function (w) { return { week: w, date: at(w), passed: start + w * 7 < t }; })
    };
  }

  function span(days, l) {
    var w = Math.floor(days / 7), d = days % 7;
    if (l === 'sw') return 'wiki ' + w + (d ? ' na siku ' + d : '');
    return w + (w === 1 ? ' week' : ' weeks') + (d ? ' and ' + d + (d === 1 ? ' day' : ' days') : '');
  }
  function left(days, l) { return days < 7 ? (l === 'sw' ? 'siku ' + days : days + (days === 1 ? ' day' : ' days')) : span(days, l); }
  function date(iso, l) { return K.dateText(iso, l); }

  function lines(r, l) {
    var w = W[l] || W.en, a = [];
    a.push([w.now, span(r.gaDays, l), 'total']);
    a.push([w.tri, w.triN[r.trimester - 1]]);
    if (r.left > 0) a.push([w.left, left(r.left, l)]);
    else if (r.left === 0) a.push([w.due0, '✓']);
    else a.push([w.past, left(-r.left, l)]);
    if (r.gaDays >= 41 * 7) a.push([w.late, '', 'note']);
    else if (r.gaDays >= 37 * 7) a.push([w.near, '', 'note']);
    if (r.trimester < 3) a.push([w.third, date(r.third28, l)]);
    a.push([w.window, date(r.from37, l) + w.to + date(r.to42, l)]);
    a.push([w.full, date(r.full39, l)]);
    a.push([w.est, '', 'note']);
    a.push([w.visits, '', 'head']);
    r.visits.forEach(function (v) { a.push([w.visit(v.week), date(v.date, l) + (v.passed ? w.passed : '')]); });
    a.push([w.start, '', 'note']);
    a.push([w.danger, '', 'note']);
    return a;
  }
  function big(r, l) { var w = W[l] || W.en; return w.days[r.weekday] + ', ' + date(r.due, l); }
  function shareText(r, l) { var w = W[l] || W.en; return w.share(date(r.due, l), span(r.gaDays, l)); }

  function wire() {
    if (typeof document === 'undefined') return;
    var l = K.lang(), w = W[l] || W.en, form = K.$('#ck-form'), last = '';
    if (!form) return;
    function mode() { var m = K.$('input[name="mode"]:checked'); return m ? m.value : 'lmp'; }
    function show() {
      var due = mode() === 'due';
      K.$('#f-lmp').hidden = due; K.$('#f-cycle').hidden = due; K.$('#f-due').hidden = !due;
    }
    function clear() {
      K.$('#ck-result').hidden = true; K.$('#ck-error').textContent = '';
      ['lmp', 'cycle', 'due'].forEach(function (id) { K.$('#' + id).setAttribute('aria-invalid', 'false'); });
    }
    K.$('#lmp').max = todayIso();
    K.$all('input[name="mode"]').forEach(function (i) { i.addEventListener('change', function () { show(); clear(); }); });
    show();
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clear();
      var m = mode(), input = { mode: m, date: K.$(m === 'due' ? '#due' : '#lmp').value, cycle: K.toNumber(K.$('#cycle').value), today: todayIso() };
      var check = validate(input);
      if (!check.ok) {
        K.$(check.field === 'cycle' ? '#cycle' : (m === 'due' ? '#due' : '#lmp')).setAttribute('aria-invalid', 'true');
        K.$('#ck-error').textContent = w.err[check.error];
        return;
      }
      var r = compute(input);
      K.$('#ck-big-label').textContent = w.big;
      K.$('#ck-big').textContent = big(r, l);
      K.$('#ck-lines').innerHTML = lines(r, l).map(function (x) {
        if (x[2] === 'note') return '<li class="ck-note"><span>' + K.esc(x[0]) + '</span></li>';
        if (x[2] === 'head') return '<li class="ck-total"><span>' + K.esc(x[0]) + '</span></li>';
        return '<li' + (x[2] === 'total' ? ' class="ck-total"' : '') + '><span>' + K.esc(x[0]) + '</span><b class="ck-wrap">' + K.esc(x[1]) + '</b></li>';
      }).join('');
      last = shareText(r, l);
      var canon = K.$('link[rel="canonical"]');
      K.$all('[data-ck-share]').forEach(function (a) { a.href = K.whatsappUrl(last, canon ? canon.href : location.href); });
      K.$('#ck-result').hidden = false;
    });
    form.addEventListener('reset', function () { setTimeout(show, 0); clear(); });
    if (K.T[l]) K.T[l].lastChecked = w.checked;
    K.init({ shareText: function () { return last || document.title; }, emailSummary: function () { return last; } });
  }

  return { W: W, VISITS: VISITS, toDay: toDay, toIso: toIso, validate: validate, compute: compute, lines: lines, big: big, shareText: shareText, span: span, wire: wire };
});
