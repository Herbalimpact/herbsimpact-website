// node tests/blood-sugar-converter.test.js — worked examples done by hand.
// 1 mmol/L = 18.016 mg/dL (glucose 180.16 g/mol). Bands: ADA Standards of Care in Diabetes—2026, sections 2 and 6.
const S = require('../assets/calc/blood-sugar-converter.js');
let pass = 0, fail = 0;
function eq(name, got, want) {
  const ok = typeof want === 'number' ? Math.abs(got - want) < 1e-6 : got === want;
  if (ok) pass++; else { fail++; console.log('FAIL', name, 'got', got, 'want', want); }
}
let r;
// 1. Conversion both ways. 5.5 x 18.016 = 99.088 -> 99 mg/dL; 100 / 18.016 = 5.5506 -> 5.6 mmol/L.
r = S.compute({ value: 5.5, unit: 'mmol', when: 'fasting' });
eq('5.5 mmol -> mg exact', r.mg, 99.088); eq('5.5 mmol -> 99 mg/dL', S.big(r), '99 mg/dL'); eq('5.5 fasting normal', r.band, 'normal');
r = S.compute({ value: 100, unit: 'mg', when: 'fasting' });
eq('100 mg -> mmol exact', r.mmol, 100 / 18.016); eq('100 mg -> 5.6 mmol/L', S.big(r), '5.6 mmol/L'); eq('100 mg fasting pre', r.band, 'pre');
// Round trip: 7.0 -> 126.112 -> back 7.0
eq('round trip', S.toMmol(S.toMg(7.0)), 7.0);
// ADA table pairs match when converted with 18.016: 126->7.0, 140->7.8, 199->11.0, 200->11.1, 70->3.9, 54->3.0, 180->10.0, 130->7.2, 80->4.4
[[126, '7.0'], [140, '7.8'], [199, '11.0'], [200, '11.1'], [70, '3.9'], [54, '3.0'], [180, '10.0'], [130, '7.2'], [80, '4.4'], [125, '6.9']].forEach(([mg, mm]) => {
  eq('ADA pair ' + mg, S.compute({ value: mg, unit: 'mg', when: 'random' }).mmolText, mm);
});
// The "about 18" rule gives 7 x 18 = 126 too
eq('7 mmol -> 126 mg/dL', S.compute({ value: 7, unit: 'mmol', when: 'fasting' }).mgText, '126');
// 2. Fasting band edges, no diabetes (ADA: <100 / 100-125 / >=126; 5.6 / 6.9 / 7.0)
const f = (v, u) => S.compute({ value: v, unit: u, when: 'fasting' }).band;
eq('fast 99 mg', f(99, 'mg'), 'normal'); eq('fast 125 mg', f(125, 'mg'), 'pre'); eq('fast 126 mg', f(126, 'mg'), 'diab');
eq('fast 5.5', f(5.5, 'mmol'), 'normal'); eq('fast 5.6', f(5.6, 'mmol'), 'pre'); eq('fast 6.9', f(6.9, 'mmol'), 'pre'); eq('fast 7.0', f(7.0, 'mmol'), 'diab');
eq('fast 6.94 shows 6.9 -> pre', f(6.94, 'mmol'), 'pre'); eq('fast 6.95 shows 7.0 -> diab', f(6.95, 'mmol'), 'diab');
eq('fast 99.4 mg shows 99', f(99.4, 'mg'), 'normal'); eq('fast 99.5 mg shows 100', f(99.5, 'mg'), 'pre');
// 3. After-meal (2 h) edges: <140 / 140-199 / >=200; 7.8 / 11.0 / 11.1
const a = (v, u) => S.compute({ value: v, unit: u, when: 'after' }).band;
eq('after 139', a(139, 'mg'), 'normal'); eq('after 140', a(140, 'mg'), 'pre'); eq('after 199', a(199, 'mg'), 'pre'); eq('after 200', a(200, 'mg'), 'diab');
eq('after 7.7', a(7.7, 'mmol'), 'normal'); eq('after 7.8', a(7.8, 'mmol'), 'pre'); eq('after 11.0', a(11.0, 'mmol'), 'pre'); eq('after 11.1', a(11.1, 'mmol'), 'diab');
// 11.1 mmol x 18.016 = 199.98 mg — still "diabetes range" because the band is checked in the unit typed
eq('11.1 shows 200 mg/dL', S.compute({ value: 11.1, unit: 'mmol', when: 'after' }).mgText, '200');
// 4. Random: >= 200 / 11.1 high
const rd = (v, u) => S.compute({ value: v, unit: u, when: 'random' }).band;
eq('random 199', rd(199, 'mg'), 'noSign'); eq('random 200', rd(200, 'mg'), 'highRandom'); eq('random 11.0', rd(11.0, 'mmol'), 'noSign'); eq('random 11.1', rd(11.1, 'mmol'), 'highRandom');
// 5. Lows (any time, either group): <54 / 3.0 very low; 54-69 / 3.0-3.8 low; 70 / 3.9 not low
eq('53 mg very low', rd(53, 'mg'), 'veryLow'); eq('54 mg low', rd(54, 'mg'), 'low'); eq('69 mg low', rd(69, 'mg'), 'low'); eq('70 mg not low', rd(70, 'mg'), 'noSign');
eq('2.9 very low', f(2.9, 'mmol'), 'veryLow'); eq('3.0 low', f(3.0, 'mmol'), 'low'); eq('3.8 low', f(3.8, 'mmol'), 'low'); eq('3.9 fasting normal', f(3.9, 'mmol'), 'normal');
eq('very low level urgent', S.compute({ value: 2.5, unit: 'mmol', when: 'random', diabetes: true }).level, 'urgent');
eq('low level', S.compute({ value: 3.5, unit: 'mmol', when: 'after', diabetes: true }).level, 'low');
// 6. People with diabetes (ADA 6.3/6.2): before meals 80-130 (4.4-7.2); after meals <180 (10.0); range 70-180 (3.9-10.0)
const d = (v, u, w) => S.compute({ value: v, unit: u, when: w, diabetes: true }).band;
eq('dia fast 79', d(79, 'mg', 'fasting'), 'belowTarget'); eq('dia fast 80', d(80, 'mg', 'fasting'), 'inTarget'); eq('dia fast 130', d(130, 'mg', 'fasting'), 'inTarget'); eq('dia fast 131', d(131, 'mg', 'fasting'), 'aboveTarget');
eq('dia fast 4.3', d(4.3, 'mmol', 'fasting'), 'belowTarget'); eq('dia fast 4.4', d(4.4, 'mmol', 'fasting'), 'inTarget'); eq('dia fast 7.2', d(7.2, 'mmol', 'fasting'), 'inTarget'); eq('dia fast 7.3', d(7.3, 'mmol', 'fasting'), 'aboveTarget');
eq('dia after 179', d(179, 'mg', 'after'), 'inTarget'); eq('dia after 180', d(180, 'mg', 'after'), 'aboveTarget'); eq('dia after 9.9', d(9.9, 'mmol', 'after'), 'inTarget'); eq('dia after 10.0', d(10.0, 'mmol', 'after'), 'aboveTarget');
eq('dia random 180', d(180, 'mg', 'random'), 'inRange'); eq('dia random 181', d(181, 'mg', 'random'), 'aboveRange'); eq('dia random 10.0', d(10.0, 'mmol', 'random'), 'inRange'); eq('dia random 10.1', d(10.1, 'mmol', 'random'), 'aboveRange');
eq('dia 7.0 fasting is not "diabetes range" wording', d(7.0, 'mmol', 'fasting'), 'inTarget');
// 7. Every band reachable in both units and every unit/when/group: mmol 1..50 step 0.1 and mg 18..900 — check no gaps (always a key with words)
let gaps = 0;
['none', 'diabetes'].forEach((g) => ['fasting', 'after', 'random'].forEach((w) => {
  for (let x = 10; x <= 500; x++) { const b = S.bandOf(x / 10, 'mmol', w, g === 'diabetes'); if (!S.W.en.band[b] || !S.W.sw.band[b]) gaps++; }
  for (let x = 18; x <= 900; x++) { const b = S.bandOf(x, 'mg', w, g === 'diabetes'); if (!S.W.en.band[b] || !S.W.sw.band[b]) gaps++; }
}));
eq('no gaps in bands', gaps, 0);
// Both units agree on the band for every ADA-listed whole mg/dL edge value when converted and rounded (consistency check)
let disagree = [];
['none', 'diabetes'].forEach((g) => ['fasting', 'after', 'random'].forEach((w) => {
  [53, 54, 69, 70, 79, 80, 99, 100, 125, 126, 130, 131, 139, 140, 179, 180, 181, 199, 200].forEach((mg) => {
    const mm = Math.round(mg / 18.016 * 10) / 10;
    if (S.bandOf(mg, 'mg', w, g === 'diabetes') !== S.bandOf(mm, 'mmol', w, g === 'diabetes')) disagree.push(g + '/' + w + '/' + mg);
  });
}));
// Known, accepted differences: ADA's own mmol and mg edges are rounded (79 mg/dL = 4.39 mmol/L shows as 4.4; 181 mg/dL = 10.05 shows as 10.0); list them so a change is noticed.
eq('unit disagreements at edges', disagree.join(','), 'diabetes/fasting/79,diabetes/random/181');
// 8. Large values and zero
r = S.compute({ value: 33.3, unit: 'mmol', when: 'random' });
eq('33.3 -> 600 mg/dL', r.mgText, '600'); eq('33.3 high', r.band, 'highRandom');
eq('900 mg -> 50.0 mmol', S.compute({ value: 900, unit: 'mg', when: 'random' }).mmolText, '50.0');
eq('zero invalid', S.validate({ unit: 'mmol', value: 0 }).ok, false);
eq('zero mg invalid', S.validate({ unit: 'mg', value: 0 }).ok, false);
eq('NaN invalid', S.validate({ unit: 'mmol', value: NaN }).ok, false);
eq('negative invalid', S.validate({ unit: 'mg', value: -5 }).ok, false);
eq('51 mmol invalid', S.validate({ unit: 'mmol', value: 51 }).ok, false);
eq('901 mg invalid', S.validate({ unit: 'mg', value: 901 }).ok, false);
eq('1 mmol ok', S.validate({ unit: 'mmol', value: 1 }).ok, true);
eq('18 mg ok', S.validate({ unit: 'mg', value: 18 }).ok, true);
// Wrong unit hints: 110 typed with mmol chosen -> looks like mg/dL; 6.2 typed with mg chosen -> looks like mmol/L
eq('110 as mmol wrong unit', S.validate({ unit: 'mmol', value: 110 }).wrongUnit, true);
eq('6.2 as mg wrong unit', S.validate({ unit: 'mg', value: 6.2 }).wrongUnit, true);
eq('45 as mmol not flagged', S.validate({ unit: 'mmol', value: 45 }).wrongUnit, false);
// 9. Words and output lines
r = S.compute({ value: 7.8, unit: 'mmol', when: 'after' });
eq('lines first', S.lines(r, 'en')[0][1], '7.8 mmol/L');
eq('lines total', S.lines(r, 'en')[1][1], '141 mg/dL'); // 7.8 x 18.016 = 140.52 -> 141
eq('lines total label sw', S.lines(r, 'sw')[1][0], 'Kipimo hichohicho kwa mg/dL');
eq('no target note without diabetes', S.lines(r, 'en').length, 5);
eq('target note with diabetes', S.lines(S.compute({ value: 7.8, unit: 'mmol', when: 'after', diabetes: true }), 'en').length, 6);
eq('share text', S.shareText(S.compute({ value: 126, unit: 'mg', when: 'fasting' }), 'en'), 'My blood sugar reading: 126 mg/dL = 7.0 mmol/L (Fasting (no food for 8+ hours) or before a meal). In the diabetes range.');
const keys = (o) => JSON.stringify(Object.keys(o).sort());
eq('sw has every en key', Object.keys(S.W.en).filter((k) => !(k in S.W.sw)).join(','), '');
['band', 'advice', 'when', 'big', 'err', 'hint'].forEach((k) => eq('sw ' + k + ' keys', keys(S.W.sw[k]), keys(S.W.en[k])));
Object.keys(S.LEVEL).forEach((b) => eq('advice for ' + b, !!S.W.en.advice[S.LEVEL[b]] && !!S.W.sw.advice[S.LEVEL[b]], true));
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
