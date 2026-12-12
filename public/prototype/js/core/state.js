let st={lang:'ar',theme:'light',r:'splash',stack:[],onb:0,
  form:{air:-1,from:'',to:'',fn:'',date:'',budget:'',cls:0},err:{},res:null,
  fl:{time:0,max:2200,cls:-1,air:-1,stops:0,hmax:1000,rate:0,tt:0},hq:'',dest:null};
try{const s=JSON.parse(localStorage.getItem('aw3')||'null');if(s){if(s.lang)st.lang=s.lang;if(s.theme)st.theme=s.theme}}catch(e){}
const save=()=>{try{localStorage.setItem('aw3',JSON.stringify({lang:st.lang,theme:st.theme}))}catch(e){}};
const t=()=>S[st.lang];
const ar=()=>st.lang==='ar';
const num=n=>Number(n).toLocaleString('en-US');
const money=n=>ar()?`${num(n)} ${t().sar}`:`${num(n)} SAR`;
const city=c=>CITY[c][st.lang];
function fmtDate(iso){const d=new Date(iso+'T12:00:00');if(isNaN(d))return iso;return new Intl.DateTimeFormat(ar()?'ar-SA-u-ca-gregory-nu-latn':'en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'}).format(d)}
const today=()=>{const d=new Date();return d.toISOString().slice(0,10)};
const validFn=v=>/^[A-Z0-9]{2}\s?\d{1,4}$/i.test((v||'').trim());
function hash(s){let h=7;for(const c of s.toUpperCase().replace(/\s/g,''))h=(h*31+c.charCodeAt(0))%9973;return h}
function predict(){
  const fn=st.form.fn.trim().toUpperCase().replace(/^([A-Z0-9]{2})\s?/,'$1 ');st.form.fn=fn;
  const h=hash(fn+st.form.date);
  const route=st.form.from&&st.form.to?[st.form.from,st.form.to]:fn==='SV 1042'?ROUTES[0]:ROUTES[h%ROUTES.length];
  const p=fn==='SV 1042'?78:8+h%88;
  st.res={delayed:p>=40,p,m:fn==='SV 1042'?55:p>=65?40+(h%8)*10:15+(h%4)*5,route};
}

/* ---------- filters ---------- */
const bucket=tm=>{const h=+tm.slice(0,2);return h<12?1:h<17?2:3};
const fFlights=()=>FLIGHTS.filter(f=>(st.fl.time===0||bucket(f.dep)===st.fl.time)&&f.price<=st.fl.max&&(st.fl.cls<0||f.cls===st.fl.cls)&&(st.fl.air<0||f.a===st.fl.air)&&(st.fl.stops===0||(st.fl.stops===1?f.stops===0:f.stops>0)));
const hMatch=h=>{const q=st.hq.trim().toLowerCase();return !q||h.ar.includes(q)||h.en.toLowerCase().includes(q)};
const fHotels=()=>HOTELS.filter(h=>h.price<=st.fl.hmax&&h.rate>=st.fl.rate&&hMatch(h));
const fRides=()=>RIDES.filter(r=>r.k!=='metro'||(st.dest&&st.dest.metro)).filter(r=>st.fl.tt===0||(st.fl.tt===1?r.k==='taxi':st.fl.tt===2?(r.k==='careem'||r.k==='uber'):r.k==='metro')).map(r=>rideCalc(r,st.dest));
function risk(p){
  if(p<40){const k=p/40;return{lvl:0,c1:`hsl(${152-k*22} 52% ${35-k*4}%)`,c2:`hsl(${162-k*22} 58% ${19-k*2}%)`}}
  if(p<65){const k=(p-40)/25;return{lvl:1,c1:`hsl(${38-k*12} 88% ${43-k*4}%)`,c2:`hsl(${24-k*8} 78% ${28-k*3}%)`}}
  const k=(p-65)/35;return{lvl:2,c1:`hsl(${6-k*8} 72% ${46-k*10}%)`,c2:`hsl(${350-k*6} 68% ${25-k*6}%)`}}
const viaOf=r=>['JED','DMM','RUH','MED'].find(c=>!r.includes(c));
const fmtDur=m=>t().hm(Math.floor(m/60),m%60);
const stopTxt=(f,r)=>f.stops?t().via(city(viaOf(r))):t().direct;
const midInfo=(f,r)=>`<div class="mid"><span dir="${ar()?'rtl':'ltr'}">${fmtDur(f.dur)}</span><div class="ln"></div><span dir="${ar()?'rtl':'ltr'}">${esc(stopTxt(f,r))}</span></div>`;
