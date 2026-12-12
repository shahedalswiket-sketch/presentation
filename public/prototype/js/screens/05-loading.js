V.loading=()=>({html:header({title:t().loadT,sub:st.form.fn+' • '+fmtDate(st.form.date)})+`<div class="body">
   <svg class="spin" viewBox="0 0 190 190"><circle cx="95" cy="95" r="88" fill="var(--soft)"/><circle cx="95" cy="95" r="60" fill="none" stroke="var(--acct)" stroke-opacity=".25" stroke-width="1.5" stroke-dasharray="3 5"/><circle cx="95" cy="95" r="30" fill="var(--pri)"/>
   <g class="orb"><g transform="translate(83 -5) rotate(90 12 12)" style="fill:var(--acct)"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></g></g>
   <g transform="translate(83 83)" style="fill:var(--onpri)">${STAR}</g></svg>
   <div class="steps" id="steps">${t().ls.map((s,k)=>`<div>${ic('check')}<span>${esc(s)}</span></div>`).join('')}</div></div>`,
   bind:()=>{const ds=[...document.querySelectorAll('#steps div')];ds.forEach((d,k)=>setTimeout(()=>d.classList.add('on'),250+k*650));timer=setTimeout(()=>go('result',true),2400)}});
