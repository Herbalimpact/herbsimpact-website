// node tests/water-intake-calculator.test.js — worked examples done by hand.
// EFSA adequate intakes of total water (L/day); ~80% from drinks; +0.5 L per hour of sweaty activity (NATA 2017 low end); glass = 250 ml.
const C = require('../assets/calc/water-intake-calculator.js');
let pass = 0, fail = 0;
function eq(name, got, want) {
  const ok = typeof want === 'number' ? Math.abs(got - want) < 1e-9 : got === want;
  if (ok) pass++; else { fail++; console.log('FAIL', name, 'got', got, 'want', want); }
}
const c = (who, minutes, hot) => C.compute({ who, minutes, hot: !!hot });
let r;
// 1. Adult woman, no exercise: 2.0 total -> 1.6 drinks (0.4 food) -> 6.4 glasses -> 6
r = c('woman', 0);
eq('woman total', r.total, 2.0); eq('woman drinks', r.drinks, 1.6); eq('woman food', r.food, 0.4); eq('woman extra', r.extra, 0); eq('woman drinkTotal', r.drinkTotal, 1.6); eq('woman glasses', r.glasses, 6);
eq('woman big EN', C.big(r, 'en'), '1.6 litres ≈ 6 glasses'); eq('woman big SW', C.big(r, 'sw'), 'lita 1.6 ≈ glasi 6');
// 2. Adult man, no exercise: 2.5 -> 2.0 drinks -> 8 glasses
r = c('man', 0); eq('man drinks', r.drinks, 2.0); eq('man food', r.food, 0.5); eq('man glasses', r.glasses, 8);
// 3. Adult man, 60 min sweaty work: +0.5 L -> 2.5 L -> 10 glasses
r = c('man', 60); eq('man 60 extra', r.extra, 0.5); eq('man 60 total drinks', r.drinkTotal, 2.5); eq('man 60 glasses', r.glasses, 10);
// 4. Pregnant: 2.3 x 0.8 = 1.84 -> 1.8; food 0.5; 1.8/0.25 = 7.2 -> 7
r = c('pregnant', 0); eq('preg total', r.total, 2.3); eq('preg drinks', r.drinks, 1.8); eq('preg food', r.food, 0.5); eq('preg glasses', r.glasses, 7);
// 5. Breastfeeding, 30 min: 2.7 x 0.8 = 2.16 -> 2.2; extra 0.25 -> 0.3; 2.5 L -> 10 glasses
r = c('breastfeeding', 30); eq('bf drinks', r.drinks, 2.2); eq('bf food', r.food, 0.5); eq('bf extra', r.extra, 0.3); eq('bf drinkTotal', r.drinkTotal, 2.5); eq('bf glasses', r.glasses, 10);
// 6. Children: 4-8 1.6 -> 1.28 -> 1.3 (5 glasses); girl 9-13 1.9 -> 1.52 -> 1.5 (6); boy 9-13 2.1 -> 1.68 -> 1.7 (6.8 -> 7); boy 14-17 2.5 -> 2.0; girl 14-17 2.0 -> 1.6
r = c('child4', 0); eq('child drinks', r.drinks, 1.3); eq('child food', r.food, 0.3); eq('child glasses', r.glasses, 5); eq('child flag', r.child, true);
r = c('girl9', 0); eq('girl9 drinks', r.drinks, 1.5); eq('girl9 glasses', r.glasses, 6);
r = c('boy9', 0); eq('boy9 drinks', r.drinks, 1.7); eq('boy9 glasses', r.glasses, 7); eq('boy9 food', r.food, 0.4);
r = c('boy14', 0); eq('boy14 drinks', r.drinks, 2.0); eq('boy14 child flag', r.child, true);
r = c('girl14', 0); eq('girl14 drinks', r.drinks, 1.6);
eq('man not child', c('man', 0).child, false);
// 7. Woman 45 min: 0.375 -> 0.4; 2.0 L -> 8 glasses
r = c('woman', 45); eq('woman 45 extra', r.extra, 0.4); eq('woman 45 drinkTotal', r.drinkTotal, 2.0); eq('woman 45 glasses', r.glasses, 8);
// Page example: Amina (woman) plays netball 1 hour: 1.6 + 0.5 = 2.1 L -> 8.4 -> 8 glasses
r = c('woman', 60); eq('Amina drinkTotal', r.drinkTotal, 2.1); eq('Amina glasses', r.glasses, 8);
// 8. Largest allowed: man 480 min -> +4.0 L -> 6.0 L -> 24 glasses
r = c('man', 480); eq('max extra', r.extra, 4.0); eq('max drinkTotal', r.drinkTotal, 6.0); eq('max glasses', r.glasses, 24);
// 9. Validation: 0 and 480 ok; -1, 481, NaN, unknown person not ok
eq('valid 0', C.validate({ who: 'man', minutes: 0 }).ok, true);
eq('valid 480', C.validate({ who: 'man', minutes: 480 }).ok, true);
eq('invalid -1', C.validate({ who: 'man', minutes: -1 }).ok, false);
eq('invalid 481', C.validate({ who: 'man', minutes: 481 }).ok, false);
eq('invalid NaN', C.validate({ who: 'man', minutes: NaN }).ok, false);
eq('invalid who', C.validate({ who: 'dog', minutes: 0 }).ok, false);
// 10. Notes: hot adds the heat note, activity adds the sport note, children get the child note
const has = (r, l, key) => C.lines(r, l).some(x => x[0] === C.W[l][key]);
eq('hot note', has(c('woman', 0, true), 'en', 'hot'), true); eq('no hot note', has(c('woman', 0), 'en', 'hot'), false);
eq('sport note', has(c('man', 30), 'sw', 'sport'), true); eq('no sport note', has(c('man', 0), 'sw', 'sport'), false);
eq('child note', has(c('child4', 0), 'en', 'child'), true);
eq('share SW', C.shareText(c('pregnant', 0), 'sw'), 'Kiasi changu cha maji kwa siku (Mama mjamzito): lita 1.8 ≈ glasi 7.');
eq('share EN', C.shareText(c('man', 60), 'en'), 'My daily water needs (Adult man (18+)): 2.5 litres ≈ 10 glasses.');
// 11. Every EFSA value present and drinks share never above total
Object.keys(C.AI).forEach(k => { const x = c(k, 0); eq('food+drinks ' + k, Math.round((x.food + x.drinks) * 10) / 10, x.total); });
console.log(pass + '/' + (pass + fail) + ' water tests passed');
process.exit(fail ? 1 : 0);
