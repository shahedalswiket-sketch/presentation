V.hotel=id=>{const T=t(),h=HOTELS.find(x=>x.id===id),i=HOTELS.indexOf(h);
  const url='https://www.booking.com/searchresults.html?ss='+encodeURIComponent(h.en);
  return{html:header({title:T.hdT})+`<div class="body"><div class="stack">
   <div class="hotimg" style="height:180px;margin:0;border-radius:20px">${hotelArt(i)}</div>
   <div><div class="row"><h2 class="t" style="font-size:21px;margin:0;flex:1">${esc(h[st.lang])}</h2><span class="rate"><svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>${h.rate}</span></div>
    <div class="small muted" style="margin-top:4px">${ic('pin')} ${T.htS}</div></div>
   <div class="card" style="padding:4px 14px"><div class="dl"><span>${T.dist}</span><span>${h.km} ${T.km} (${h.min} ${T.mins})</span></div><div class="dl"><span>${T.checkin}</span><span dir="ltr">${h.checkin}</span></div><div class="dl"><span>${T.perNight}</span><span class="price">${money(h.price)}</span></div></div>
   <div class="card" style="padding:4px 14px">${h.feat.map(k=>`<div class="feat">${ic(k)}<span>${T.fe[k]}</span></div>`).join('')}</div>
   <div class="note">${ic('info')}<span>${T.hotelNote}</span></div></div></div>
   <div class="foot"><a class="btn" href="${url}" target="_blank" rel="noopener">${T.bookNow}${ic('ext')}</a></div>`}};
