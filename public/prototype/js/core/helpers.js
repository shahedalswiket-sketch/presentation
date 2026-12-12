const $=id=>document.getElementById(id);
const app=$('app'),scr=$('scr'),sheet=$('sheet'),dim=$('dim'),toastEl=$('toast');
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
