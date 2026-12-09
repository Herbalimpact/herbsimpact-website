// node tests/calorie-needs-calculator.test.js — worked examples done by hand.
// Mifflin-St Jeor: 10W + 6.25H - 5A + 5 (men) / -161 (women); x PAL 1.4/1.6/1.8/2.0; rounded to nearest 10 kcal; kJ = kcal x 4.184.
const C = require('../assets/calc/calorie-needs-calculator.js');
let pass = 0, fail = 0;
function eq(name, got, want) {
  const ok = typeof want === 'number' ? Math.abs(got - want) < 1e-9 : got === want;
  if (ok) pass++; else { fail++; console.log('FAIL', name, 'got', got, 'want', want); }
}
const c = (sex, age, weight, height, activity) => C.compute({ sex, age, weight, height, activity });
let r;
// 1. Man 30 y, 70 kg, 175 cm, moderately active: 700 + 1093.75 - 150 + 5 = 1648.75; x1.6 = 2638
r = c('male', 30, 70, 175, 'moderate');
eq('m1 bmr exact', r.bmrExact, 1648.75); eq('m1 bmr', r.bmr, 1650); eq('m1 need exact', r.needExact, 2638); eq('m1 need', r.need, 2640);
eq('m1 low', r.low, 2370); eq('m1 high', r.high, 2900); eq('m1 kJ', r.kj, 11040); // 2638 x 4.184 = 11037.4
eq('m1 big EN', C.big(r, 'en'), '2,640 kcal a day'); eq('m1 big SW', C.big(r, 'sw'), 'kcal 2,640 kwa siku');
// 2. Woman 40 y, 65 kg, 160 cm, mostly sitting: 650 + 1000 - 200 - 161 = 1289; x1.4 = 1804.6
r = c('female', 40, 65, 160, 'low');
eq('w1 bmr exact', r.bmrExact, 1289); eq('w1 bmr', r.bmr, 1290); eq('w1 need', r.need, 1800); eq('w1 low', r.low, 1620); eq('w1 high', r.high, 1990); eq('w1 kJ', r.kj, 7550);
// 3. Woman 25 y, 55 kg, 158 cm, active: 550 + 987.5 - 125 - 161 = 1251.5; x1.8 = 2252.7
r = c('female', 25, 55, 158, 'active'); eq('w2 bmr exact', r.bmrExact, 1251.5); eq('w2 bmr', r.bmr, 1250); eq('w2 need', r.need, 2250);
// 4. Man 60 y, 90 kg, 180 cm, very active (farm work): 900 + 1125 - 300 + 5 = 1730; x2.0 = 3460
r = c('male', 60, 90, 180, 'very'); eq('m2 bmr', r.bmr, 1730); eq('m2 need', r.need, 3460); eq('m2 low', r.low, 3110); eq('m2 high', r.high, 3810);
// 5. Edges of the allowed ranges
r = c('male', 18, 30, 120, 'low'); eq('edge low bmr', r.bmrExact, 965); eq('edge low need', r.need, 1350); // 965 x 1.4 = 1351
r = c('female', 80, 250, 230, 'low'); eq('edge high bmr exact', r.bmrExact, 3376.5); eq('edge high bmr', r.bmr, 3380); eq('edge high need', r.need, 4730); // 4727.1
// 6. Men and women with the same body differ by exactly 166 kcal at rest
eq('sex gap', c('male', 35, 70, 170, 'low').bmrExact - c('female', 35, 70, 170, 'low').bmrExact, 166);
// 7. Each year of age lowers resting energy by 5 kcal; each kg adds 10; each cm adds 6.25
eq('age step', c('male', 40, 70, 170, 'low').bmrExact - c('male', 41, 70, 170, 'low').bmrExact, 5);
eq('kg step', c('male', 40, 71, 170, 'low').bmrExact - c('male', 40, 70, 170, 'low').bmrExact, 10);
eq('cm step', c('male', 40, 70, 171, 'low').bmrExact - c('male', 40, 70, 170, 'low').bmrExact, 6.25);
// 8. Rounding a value ending in 5 goes up: 1285 -> 1290
r = c('female', 40.8, 65, 160, 'low'); eq('half up exact', r.bmrExact, 1285); eq('half up', r.bmr, 1290);
// 9. PAL values
eq('PAL low', C.PAL.low, 1.4); eq('PAL moderate', C.PAL.moderate, 1.6); eq('PAL active', C.PAL.active, 1.8); eq('PAL very', C.PAL.very, 2.0);
eq('unknown activity -> low', c('male', 30, 70, 175, 'xyz').pal, 1.4);
// 10. Validation
eq('valid', C.validate({ age: 18, weight: 30, height: 120 }).ok, true);
eq('valid max', C.validate({ age: 80, weight: 250, height: 230 }).ok, true);
eq('age 17', C.validate({ age: 17, weight: 60, height: 160 }).bad.join(), 'age');
eq('age 81', C.validate({ age: 81, weight: 60, height: 160 }).bad.join(), 'age');
eq('weight 29 + height 231', C.validate({ age: 30, weight: 29, height: 231 }).bad.join(), 'weight,height');
eq('all zero', C.validate({ age: 0, weight: 0, height: 0 }).bad.join(), 'age,weight,height');
eq('NaN', C.validate({ age: NaN, weight: 60, height: 160 }).ok, false);
eq('huge', C.validate({ age: 30, weight: 1e9, height: 160 }).ok, false);
// 11. Text
eq('share SW', C.shareText(c('female', 40, 65, 160, 'low'), 'sw'), 'Mahitaji yangu ya kalori kwa siku: kcal 1,800 kwa siku (Muda mwingi umekaa).');
eq('range line SW', C.lines(c('male', 30, 70, 175, 'moderate'), 'sw')[3][1], 'kcal 2,370–2,900');
eq('kJ line SW', C.lines(c('male', 30, 70, 175, 'moderate'), 'sw')[4][1], 'kJ 11,040');
eq('range line', C.lines(c('male', 30, 70, 175, 'moderate'), 'en')[3][1], '2,370–2,900 kcal');
console.log(pass + '/' + (pass + fail) + ' calorie tests passed');
process.exit(fail ? 1 : 0);
