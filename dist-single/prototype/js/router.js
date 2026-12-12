let timer=null;
function render(dir,keep){
  clearTimeout(timer);
  app.dataset.t=st.theme;app.dir=ar()?'rtl':'ltr';app.lang=st.lang;
  statusBar();
  const [name,arg]=st.r.split(':');
  const keepScroll=keep&&scr.querySelector('.body')?scr.querySelector('.body').scrollTop:0;
  const v=V[name](arg);
  scr.innerHTML=v.html+'<div class="hi"><i></i></div>';
  scr.style.setProperty('--dx',dir===0||keep?'0px':((dir>0)!==ar()?'18px':'-18px'));
  if(!keep){scr.style.animation='none';void scr.offsetWidth;scr.style.animation=''}
  if(keepScroll){const b=scr.querySelector('.body');if(b)b.scrollTop=keepScroll}
  v.bind&&v.bind();
  if(name==='splash')timer=setTimeout(()=>{st.r='onb';render(1)},3300);
  document.querySelectorAll('#pList button').forEach(b=>b.classList.toggle('on',b.dataset.k===curKey()));
  document.querySelectorAll('#pLang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.lang));
  document.querySelectorAll('#pTheme button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===st.theme));
  $('where').textContent=(JUMPS.find(j=>j.k===curKey())||{n:''}).n;
}
function go(r,replace){closeSheet();if(!replace)st.stack.push(st.r);st.r=r;render(1)}
function back(){closeSheet();if(!st.stack.length)return;let r=st.stack.pop();while(r==='loading'&&st.stack.length)r=st.stack.pop();st.r=r;render(-1)}
function run(a,el){
  switch(a){
    case 'back':return back();
    case 'lang':st.lang=ar()?'en':'ar';save();return render(0,true);
    case 'theme':st.theme=st.theme==='dark'?'light':'dark';save();return render(0,true);
    case 'skip':st.stack=[];st.r='home';return render(1);
    case 'onbNext':if(st.onb<2){st.onb++;return render(1)}st.stack=[];st.r='home';return render(1);
    case 'go':return go(el.dataset.to);
    case 'cls':st.form.cls=+el.dataset.i;return render(0,true);
    case 'pickAir':return pickAir();
    case 'pickCity':return pickCity(el.dataset.k);
    case 'swap':[st.form.from,st.form.to]=[st.form.to,st.form.from];return render(0,true);
    case 'pickDest':return pickDest();
    case 'clearQ':st.hq='';return render(0,true);
    case 'filter':return openFilter(el.dataset.k);
    case 'again':st.form.fn='';st.form.air=-1;st.form.from='';st.form.to='';st.err={};st.stack=['home'];st.r='form';return render(1);
    case 'predict':{const f=st.form,e={};if(f.air<0)e.air=1;if(!f.from)e.from=1;if(!f.to)e.to=1;else if(f.to===f.from)e.to=2;if(!validFn(f.fn))e.fn=1;if(!f.date)e.date=1;st.err=e;
      if(Object.keys(e).length){render(0,true);const b=scr.querySelector('.body');if(b)b.scrollTop=0;return}
      predict();return go('loading')}
  }
}
scr.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;if(el.tagName==='A')return;run(el.dataset.a,el)});
