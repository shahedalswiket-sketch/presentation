V.ride=id=>{const T=t(),r=rideCalc(RIDES.find(x=>x.id===id),st.dest),R=T.rides[r.k];
  return{html:header({title:T.tdT,sub:T.trS})+`<div class="body"><div class="stack">
   <div class="card"><div class="cat"><span class="ico">${ic(rideIc(r.k))}</span><div style="flex:1"><b style="font-size:19px">${esc(R[0])}</b><span class="small muted">${esc(R[1])}</span></div></div></div>
   <div class="card" style="padding:4px 14px"><div class="dl"><span>${T.estP}</span><span class="price">~${money(r.price)}</span></div><div class="dl"><span>${T.estT}</span><span>${r.eta} ${T.mins}</span></div>${st.dest?`<div class="dl"><span>${T.destRow}</span><span>${esc(st.dest[st.lang])}</span></div>`:''}
    <div class="dl"><span>${T.pick}</span><span>${esc(R[2])}</span></div><div class="dl"><span>${T.pay}</span><span>${esc(R[3])}</span></div></div>
   <div class="note">${ic('info')}<span>${r.url?T.approx:r.k==='metro'?T.metroNote:T.taxiNote}</span></div></div></div>
   ${r.url?`<div class="foot"><a class="btn" href="${r.url}" target="_blank" rel="noopener">${T.openApp} ${esc(R[0])}${ic('ext')}</a></div>`:''}`}};
