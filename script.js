const menuBtn=document.querySelector('.menu-btn');
const nav=document.querySelector('.nav');

menuBtn.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded',open);
});

document.querySelectorAll('.nav a').forEach(link=>{
  link.addEventListener('click',()=>nav.classList.remove('open'));
});

const revealItems=document.querySelectorAll('.section,.role-card,.rank-card,.department,.history-card');
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:.08});

revealItems.forEach(el=>{
  el.style.opacity='0';
  el.style.transform='translateY(18px)';
  el.style.transition='opacity .7s ease, transform .7s ease';
  observer.observe(el);
});

const style=document.createElement('style');
style.textContent='.visible{opacity:1!important;transform:translateY(0)!important}';
document.head.appendChild(style);
