V.home=()=>({html:header({back:false,title:'AeroWise'})+
  `<div class="body"><div class="art" style="height:250px;border-radius:0 0 34px 34px;margin-top:-4px">${artHome()}</div>
   <h2 class="t" style="margin-top:6px">${esc(t().homeT)}</h2><p class="muted" style="margin:0 0 14px;line-height:1.7">${esc(t().homeS)}</p>
   ${t().hf.map((f,k)=>`<div class="feat">${ic(['clock','route','bed'][k])}<span>${esc(f)}</span></div>`).join('')}
   </div>
   <div class="foot"><button class="btn" data-a="go" data-to="form">${ic('plane')}${t().startP}</button></div>`});
