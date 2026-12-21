// Mobile menu
const btn=document.getElementById('menu-btn'),menu=document.getElementById('mobile-menu');
if(btn&&menu){btn.addEventListener('click',()=>menu.classList.add('open'));
menu.querySelector('.close').addEventListener('click',()=>menu.classList.remove('open'));}

// Hero slideshow: rotate image + highlight matching nav word
document.querySelectorAll('.hero').forEach(hero=>{
  const slides=[...hero.querySelectorAll('.slide')];
  const links=[...hero.querySelectorAll('.index-nav a')];
  if(slides.length<2)return;
  let i=slides.findIndex(s=>s.classList.contains('active')); if(i<0)i=0;
  const show=n=>{slides.forEach((s,k)=>s.classList.toggle('active',k===n));
                 links.forEach((a,k)=>a.classList.toggle('active',k===n));};
  show(i);
  let timer=setInterval(()=>{i=(i+1)%slides.length;show(i);},4500);
  links.forEach((a,k)=>a.addEventListener('mouseenter',()=>{clearInterval(timer);i=k;show(k);}));
});
