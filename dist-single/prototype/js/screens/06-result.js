const delayMin=p=>p<40?0:Math.max(10,Math.round((10+(p-40)*1.4)/5)*5);
const resFoot=d=>{const T=t();return d?`<button class="btn" data-a="go" data-to="recs">${T.seeAlt}</button><button class="btn out" data-a="again">${T.another}</button>`:`<button class="btn" data-a="again">${T.another}</button><button class="btn sec" data-a="go" data-to="recs">${T.seeOpts}</button>`};
/* top 3 factors for each result level: [key, raises?, strength 0–1] */
const FX=[[['time',0,.86],['wx',0,.62],['airline',0,.44]],
          [['route',1,.78],['wx',1,.56],['time',0,.38]],
          [['prev',1,.9],['wx',1,.68],['time',1,.47]]];
const fxW=(u,w,v)=>Math.round(100*Math.min(1,w*(u?.55+.45*v/100:1-.45*v/100)));
const fxRows=(l,v)=>{const T=t();return FX[l].map(([k,u,w],i)=>{const f=T.fx[k];return `<div class="fx-r"><span class="fx-i">${ic({prev:'plane',time:'clock',wx:'cloud',route:'route',airline:'hist'}[k])}</span><div class="fx-b"><div class="fx-h"><b>${i+1}. ${esc(f[0])}</b><span class="fx-t ${u?'up':'dn'}">${ic(u?'up':'dn')}${u?T.fxUp:T.fxDn}</span></div><div class="small muted">${esc(f[u?1:2])}</div><div class="fx-bar"><i class="${u?'up':'dn'}" data-u="${u}" data-w="${w}" style="width:${fxW(u,w,v)}%"></i></div></div></div>`}).join('')};
V.result=()=>{const r=st.res,T=t(),a=st.form.air;
  const pct=r.p,R=risk(pct),labs=[T.ontime,T.mid,T.delayed],tips=[T.oTip,T.mTip,T.dTip];
  const len=Math.PI*90,arc=`<svg class="gauge" viewBox="0 0 220 124"><path d="M20 112 A90 90 0 0 1 200 112" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="16" stroke-linecap="round"/><path id="resArc" d="M20 112 A90 90 0 0 1 200 112" fill="none" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" stroke-dasharray="${(len*pct/100).toFixed(1)} ${len.toFixed(1)}"/></svg>`;
  return{html:header({title:T.resT,sub:st.form.fn+' • '+fmtDate(st.form.date)})+`<div class="body"><div class="stack">
   <div class="card row">${badge(a)}<div style="flex:1"><b>${esc(AIR[a][st.lang])}</b><div class="small muted"><span dir="ltr">${esc(st.form.fn)}</span> • ${esc(route(r.route))}</div></div></div>
   <div class="res" id="resBox" style="background:linear-gradient(155deg,${R.c1},${R.c2} 92%);color:#fff;--rc:${R.c1}"><svg class="star" viewBox="0 0 24 24">${STAR}</svg>
     <span class="st" id="resLab">${ic(R.lvl?'alert':'check')}${labs[R.lvl]}</span>
     ${arc}<div class="big" id="resPct">${pct}%</div><div class="cap">${T.prob}</div>
     <div class="scale" id="resScale" role="slider" tabindex="0" aria-label="${esc(T.prob)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i id="resDot" style="left:${pct}%"></i></div><div class="scale-l"><span>${T.low}</span><span>${T.high}</span></div>
     <div class="dur rv" id="resDur"${r.delayed?'':' style="display:none"'}>${ic('clock')}<div><span>${T.expDur}</span><b id="resMin">~${r.m} ${T.min}</b></div></div>
   </div>
   <div class="card fx rv"><div class="fx-ttl">${ic('info')}<b>${T.fxT}</b></div><div id="resFx">${fxRows(R.lvl,pct)}</div><div class="note fx-n">${ic('info')}<span>${esc(T.fxNote)}</span></div></div>
   <p class="muted small rv" id="resTip" style="margin:0;line-height:1.7;text-align:center">${esc(tips[R.lvl])}</p></div></div>
   <div class="foot" id="resFoot">${resFoot(r.delayed)}</div>`,
   bind:()=>{
     const box=$('resBox'),arcEl=$('resArc'),num=$('resPct'),dot=$('resDot'),labEl=$('resLab'),sc=$('resScale'),durEl=$('resDur'),minEl=$('resMin'),tipEl=$('resTip'),foot=$('resFoot');
     let lvl=R.lvl,del=r.delayed;
     const draw=v=>{const k=risk(v);
       box.style.background=`linear-gradient(155deg,${k.c1},${k.c2} 92%)`;box.style.setProperty('--rc',k.c1);
       arcEl.setAttribute('stroke-dasharray',`${(len*v/100).toFixed(1)} ${len.toFixed(1)}`);
       num.textContent=Math.round(v)+'%';dot.style.left=v+'%';sc.setAttribute('aria-valuenow',Math.round(v));
       if(k.lvl!==lvl){lvl=k.lvl;labEl.innerHTML=ic(lvl?'alert':'check')+labs[lvl];tipEl.textContent=tips[lvl];$('resFx').innerHTML=fxRows(lvl,v)}
       document.querySelectorAll('#resFx .fx-bar i').forEach(b=>b.style.width=fxW(+b.dataset.u,+b.dataset.w,v)+'%')};
     const set=v=>{v=Math.max(0,Math.min(100,Math.round(v)));
       r.p=v;r.delayed=v>=40;r.m=delayMin(v);draw(v);
       minEl.textContent=`~${r.m} ${T.min}`;durEl.style.display=r.delayed?'':'none';
       if(r.delayed!==del){del=r.delayed;foot.innerHTML=resFoot(del)}
       document.querySelectorAll('#pList button').forEach(b=>b.classList.toggle('on',b.dataset.k===curKey()));
       $('where').textContent=(JUMPS.find(j=>j.k===curKey())||{n:''}).n};
     const fromX=x=>{const b=sc.getBoundingClientRect();return (x-b.left)/b.width*100};
     sc.onpointerdown=e=>{sc.setPointerCapture(e.pointerId);sc.classList.add('drag');set(fromX(e.clientX))};
     sc.onpointermove=e=>{if(sc.hasPointerCapture(e.pointerId))set(fromX(e.clientX))};
     sc.onpointerup=sc.onpointercancel=()=>sc.classList.remove('drag');
     sc.onkeydown=e=>{const s={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(s){e.preventDefault();set(r.p+s*(e.shiftKey?10:1))}};
     if(r.shown||matchMedia('(prefers-reduced-motion: reduce)').matches){r.shown=true;return}
     r.shown=true;
     const rv=[...document.querySelectorAll('#scr .rv')];
     rv.forEach(el=>{el.style.transition='none';el.classList.add('hide');void el.offsetWidth;el.style.transition=''});
     lvl=-1;draw(0);
     const dur=1600,t0=performance.now();
     const step=now=>{if(!document.body.contains(box)||sc.classList.contains('drag'))return rv.forEach(el=>el.classList.remove('hide'));
       const x=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-x,3);draw(pct*e);
       if(x<1)requestAnimationFrame(step);else rv.forEach((el,i)=>setTimeout(()=>el.classList.remove('hide'),i*150))};
     requestAnimationFrame(step);
   }}};
