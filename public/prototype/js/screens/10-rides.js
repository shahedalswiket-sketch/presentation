V.rides=()=>{const T=t(),d=st.dest,list=fRides();
  const cards=()=>list.map(r=>{const R=T.rides[r.k];return`<div class="card tap" data-a="go" data-to="ride:${r.id}"><div class="cat"><span class="ico">${ic(rideIc(r.k))}</span><div style="flex:1"><b>${esc(R[0])}</b><span class="small muted">${esc(R[1])}</span></div>${ic('chev','flip')}</div>
   <div class="row" style="margin-top:12px;gap:16px"><div><div class="small muted">${T.estP}</div><b class="price">~${money(r.price)}</b></div><div><div class="small muted">${T.estT}</div><b>${r.eta} ${T.mins}</b></div></div></div>`}).join('');
  return{html:header({title:T.trT,sub:T.trS,extra:filterBtn('rides')})+`<div class="body"><div class="stack">
   <div><label class="lbl" style="margin-top:4px">${T.destL}</label>
   <button class="field" data-a="pickDest">${ic('pin')}<span style="flex:1;${d?'font-weight:600':'color:var(--mute)'}">${esc(d?d[st.lang]:T.destPh)}</span>${ic('down','chev')}</button></div>
   ${!d?`<div class="empty" style="padding-top:16px">${ic('route')}<h3 style="margin:0 0 6px">${T.destT}</h3><p class="muted small" style="margin:0 0 16px;line-height:1.7">${T.destS}</p><button class="btn sec" data-a="pickDest">${ic('pin')}${T.destBtn}</button></div>`
    :list.length?`<div class="small muted">${T.opts(list.length)} • ${T.toDest} ${esc(d[st.lang])}${d.custom?'':` (${d.km} ${T.km})`}</div>${cards()}<div class="note">${ic('info')}<span>${T.approx}</span></div>`
    :emptyBlock('rides')}
  </div></div>`}};
