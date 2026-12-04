// node tests/bmi-calculator.test.js — worked examples done by hand.
// BMI = kg / m^2 (WHO); categories < 18.5 / < 25 / < 30 / < 35 / < 40 / 40+ (CDC); healthy weight = 18.5 x m^2 to 24.9 x m^2.
const B = require('../assets/calc/bmi-calculator.js');
let pass = 0, fail = 0;
function eq(name, got, want) {
  const ok = typeof want === 'number' ? Math.abs(got - want) < 1e-6 : got === want;
  if (ok) pass++; else { fail++; console.log('FAIL', name, 'got', got, 'want', want); }
}
let r;
// 1. 170 cm, 70 kg: 70 / 1.7^2 = 70 / 2.89 = 24.221 -> 24.2, healthy. Range 18.5 x 2.89 = 53.465, 24.9 x 2.89 = 71.961. Middle 22 x 2.89 = 63.58.
r = B.compute({ unit: 'metric', heightCm: 170, weightKg: 70 });
eq('170/70 bmi', r.bmi, 70 / 2.89); eq('170/70 big', B.big(r), '24.2'); eq('170/70 cat', r.category, 'healthy');
eq('170/70 low', B.wt(r.lowKg, 'metric'), '53.5 kg'); eq('170/70 high', B.wt(r.highKg, 'metric'), '72.0 kg'); eq('170/70 mid', B.wt(r.midKg, 'metric'), '63.6 kg');
eq('170/70 no change', r.direction, 'none'); eq('170/70 note (24.2 in 23-25)', r.lowerThresholdNote, true);
// 2. Boundary 25.0: 160 cm, 64 kg -> 64 / 2.56 = 25.0, overweight. Lose 64 - 24.9 x 2.56 (63.744) = 0.256 -> 0.3 kg.
r = B.compute({ unit: 'metric', heightCm: 160, weightKg: 64 });
eq('160/64 big', B.big(r), '25.0'); eq('160/64 cat', r.category, 'over'); eq('160/64 lose', r.direction, 'lose'); eq('160/64 lose kg', B.wt(r.changeKg, 'metric'), '0.3 kg');
eq('160/64 no note (25 not in bands)', r.lowerThresholdNote, false);
// Just under 25: 160 cm, 63.9 kg -> 24.96 -> shows 25.0 so counted overweight (label matches number shown); 63.8 -> 24.92 -> 24.9 healthy.
eq('160/63.9 cat', B.compute({ unit: 'metric', heightCm: 160, weightKg: 63.9 }).category, 'over');
eq('160/63.8 cat', B.compute({ unit: 'metric', heightCm: 160, weightKg: 63.8 }).category, 'healthy');
// 3. Boundary 18.5: 180 cm (3.24 m^2), 59.7 kg -> 18.426 -> 18.4 underweight; gain 18.5 x 3.24 - 59.7 = 59.94 - 59.7 = 0.24 -> 0.2 kg.
r = B.compute({ unit: 'metric', heightCm: 180, weightKg: 59.7 });
eq('180/59.7 big', B.big(r), '18.4'); eq('180/59.7 cat', r.category, 'under'); eq('180/59.7 gain', r.direction, 'gain'); eq('180/59.7 gain kg', B.wt(r.changeKg, 'metric'), '0.2 kg');
r = B.compute({ unit: 'metric', heightCm: 180, weightKg: 59.94 });
eq('180/59.94 exactly 18.5 healthy', r.category, 'healthy'); eq('180/59.94 big', B.big(r), '18.5');
// 4. Class edges: 175 cm (3.0625 m^2) x 30 = 91.875 kg -> 30.0 ob1; x 35 = 107.1875 -> 35.0 ob2; 150 cm x 40 (2.25 x 40 = 90) -> 40.0 ob3.
eq('30.0 ob1', B.compute({ unit: 'metric', heightCm: 175, weightKg: 91.875 }).category, 'ob1');
eq('29.9 over', B.compute({ unit: 'metric', heightCm: 175, weightKg: 91.5 }).category, 'over'); // 91.5/3.0625 = 29.878
eq('35.0 ob2', B.compute({ unit: 'metric', heightCm: 175, weightKg: 107.1875 }).category, 'ob2');
r = B.compute({ unit: 'metric', heightCm: 150, weightKg: 90 });
eq('40.0 ob3', r.category, 'ob3'); eq('150/90 big', B.big(r), '40.0');
eq('150/90 lose', B.wt(r.changeKg, 'metric'), '34.0 kg'); // 90 - 24.9 x 2.25 (56.025) = 33.975
// 5. Imperial: 5 ft 9 in, 160 lb. 69 in = 175.26 cm; 160 lb = 72.5747792 kg; BMI 23.628 (CDC 703 x 160 / 69^2 = 23.625) -> 23.6.
r = B.compute({ unit: 'imperial', heightFt: 5, heightIn: 9, weightLb: 160 });
eq('imp big', B.big(r), '23.6'); eq('imp cat', r.category, 'healthy'); eq('imp cm', r.heightCm, 175.26);
eq('imp agrees with CDC 703 formula to 0.01', Math.abs(r.bmi - 703 * 160 / (69 * 69)) < 0.01, true);
// Healthy range in lb: 18.5 x 1.75260^2 = 56.825 kg = 125.28 lb; 24.9 x 3.0716 = 76.483 kg = 168.62 lb
eq('imp low lb', B.wt(r.lowKg, 'imperial'), '125.3 lb'); eq('imp high lb', B.wt(r.highKg, 'imperial'), '168.6 lb');
eq('imp lines in lb', B.lines(r, 'en')[1][1], '125.3 lb – 168.6 lb');
// 6 ft 0 in, inches left empty (treated as 0): 72 in = 182.88 cm, 200 lb = 90.718 kg -> 27.124 -> 27.1 overweight (CDC 703: 27.12)
r = B.compute({ unit: 'imperial', heightFt: 6, heightIn: 0, weightLb: 200 });
eq('6ft/200lb', B.big(r), '27.1'); eq('6ft/200lb cat', r.category, 'over'); eq('27.1 no note', r.lowerThresholdNote, false);
// 6. Lower-threshold note: 165 cm, 64 kg -> 64 / 2.7225 = 23.508 -> 23.5 healthy + note; 28.0 overweight + note
r = B.compute({ unit: 'metric', heightCm: 165, weightKg: 64 });
eq('23.5 note', r.lowerThresholdNote, true); eq('23.5 cat', r.category, 'healthy');
eq('note is last line', B.lines(r, 'sw').slice(-1)[0][2], 'note');
eq('28.0 note', B.compute({ unit: 'metric', heightCm: 165, weightKg: 76.23 }).lowerThresholdNote, true); // 76.23/2.7225 = 28.0
eq('22.9 no note', B.compute({ unit: 'metric', heightCm: 165, weightKg: 62.4 }).lowerThresholdNote, false); // 22.92
// 7. Large values at the limits: 250 cm, 300 kg -> 48.0 ob3; 100 cm, 20 kg -> 20.0 healthy
eq('250/300', B.big(B.compute({ unit: 'metric', heightCm: 250, weightKg: 300 })), '48.0');
eq('100/20', B.compute({ unit: 'metric', heightCm: 100, weightKg: 20 }).category, 'healthy');
// 8. Validation: zero, out of range, NaN
eq('zero weight invalid', B.validate({ unit: 'metric', heightCm: 170, weightKg: 0 }).weightOk, false);
eq('zero height invalid', B.validate({ unit: 'metric', heightCm: 0, weightKg: 70 }).heightOk, false);
eq('height in metres caught', B.validate({ unit: 'metric', heightCm: 1.7, weightKg: 70 }).heightOk, false);
eq('NaN weight invalid', B.validate({ unit: 'metric', heightCm: 170, weightKg: NaN }).weightOk, false);
eq('301 kg invalid', B.validate({ unit: 'metric', heightCm: 170, weightKg: 301 }).weightOk, false);
eq('ok metric', JSON.stringify(B.validate({ unit: 'metric', heightCm: 170, weightKg: 70 })), '{"heightOk":true,"weightOk":true}');
eq('12 inches invalid', B.validate({ unit: 'imperial', heightFt: 5, heightIn: 12, weightLb: 150 }).heightOk, false);
eq('9 ft invalid', B.validate({ unit: 'imperial', heightFt: 9, heightIn: 0, weightLb: 150 }).heightOk, false);
eq('inches optional', B.validate({ unit: 'imperial', heightFt: 5, weightLb: 150 }).heightOk, true);
eq('10 lb invalid', B.validate({ unit: 'imperial', heightFt: 5, heightIn: 5, weightLb: 10 }).weightOk, false);
// 9. Words
eq('sw cat', B.W.sw.cat.over, 'Uzito uliozidi (overweight)');
eq('en lines first', B.lines(B.compute({ unit: 'metric', heightCm: 170, weightKg: 70 }), 'en')[0][1], 'Healthy weight');
eq('share text', B.shareText(B.compute({ unit: 'metric', heightCm: 170, weightKg: 70 }), 'en'), 'My BMI result: BMI 24.2 — Healthy weight. Healthy weight for your height: 53.5 kg – 72.0 kg.');
eq('every sw key present', Object.keys(B.W.en).filter(k => !(k in B.W.sw)).join(','), '');
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
