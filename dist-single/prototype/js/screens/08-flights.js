V.flights=()=>{const T=t(),r=st.res?st.res.route:ROUTES[0],list=fFlights();
  return{html:header({title:T.flT,sub:route(r),extra:filterBtn('flights')})+`<div class="body"><div class="stack">
  ${list.length?list.map(f=>`<div class="card tap fl" data-a="go" data-to="flight:${f.id}"><div class="row">${badge(f.a)}<div style="flex:1"><b>${esc(AIR[f.a][st.lang])}</b><div class="small muted"><span dir="ltr">${f.no}</span> • ${T.classes[f.cls]}</div></div><span class="price">${money(f.price)}</span></div>
   <div class="times"><div><b>${f.dep}</b><small>${r[0]}</small></div>${midInfo(f,r)}<div style="text-align:right"><b>${f.arr}</b><small>${r[1]}</small></div></div></div>`).join('')+`<div class="note">${ic('info')}<span>${T.approx}</span></div>`:emptyBlock('flights')}</div></div>`}};
