const hotelCards=()=>{const T=t(),list=fHotels();
  if(!list.length)return st.hq.trim()?`<div class="empty">${ic('search')}<h3 style="margin:0 0 6px">${T.hNoT}</h3><p class="muted small" style="margin:0 0 16px">${T.hNoS}</p><button class="btn sec" data-a="clearQ">${T.clearQ}</button></div>`:emptyBlock('hotels');
  return list.map(h=>`<div class="card tap" data-a="go" data-to="hotel:${h.id}"><div class="hotimg">${hotelArt(HOTELS.indexOf(h))}</div>
   <div class="row"><b style="flex:1">${esc(h[st.lang])}</b><span class="rate"><svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>${h.rate}</span></div>
   <div class="small muted" style="margin-top:3px">${h.km} ${T.km} (${h.min} ${T.mins}) ${T.fromAir}</div>
   <div class="row" style="margin-top:10px"><span class="tag">${ic('bus')}${T.fe[h.feat[0]]}</span><span class="sp"></span><span><span class="price">${money(h.price)}</span> <span class="small muted">${T.night}</span></span></div></div>`).join('')+`<div class="note">${ic('info')}<span>${T.approx}</span></div>`};
V.hotels=()=>{const T=t();
  return{html:header({title:T.htT,sub:T.htS})+`<div class="body">
   <div class="srch"><div class="field">${ic('search')}<input id="hq" placeholder="${esc(T.hSearch)}" value="${esc(st.hq)}" autocomplete="off" enterkeyhint="search"><button class="clr" data-a="clearQ" id="hqx" aria-label="clear" style="display:${st.hq?'grid':'none'}">${ic('x')}</button></div>${filterBtn('hotels')}</div>
   <div class="stack" id="hlist">${hotelCards()}</div></div>`,
   bind:()=>{const q=$('hq');q.oninput=()=>{st.hq=q.value;$('hlist').innerHTML=hotelCards();$('hqx').style.display=q.value?'grid':'none'}}}};
