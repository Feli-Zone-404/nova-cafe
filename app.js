const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function load(){try{const x=localStorage.getItem('nova2');if(x)return JSON.parse(x)}catch(e){}return structuredClone(window.MENU)}
document.addEventListener('pointermove',e=>{const c=e.target.closest('.card');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')});
addEventListener('scroll',()=>{let id='';document.querySelectorAll('section').forEach(s=>{if(s.getBoundingClientRect().top<180)id=s.id});document.querySelectorAll('.tabs a').forEach(a=>a.classList.toggle('on',a.hash==='#'+id))},{passive:true});
