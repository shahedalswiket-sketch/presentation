V.splash=()=>{const dk=st.theme==='dark';
  const tw=(x,y,w,d)=>`<svg class="tw" viewBox="0 0 24 24" style="left:${x}%;top:${y}%;width:${w}px;animation-delay:${d}s">${STAR}</svg>`;
  return{html:`<div class="splash"><div class="lg"><div class="halo"></div>
   <img class="icon" src="${dk?LOGO.iconD:LOGO.iconL}" alt="" width="424" height="224">
   <img class="word" src="${dk?LOGO.wordD:LOGO.wordL}" alt="AeroWise" width="424" height="74">
   ${tw(-6,6,14,1.3)}${tw(94,-8,18,1.7)}${tw(102,50,11,2.1)}${tw(6,62,10,2.5)}</div>
   <div class="tl">${ar()?'رحلتك، بدون مفاجآت':'Your trip, without surprises'}</div>
   <div class="bar"><i></i></div></div>`}};
