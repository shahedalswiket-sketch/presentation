V.form=()=>{const f=st.form,e=st.err,T=t();const hasErr=Object.keys(e).length;
  return{html:header({title:T.formT,sub:T.formS})+`<div class="body">
   ${hasErr?`<div class="note" style="color:var(--err);margin-bottom:4px">${ic('alert')}<span>${esc(T.eTop)}</span></div>`:''}
   <label class="lbl">${T.air} <em>*</em></label>
   <button class="field ${e.air?'bad':''}" data-a="pickAir">${f.air>=0?badge(f.air):ic('plane')}<span style="flex:1;${f.air<0?'color:var(--mute)':''}">${esc(f.air>=0?AIR[f.air][st.lang]:T.airPh)}</span>${ic('down','chev')}</button>
   ${e.air?`<div class="msg bad">${ic('alert')}${T.eAir}</div>`:''}
   <div class="ft">
    <div><label class="lbl">${T.dFrom} <em>*</em></label>
     <button class="field ${e.from?'bad':''}" data-a="pickCity" data-k="from">${ic('plane')}<span style="flex:1;${f.from?'font-weight:600':'color:var(--mute)'}">${f.from?city(f.from):T.cityPh}</span></button></div>
    <button class="ib swap" data-a="swap" aria-label="swap">${ic('route')}</button>
    <div><label class="lbl">${T.dTo} <em>*</em></label>
     <button class="field ${e.to?'bad':''}" data-a="pickCity" data-k="to">${ic('pin')}<span style="flex:1;${f.to?'font-weight:600':'color:var(--mute)'}">${f.to?city(f.to):T.cityPh}</span></button></div>
   </div>
   ${e.from?`<div class="msg bad">${ic('alert')}${T.eFrom}</div>`:''}${e.to?`<div class="msg bad">${ic('alert')}${e.to===2?T.eSame:T.eTo}</div>`:''}
   <label class="lbl" for="fn">${T.fn} <em>*</em></label>
   <div class="field ${e.fn?'bad':''}">${ic('hash')}<input id="fn" dir="ltr" style="text-align:${ar()?'right':'left'}" autocomplete="off" autocapitalize="characters" placeholder="${esc(T.fnPh)}" value="${esc(f.fn)}"><span id="fnok" style="color:var(--good);display:${validFn(f.fn)?'flex':'none'}">${ic('check')}</span></div>
   <div class="msg ${e.fn?'bad':''}">${e.fn?ic('alert')+T.eFn:T.fnHint}</div>
   <label class="lbl" for="dt">${T.date} <em>*</em></label>
   <div class="field dfield ${e.date?'bad':''}">${ic('cal')}<input id="dt" type="date" required min="${today()}" value="${esc(f.date)}">${f.date?'':`<span class="dph">${ar()?'اختر التاريخ':'Choose a date'}</span>`}</div>
   ${e.date?`<div class="msg bad">${ic('alert')}${T.eDate}</div>`:''}
   <div class="row small muted" style="margin:20px 0 0;gap:8px"><span style="flex:1;border-top:1px solid var(--line)"></span>${T.opt}<span style="flex:1;border-top:1px solid var(--line)"></span></div>
   <label class="lbl" for="bd">${T.budget} <span class="opt-l">(${T.sar})</span></label>
   <div class="field">${ic('wallet')}<input id="bd" inputmode="numeric" dir="ltr" style="text-align:${ar()?'right':'left'}" placeholder="${T.budgetPh}" value="${esc(f.budget)}"></div>
   <label class="lbl">${T.cls}</label>
   <div class="seg">${T.classes.map((c,k)=>`<button class="${k===f.cls?'on':''}" data-a="cls" data-i="${k}">${c}</button>`).join('')}</div>
   </div><div class="foot"><button class="btn" data-a="predict">${ic('clock')}${T.predict}</button></div>`,
   bind:()=>{
     const fn=$('fn'),dt=$('dt'),bd=$('bd');
     fn.oninput=()=>{st.form.fn=fn.value.toUpperCase();const p=fn.selectionStart;fn.value=st.form.fn;fn.setSelectionRange(p,p);$('fnok').style.display=validFn(fn.value)?'flex':'none';if(st.err.fn&&validFn(fn.value)){delete st.err.fn}};
     dt.onclick=()=>{try{dt.showPicker()}catch(err){}};
     dt.onchange=()=>{st.form.date=dt.value;if(dt.value)delete st.err.date;render(0,true)};
     bd.oninput=()=>{bd.value=bd.value.replace(/[^\d]/g,'').slice(0,6);st.form.budget=bd.value};
     fn.onkeydown=ev=>{if(ev.key==='Enter')run('predict')};
   }}};
