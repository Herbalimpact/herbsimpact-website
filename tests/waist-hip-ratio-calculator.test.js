// node tests/waist-hip-ratio-calculator.test.js
const H=require('../assets/calc/waist-hip-ratio-calculator.js');
let p=0,f=0;const is=(n,a,b)=>{if(a===b)p++;else{f++;console.log('FAIL',n,a,b)}};
let r;

const w=(sex,wa,hi,unit='cm')=>H.compute({sex,waist:wa,hip:hi,unit});
r=w('man',90,100);is('m 0.90',r.ratio,0.9);is('m 0.90 high',r.whrHigh,true);
r=w('man',89,100);is('m 0.89',r.whrHigh,false);
r=w('woman',85,100);is('w 0.85',r.whrHigh,true);r=w('woman',84,100);is('w 0.84',r.whrHigh,false);
r=w('woman',84.6,100);is('w round .846->.85',r.ratio,0.85);is('w rounded high',r.whrHigh,true);
is('waist m 94 none',w('man',94,110).waistRisk,'none');is('waist m 94.5 up',w('man',94.5,110).waistRisk,'up');is('waist m 102 up',w('man',102,110).waistRisk,'up');is('waist m 103 high',w('man',103,110).waistRisk,'high');
is('waist w 80 none',w('woman',80,100).waistRisk,'none');is('waist w 81 up',w('woman',81,100).waistRisk,'up');is('waist w 89 high',w('woman',89,110).waistRisk,'high');
r=w('woman',34,42,'in');is('inch ratio',r.ratio,0.81);is('inch waist cm',Math.round(r.waist*100)/100,86.36);is('inch waistRisk',r.waistRisk,'up');
is('val sex',H.validate({sex:'',waist:80,hip:100,unit:'cm'}).error,'sex');
is('val waist',H.validate({sex:'man',waist:30,hip:100,unit:'cm'}).error,'waist');
is('val hip',H.validate({sex:'man',waist:80,hip:NaN,unit:'cm'}).error,'hip');
is('val in',H.validate({sex:'man',waist:15,hip:40,unit:'in'}).error,'waist');
is('val ok',H.validate({sex:'woman',waist:250,hip:250,unit:'cm'}).ok,true);
is('big sw',H.big(w('woman',88,100),'sw'),'0.88 · Imeongezeka sana');
is('waist-only msg',H.lines(w('woman',34,42,'in'),'en')[6][0].startsWith('Your ratio is below the WHO cut-off, but'),true);
is('low msg',H.lines(w('woman',75,100),'en')[6][0].startsWith('Your ratio is below the WHO cut-off. Fat'),true);
is('high msg',H.lines(w('man',95,100),'sw')[6][0].startsWith('Uwiano wako umefikia'),true);
console.log(p,'pass',f,'fail');process.exit(f?1:0);
