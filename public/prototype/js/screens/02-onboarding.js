V.onb=()=>{const i=st.onb,o=t().onb[i],d=ar()?'rtl':'ltr';return{html:header({back:false})+
  `<div class="body"><div class="onbart">${artOnb(i)}</div>
   <div style="text-align:center;padding:22px 6px 0"><h2 class="t">${esc(o[0])}</h2><p class="muted" style="margin:0;line-height:1.7">${esc(o[1])}</p></div></div>
   <div class="foot"><div class="onbrow">
    <button class="skipb" data-a="skip" dir="${d}"${i<2?'':' style="visibility:hidden" tabindex="-1"'}>${t().skip}</button>
    <div class="dots" dir="${d}">${[0,1,2].map(k=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>
    <button class="btn pill" data-a="onbNext" dir="${d}">${i<2?t().next:t().start}${i<2?ic('chev','flip'):''}</button>
   </div></div>`}};
