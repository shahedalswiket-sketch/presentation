function openFilter(k){
  const T=t(),f=st.fl,d=Object.assign({},f);
  const segs=(key,labels,base=0)=>`<div class="seg ${labels.length>3?'g2':''}" data-key="${key}">${labels.map((l,i)=>`<button class="${d[key]===i+base?'on':''}" data-v="${i+base}">${l}</button>`).join('')}</div>`;
  let body='';
  if(k==='flights')body=`<label class="lbl">${T.time}</label>${segs('time',T.times)}
    <label class="lbl">${T.air}</label>${segs('air',[T.any,...AIR.map(a=>a[st.lang])],-1)}
    <label class="lbl">${T.stopsL}</label>${segs('stops',T.stopsO)}
    <div class="row lbl" style="margin-bottom:0"><span style="flex:1">${T.maxB}</span><span class="price" id="mx">${money(d.max)}</span></div><input type="range" min="200" max="2200" step="50" value="${d.max}" id="rg" data-key="max">
    <div class="row small muted"><span dir="ltr">${money(200)}</span><span class="sp"></span><span>${money(2200)}</span></div>
    <label class="lbl">${T.cls}</label>${segs('cls',[T.any,...T.classes],-1)}`;
  else if(k==='hotels')body=`<div class="row lbl" style="margin-bottom:0"><span style="flex:1">${T.maxN}</span><span class="price" id="mx">${money(d.hmax)}</span></div><input type="range" min="200" max="1000" step="20" value="${d.hmax}" id="rg" data-key="hmax">
    <div class="row small muted"><span>${money(200)}</span><span class="sp"></span><span>${money(1000)}</span></div>
    <label class="lbl">${T.minR}</label>${segs('rate',[T.any,'4.5+','4.7+'].map(String),0)}`;
  else body=`<label class="lbl">${T.ttype}</label>${segs('tt',T.ttypes)}`;
  openSheet(`<h3>${T.fT}</h3>${body}<div class="row" style="gap:10px;margin-top:22px"><button class="btn sec" data-f="reset" style="flex:1">${T.reset}</button><button class="btn" data-f="apply" style="flex:1.6">${T.apply}</button></div>`,s=>{
    s.querySelectorAll('.seg').forEach(g=>g.onclick=e=>{const b=e.target.closest('button');if(!b)return;d[g.dataset.key]=+b.dataset.v;g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))});
    const rg=s.querySelector('#rg');if(rg)rg.oninput=()=>{d[rg.dataset.key]=+rg.value;s.querySelector('#mx').textContent=money(rg.value)};
    s.querySelector('[data-f=reset]').onclick=()=>{Object.assign(st.fl,{time:0,max:2200,cls:-1,air:-1,stops:0,hmax:1000,rate:0,tt:0});closeSheet();render(0,true);toast(ar()?'تمت إعادة ضبط الفلاتر':'Filters reset')};
    s.querySelector('[data-f=apply]').onclick=()=>{if('rate'in d&&k==='hotels')d.rate=[0,4.5,4.7][d.rate]??d.rate;Object.assign(st.fl,d);closeSheet();render(0,true)};
    if(k==='hotels'){const rs=s.querySelector('[data-key=rate]');const cur=[0,4.5,4.7].indexOf(f.rate);rs.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i===Math.max(0,cur)));d.rate=Math.max(0,cur)}
  });
}

/* ---------- sheet / toast ---------- */
function openSheet(html,bind){sheet.innerHTML='<div class="grip"></div>'+html;sheet.classList.add('open');dim.classList.add('open');bind&&bind(sheet)}
function closeSheet(){sheet.classList.remove('open');dim.classList.remove('open')}
dim.onclick=closeSheet;
let tt;function toast(m){toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toastEl.classList.remove('show'),2300)}
function pickCity(k){const T=t();
  openSheet(`<h3>${k==='from'?T.dFrom:T.dTo}</h3>`+Object.keys(CITY).map(c=>`<button class="opt ${st.form[k]===c?'on':''}" data-c="${c}">${ic('pin')}<span style="flex:1">${city(c)}</span><span class="small muted" dir="ltr">${c}</span></button>`).join(''),
  s=>s.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{st.form[k]=b.dataset.c;delete st.err[k];closeSheet();render(0,true)}))}
function pickAir(){openSheet(`<h3>${t().air}</h3>`+AIR.map((a,i)=>`<button class="opt ${i===st.form.air?'on':''}" data-i="${i}">${badge(i)}<span>${esc(a[st.lang])}</span></button>`).join(''),s=>s.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;const old=st.form.air>=0?AIR[st.form.air].c:null;st.form.air=i;delete st.err.air;if(!st.form.fn||(old&&st.form.fn.startsWith(old)))st.form.fn=AIR[i].c+' '+(st.form.fn.replace(/^[A-Z0-9]{2}\s?/,'')||'');closeSheet();render(0,true)}))}

function pickDest(){const T=t();
  const opts=q=>{q=q.trim();const ql=q.toLowerCase();const m=DEST.filter(d=>!q||d.ar.includes(q)||d.en.toLowerCase().includes(ql));
    return m.map(d=>`<button class="opt ${st.dest&&st.dest.id===d.id?'on':''}" data-d="${d.id}">${ic('pin')}<span style="flex:1">${esc(d[st.lang])}<span class="small muted" style="display:block;font-weight:500">${d.km} ${T.km} ${T.fromAir}</span></span>${d.metro?`<span class="tag">${ic('train')}${T.metroTag}</span>`:''}</button>`).join('')
     +(q&&!m.some(d=>d.ar===q||d.en.toLowerCase()===ql)?`<button class="opt" data-d="custom">${ic('search')}<span>${esc(T.useQ(q))}</span></button>`:'')};
  openSheet(`<h3>${T.destL}</h3><div class="field" style="margin-top:12px">${ic('search')}<input id="dq" placeholder="${esc(T.destSearch)}" autocomplete="off" enterkeyhint="search"></div><div id="dlist">${opts('')}</div>`,s=>{
    const q=s.querySelector('#dq'),L=s.querySelector('#dlist');
    q.oninput=()=>{L.innerHTML=opts(q.value)};
    q.onkeydown=e=>{if(e.key==='Enter'){const b=L.querySelector('[data-d]');if(b)b.click()}};
    L.onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;const v=q.value.trim();
      st.dest=b.dataset.d==='custom'?{id:'custom',ar:v,en:v,km:30,metro:false,custom:true}:DEST.find(x=>x.id===b.dataset.d);
      closeSheet();render(0,true)};
  })}
