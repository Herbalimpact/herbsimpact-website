// node tests/pregnancy-due-date-calculator.test.js
const D=require('../assets/calc/pregnancy-due-date-calculator.js');
let p=0,f=0;const is=(n,a,b)=>{if(a===b)p++;else{f++;console.log('FAIL',n,a,b)}};
const c=(date,today,cycle=28,mode='lmp')=>D.compute({mode,date,cycle,today});
const v=(date,today,cycle=28,mode='lmp')=>{const r=D.validate({mode,date,cycle,today});return r.ok?'ok':r.error};
let r;
// worked example on the page
r=c('2026-06-10','2026-12-15');is('asha due',r.due,'2027-03-17');is('asha weeks',r.weeks,26);is('asha days',r.days,6);is('asha tri',r.trimester,2);is('asha left',r.left,92);
is('asha 28w',r.third28,'2026-12-23');is('asha 37w',r.from37,'2027-02-24');is('asha 39w',r.full39,'2027-03-10');is('asha 42w',r.to42,'2027-03-31');is('weekday Wed',r.weekday,3);
is('cycle 32',c('2026-06-10','2026-12-15',32).due,'2027-03-21');is('cycle 32 ga',c('2026-06-10','2026-12-15',32).gaDays,184);is('cycle 24',c('2026-06-10','2026-12-15',24).due,'2027-03-13');
// independent check: Naegele's rule (+7 days, -3 months, +1 year) is the hand version of 280 days; the two agree to within 3 days
for(const x of ['2026-01-01','2026-04-15','2025-06-10','2026-03-31','2025-11-30']){const d=new Date(x+'T00:00:00Z');const n=new Date(Date.UTC(d.getUTCFullYear()+1,d.getUTCMonth()-3,d.getUTCDate()+7));
 const e=D.toDay(c(x,x).due);is('naegele '+x,Math.abs(n/864e5-e)<=3,true);is('280 '+x,e-D.toDay(x),280);}
is('1 Jan -> 8 Oct',c('2026-01-01','2026-01-01').due,'2026-10-08');
// leap years
is('leap inside',c('2027-06-10','2027-06-10').due,'2028-03-16');is('from 29 Feb',c('2028-02-29','2028-02-29').due,'2028-12-05');
// trimester and term edges
const g=n=>c('2026-01-01',D.toIso(D.toDay('2026-01-01')+n));
is('12w6d',g(90).trimester,1);is('13w0d',g(91).trimester,2);is('27w6d',g(195).trimester,2);is('28w0d',g(196).trimester,3);is('day0',g(0).gaDays,0);is('due day',g(280).left,0);is('41w past',g(287).left,-7);
is('late cycle never negative',c('2026-12-15','2026-12-15',35).gaDays,0);
// visits
is('visits',g(0).visits.map(x=>x.week).join(),'12,20,26,30,34,36,38,40');is('visit 12 date',g(0).visits[0].date,'2026-03-26');is('visit last = due',g(0).visits[7].date,g(0).due);is('passed',g(85).visits[0].passed,true);is('same day not passed',g(84).visits[0].passed,false);
// due-date mode agrees with period mode
r=c('2027-03-17','2026-12-15',NaN,'due');is('due mode ga',r.gaDays,188);is('due mode due',r.due,'2027-03-17');
// validation
is('ok',v('2026-06-10','2026-12-15'),'ok');is('empty',v('','2026-12-15'),'date');is('fake date',v('2026-02-30','2026-12-15'),'date');is('future',v('2026-12-16','2026-12-15'),'future');is('today ok',v('2026-12-15','2026-12-15'),'ok');
is('44w ok',v(D.toIso(D.toDay('2026-12-15')-308),'2026-12-15'),'ok');is('44w+1',v(D.toIso(D.toDay('2026-12-15')-309),'2026-12-15'),'old');
is('cycle 20',v('2026-06-10','2026-12-15',20),'cycle');is('cycle 21',v('2026-06-10','2026-12-15',21),'ok');is('cycle 35',v('2026-06-10','2026-12-15',35),'ok');is('cycle 36',v('2026-06-10','2026-12-15',36),'cycle');is('cycle NaN',v('2026-06-10','2026-12-15',NaN),'cycle');
is('due far',v('2027-09-22','2026-12-15',28,'due'),'dueFar');is('due 280',v('2027-09-21','2026-12-15',28,'due'),'ok');is('due 28 ago',v('2026-11-17','2026-12-15',28,'due'),'ok');is('due old',v('2026-11-16','2026-12-15',28,'due'),'dueOld');
// text
r=c('2026-06-10','2026-12-15');is('big en',D.big(r,'en'),'Wednesday, 17 March 2027');is('big sw',D.big(r,'sw'),'Jumatano, 17 Machi 2027');is('span en',D.span(188,'en'),'26 weeks and 6 days');is('span sw',D.span(188,'sw'),'wiki 26 na siku 6');is('span 8',D.span(8,'en'),'1 week and 1 day');is('span exact',D.span(84,'en'),'12 weeks');
const has=(n,l,k)=>D.lines(g(n),l).some(x=>x[0]===D.W[l][k]);
is('near 36w6d',has(258,'en','near'),false);is('near 37',has(259,'en','near'),true);is('late 41',has(287,'sw','late'),true);is('late not near',has(287,'sw','near'),false);is('late 40w6d',has(286,'en','late'),false);is('due today row',has(280,'en','due0'),true);
console.log(p,'pass',f,'fail');process.exit(f?1:0);
