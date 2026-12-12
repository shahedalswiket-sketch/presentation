function statusBar(){
  app.querySelector('#sb').innerHTML=`<span>9:41</span><svg width="70" height="13" viewBox="0 0 70 13" fill="currentColor"><rect x="0" y="8" width="3" height="5" rx="1"/><rect x="5" y="5.5" width="3" height="7.5" rx="1"/><rect x="10" y="3" width="3" height="10" rx="1"/><rect x="15" y="0.5" width="3" height="12.5" rx="1"/><path d="M30 4.2a8 8 0 0 1 10.5 0M32.2 6.6a4.8 4.8 0 0 1 6.1 0" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="35.25" cy="9.6" r="1.4"/><rect x="47" y="1" width="21" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".5"/><rect x="49" y="3" width="17" height="7" rx="1.6"/></svg>`;
}
function header(o={}){
  const back=o.back!==false&&st.stack.length?`<button class="ib" data-a="back" aria-label="back">${ic('back','flip')}</button>`:'';
  return `<div class="hdr">${back}<div class="tt">${o.title?`<b>${esc(o.title)}</b>`:''}${o.sub?`<span>${esc(o.sub)}</span>`:''}</div><div class="ctrl">${o.extra||''}<button class="lang" data-a="lang" aria-label="language">${ar()?'EN':'ع'}</button><button class="tg" data-a="theme" aria-label="theme">${ic(st.theme==='dark'?'sun':'moon')}</button></div></div>`;
}
const badge=a=>{const A=AIR[a];return A.logo?`<span class="bdg logo"><img src="${A.logo}" alt="${esc(A.en)}" onerror="const b=this.parentNode;b.classList.remove('logo');b.style.background='${A.col}';b.textContent='${A.c}'"></span>`:`<span class="bdg" style="background:${A.col}">${A.c}</span>`};
const route=r=>`${city(r[0])} ${t().arrow} ${city(r[1])}`;
const tripLine=()=>{const r=st.res?st.res.route:ROUTES[0];const parts=[route(r),t().classes[st.form.cls]];if(st.form.budget)parts.push((ar()?'حتى ':'≤ ')+money(st.form.budget));return parts.join(' • ')};

/* ---------- art ---------- */
function artOnb(i){
  const n='#111344',p='#52154E',l='#DAE0F2',w='#EFE9E7',dk=st.theme==='dark';
  const sky=dk?'#1A1D55':l,circle=dk?'#52154E':n;
  if(i===0)return `<svg viewBox="0 0 390 340" preserveAspectRatio="xMidYMid slice"><rect width="390" height="340" fill="${sky}"/><circle cx="195" cy="300" r="230" fill="${circle}"/><circle cx="195" cy="300" r="150" fill="${dk?'#111344':p}"/>
   <path d="M40 250 C120 170 230 120 350 90" stroke="${w}" stroke-width="2.5" stroke-dasharray="4 7" fill="none" opacity=".7"/>
   <g transform="translate(250 82) rotate(-18) scale(2.6)" fill="${w}"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" transform="rotate(45 12 12)"/></g>
   <g transform="translate(70 70) scale(1.6)" fill="${dk?l:n}">${STAR}</g><g transform="translate(320 200) scale(.9)" fill="${w}" opacity=".8">${STAR}</g>
   <rect x="120" y="220" width="150" height="54" rx="27" fill="${w}"/><text x="195" y="254" text-anchor="middle" font-family="IBM Plex Sans Arabic" font-weight="700" font-size="20" fill="${p}">78%</text></svg>`;
  if(i===1)return `<svg viewBox="0 0 390 340" preserveAspectRatio="xMidYMid slice"><rect width="390" height="340" fill="${sky}"/><circle cx="195" cy="175" r="135" fill="${circle}"/>
   <circle cx="195" cy="175" r="96" fill="none" stroke="${w}" stroke-opacity=".18" stroke-width="18"/>
   <path d="M195 79 A96 96 0 0 1 286 205" fill="none" stroke="${l}" stroke-width="18" stroke-linecap="round"/>
   <text x="195" y="178" text-anchor="middle" font-family="IBM Plex Sans Arabic" font-weight="700" font-size="44" fill="${w}">~55</text>
   <text x="195" y="208" text-anchor="middle" font-family="IBM Plex Sans Arabic" font-weight="500" font-size="16" fill="${w}" opacity=".8">${ar()?'دقيقة':'min'}</text>
   <g transform="translate(300 40) scale(1.4)" fill="${dk?l:p}">${STAR}</g><g transform="translate(52 250)" fill="${dk?w:n}">${STAR}</g></svg>`;
  const card=(x,y,ico,lab)=>`<g transform="translate(${x} ${y})"><rect width="230" height="62" rx="20" fill="${dk?'#111344':w}"/><g transform="translate(18 19)" fill="none" stroke="${dk?l:p}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${P[ico]}</g><rect x="58" y="20" width="${lab}" height="9" rx="4.5" fill="${dk?'#3A3E86':l}"/><rect x="58" y="36" width="${lab*.6}" height="7" rx="3.5" fill="${dk?'#2B2F72':'#E2DAD7'}"/></g>`;
  return `<svg viewBox="0 0 390 340" preserveAspectRatio="xMidYMid slice"><rect width="390" height="340" fill="${sky}"/><circle cx="330" cy="60" r="150" fill="${circle}"/><circle cx="40" cy="330" r="110" fill="${dk?'#52154E':p}" opacity="${dk?.6:1}"/>
   ${card(80,62,'plane',120)}${card(60,140,'bed',100)}${card(100,218,'car',110)}<g transform="translate(316 150) scale(1.3)" fill="${w}">${STAR}</g></svg>`;
}
function artHome(){
  const dk=st.theme==='dark',w='#EFE9E7';
  return `<svg viewBox="0 0 390 300" preserveAspectRatio="xMidYMid slice"><rect width="390" height="300" fill="${dk?'#1A1D55':'#DAE0F2'}"/><circle cx="195" cy="-20" r="250" fill="#111344"/><path d="M0 240 Q195 140 390 240 V300 H0Z" fill="${dk?'#111344':'#EFE9E7'}"/>
   <circle cx="195" cy="-20" r="170" fill="#52154E" opacity=".55"/>
   <path d="M30 190 C120 120 250 80 360 70" stroke="${w}" stroke-width="2.5" stroke-dasharray="4 7" fill="none" opacity=".55"/>
   <g transform="translate(150 50) scale(3.6)" fill="${w}"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></g>
   <g transform="translate(60 40) scale(1.2)" fill="#DAE0F2">${STAR}</g><g transform="translate(320 150) scale(.8)" fill="#DAE0F2" opacity=".8">${STAR}</g></svg>`;
}
const hotelArt=i=>`<svg viewBox="0 0 340 130" preserveAspectRatio="xMidYMid slice"><circle cx="${i?60:290}" cy="120" r="90" fill="#111344" opacity=".25"/><g fill="#111344" opacity=".85" transform="translate(${i?150:120} 30)"><rect x="0" y="20" width="70" height="80" rx="4"/><rect x="74" y="0" width="46" height="100" rx="4"/>${[0,1,2,3].map(r=>[0,1,2].map(c=>`<rect x="${10+c*19}" y="${32+r*16}" width="10" height="8" rx="1.5" fill="#EFE9E7" opacity=".85"/>`).join('')).join('')}${[0,1,2,3,4].map(r=>`<rect x="84" y="${12+r*16}" width="10" height="8" rx="1.5" fill="#EFE9E7" opacity=".85"/><rect x="100" y="${12+r*16}" width="10" height="8" rx="1.5" fill="#EFE9E7" opacity=".85"/>`).join('')}</g><g transform="translate(${i?40:30} 22)" fill="#EFE9E7">${STAR}</g></svg>`;

/* ---------- screens ---------- */
const V={};
const filterBtn=k=>`<button class="ib" data-a="filter" data-k="${k}" aria-label="filter">${ic('filter')}</button>`;
const emptyBlock=k=>`<div class="empty">${ic('none')}<h3 style="margin:0 0 6px">${t().emptyT}</h3><p class="muted small" style="margin:0 0 16px">${t().emptyS}</p><button class="btn sec" data-a="filter" data-k="${k}">${t().adjust}</button></div>`;
