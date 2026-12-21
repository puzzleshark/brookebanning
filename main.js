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

// Title card: overlay + title fade out (and drift up) as soon as you scroll,
// matching the original Squarespace title-card behaviour.
const card=document.querySelector('.title-card');
if(card){
  const overlay=card.querySelector('.title-card-overlay');
  const base=card.classList.contains('info-card')?0.9:0.6;
  const update=()=>{
    const p=Math.min(1,window.scrollY/80);
    overlay.style.opacity=base;
    card.style.opacity=1-p;
    card.style.transform=`translateY(${-60*p}px)`;
    card.style.visibility=p>=1?'hidden':'visible';
  };
  addEventListener('scroll',update,{passive:true});
  update();
}

// Header hides on scroll down, returns on scroll up / at top (original behaviour)
const hdr=document.querySelector('header');
if(hdr){
  let lastY=window.scrollY;
  addEventListener('scroll',()=>{
    const y=window.scrollY;
    hdr.classList.toggle('hidden', y>160 && y>lastY);
    lastY=y;
  },{passive:true});
}

// Video facades: click thumbnail -> load embed with autoplay
document.querySelectorAll('.video-facade').forEach(f=>{
  f.addEventListener('click',()=>{
    const ifr=document.createElement('iframe');
    ifr.src=f.dataset.embed+(f.dataset.embed.includes('?')?'&':'?')+'autoplay=1';
    ifr.allow='autoplay; fullscreen'; ifr.allowFullscreen=true;
    ifr.title=f.dataset.title||'Video';
    f.replaceWith(ifr);
  });
});
