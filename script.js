const burger=document.querySelector('.burger'),menu=document.getElementById('menu'),up=document.getElementById('up');
function setMenu(open){menu.classList.toggle('open',open);burger.setAttribute('aria-expanded',open)}
burger.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
menu.addEventListener('click',e=>{if(e.target.tagName==='A')setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){setMenu(false);burger.focus()}});
addEventListener('scroll',()=>{up.hidden=scrollY<600},{passive:true});
