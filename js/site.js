/* Comportamentos comuns: sombra no topo ao rolar e destaque do menu na seção visível */
{
const header=document.querySelector('header');
const onScroll=()=>header&&header.classList.toggle('scrolled',window.scrollY>8);
addEventListener('scroll',onScroll,{passive:true});onScroll();
const links=[...document.querySelectorAll('nav a[href^="#"]')];
const map=new Map(links.map(a=>[a.getAttribute('href').slice(1),a]));
const secs=[...map.keys()].map(id=>document.getElementById(id)).filter(Boolean);
if(secs.length&&'IntersectionObserver' in window){
  const spy=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting){links.forEach(a=>a.removeAttribute('aria-current'));map.get(e.target.id)?.setAttribute('aria-current','true')}}},{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(s=>spy.observe(s));
}
}
