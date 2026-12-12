V.flight=id=>{const T=t(),f=FLIGHTS.find(x=>x.id===id),r=st.res?st.res.route:ROUTES[0],A=AIR[f.a];
  return{html:header({title:T.fdT,sub:A[st.lang]})+`<div class="body"><div class="stack">
   <div class="card fl"><div class="row">${badge(f.a)}<div style="flex:1"><b>${esc(A[st.lang])}</b><div class="small muted">${route(r)} • ${fmtDate(st.form.date||today())}</div></div><span class="price" style="font-size:20px">${money(f.price)}</span></div>
    <div class="times"><div><b>${f.dep}</b><small>${r[0]}</small></div>${midInfo(f,r)}<div style="text-align:right"><b>${f.arr}</b><small>${r[1]}</small></div></div></div>
   <div class="card" style="padding:4px 14px">
    <div class="dl"><span>${T.flno}</span><span dir="ltr">${f.no}</span></div><div class="dl"><span>${T.duration}</span><span>${fmtDur(f.dur)}</span></div><div class="dl"><span>${T.stop}</span><span>${esc(stopTxt(f,r))}</span></div>
    <div class="dl"><span>${T.ticket}</span><span>${T.classes[f.cls]}</span></div><div class="dl"><span>${T.bag}</span><span>${f.bag} ${T.kg}</span></div></div>
   <div class="note">${ic('info')}<span>${T.noBook}</span></div></div></div>
   <div class="foot"><a class="btn" href="${A.url}" target="_blank" rel="noopener">${T.bookOn} ${esc(A[st.lang])}${ic('ext')}</a></div>`}};
