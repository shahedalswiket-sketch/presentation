V.recs=()=>{const T=t();const fl=fFlights(),ht=fHotels(),rd=fRides();
  const cats=[['flights','plane',fl.length,fl.length?Math.min(...fl.map(x=>x.price)):0,''],['hotels','bed',ht.length,ht.length?Math.min(...ht.map(x=>x.price)):0,' '+T.night],['rides','car',rd.length,rd.length?Math.min(...rd.map(x=>x.price)):0,'']];
  return{html:header({title:T.recT,sub:T.recS,extra:filterBtn('flights')})+`<div class="body"><div class="stack">
   <div class="tag" style="align-self:flex-start;padding:7px 12px">${ic('route')}${esc(tripLine())}</div>
   ${cats.map((c,k)=>`<div class="card tap" data-a="go" data-to="${c[0]}"><div class="cat"><span class="ico">${ic(c[1])}</span><div style="flex:1"><b>${T.cats[k][0]}</b><span class="small muted">${T.cats[k][1]}</span></div>${ic('chev','flip')}</div>
     <div class="row" style="margin-top:12px;gap:8px"><span class="tag">${T.opts(c[2])}</span>${c[2]?`<span class="small muted">${T.from} <span class="price">${money(c[3])}</span>${c[4]}</span>`:''}</div></div>`).join('')}
   <div class="note">${ic('info')}<span>${T.approx}</span></div></div></div>`}};
