const sample=()=>{st.form={air:0,from:'RUH',to:'JED',fn:'SV 1042',date:st.form.date||today(),budget:'850',cls:0};st.err={}};
const JUMPS=[
 {k:'splash',n:'Splash',f:()=>{st.stack=[];st.r='splash'}},
 {k:'onb0',n:'Onboarding 1 — Predict delay',f:()=>{st.stack=[];st.onb=0;st.r='onb'}},
 {k:'onb1',n:'Onboarding 2 — Delay time',f:()=>{st.stack=[];st.onb=1;st.r='onb'}},
 {k:'onb2',n:'Onboarding 3 — Alternatives',f:()=>{st.stack=[];st.onb=2;st.r='onb'}},
 {k:'home',n:'Home',f:()=>{st.stack=[];st.r='home'}},
 {k:'form',n:'Flight details form',f:()=>{st.stack=['home'];st.err={};st.r='form'}},
 {k:'formErr',n:'Flight form — Validation error',f:()=>{st.stack=['home'];st.form.fn='SV';st.err={fn:1};if(st.form.air<0)st.err.air=1;if(!st.form.from)st.err.from=1;if(!st.form.to)st.err.to=1;if(!st.form.date)st.err.date=1;st.r='form'}},
 {k:'loading',n:'Loading',f:()=>{sample();predict();st.stack=['home','form'];st.r='loading'}},
 {k:'resD',n:'Result — Delayed (red)',f:()=>{sample();predict();st.stack=['home','form'];st.r='result'}},
 {k:'resM',n:'Result — Maybe (orange)',f:()=>{sample();st.form.fn='F3 207';st.form.air=2;st.res={delayed:true,p:52,m:25,route:ROUTES[2]};st.stack=['home','form'];st.r='result'}},
 {k:'resO',n:'Result — On time (green)',f:()=>{sample();st.form.fn='XY 418';st.form.air=1;st.res={delayed:false,p:18,route:ROUTES[3]};st.stack=['home','form'];st.r='result'}},
 {k:'recs',n:'Suggested alternatives',f:()=>{if(!st.res){sample();predict()}st.stack=['home','form','result'];st.r='recs'}},
 {k:'filter',n:'Filter popup',f:()=>{if(!st.res){sample();predict()}st.stack=['home','form','result','recs'];st.r='flights';setTimeout(()=>openFilter('flights'),300)}},
 {k:'flights',n:'Other flights',f:()=>{if(!st.res){sample();predict()}st.stack=['home','form','result','recs'];st.r='flights'}},
 {k:'flight',n:'Flight details',f:()=>{if(!st.res){sample();predict()}st.stack=['home','form','result','recs','flights'];st.r='flight:f1'}},
 {k:'hotels',n:'Nearby hotels',f:()=>{st.stack=['home','form','result','recs'];st.r='hotels'}},
 {k:'hotel',n:'Hotel details',f:()=>{st.stack=['home','form','result','recs','hotels'];st.r='hotel:h1'}},
 {k:'rides',n:'Rides — Choose destination',f:()=>{st.dest=null;st.stack=['home','form','result','recs'];st.r='rides'}},
 {k:'ridesD',n:'Rides — Destination chosen',f:()=>{st.dest=DEST[1];st.stack=['home','form','result','recs'];st.r='rides'}},
 {k:'ride',n:'Ride details (Careem)',f:()=>{if(!st.dest)st.dest=DEST[1];st.stack=['home','form','result','recs','rides'];st.r='ride:r2'}},
 {k:'empty',n:'No results',f:()=>{if(!st.res){sample();predict()}st.fl.max=200;st.stack=['home','form','result','recs'];st.r='flights'}}
];
function curKey(){const r=st.r;if(r==='onb')return 'onb'+st.onb;if(r==='form')return Object.keys(st.err).length?'formErr':'form';if(r==='result')return !st.res||st.res.p>=65?'resD':st.res.p>=40?'resM':'resO';if(r==='rides')return st.dest?'ridesD':'rides';if(r==='flights'&&!fFlights().length)return 'empty';return r.split(':')[0]}
$('pList').innerHTML=JUMPS.map(j=>`<button data-k="${j.k}">${esc(j.n)}</button>`).join('');
$('pList').onclick=e=>{const b=e.target.closest('button');if(!b)return;const j=JUMPS.find(x=>x.k===b.dataset.k);closeSheet();j.f();render(1)};
$('pLang').onclick=e=>{const b=e.target.closest('button');if(b){st.lang=b.dataset.v;save();render(0,true)}};
$('pTheme').onclick=e=>{const b=e.target.closest('button');if(b){st.theme=b.dataset.v;save();render(0,true)}};
$('pFill').onclick=()=>{sample();if(st.r!=='form'){st.stack=['home'];st.r='form'}render(1);toast(ar()?'تمت تعبئة بيانات الرحلة':'Flight details filled')};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
render(0);
