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

/* Visualizador de fotos: qualquer elemento com data-gal abre a galeria naquela foto */
{
const dlg=document.getElementById('lightbox');
const items=window.AAMAR_GALLERY||[];
if(dlg&&items.length){
  const img=document.getElementById('lbImg'),cap=document.getElementById('lbCap'),count=document.getElementById('lbCount'),thumbs=document.getElementById('lbThumbs');
  let i=0,opener=null;
  thumbs.innerHTML=items.map((g,k)=>`<button type="button" data-k="${k}" aria-label="Ver foto ${k+1}: ${g.cap}"><img src="${g.src}" alt="" loading="lazy"></button>`).join('');
  const show=k=>{i=(k+items.length)%items.length;const g=items[i];
    img.src=g.src;img.alt=g.cap;cap.textContent=g.cap;count.textContent=`${i+1} de ${items.length}`;
    img.style.animation='none';void img.offsetWidth;img.style.animation='';
    thumbs.querySelectorAll('button').forEach((b,k)=>{const on=k===i;b.setAttribute('aria-current',on);if(on)b.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})});
    [i-1,i+1].forEach(n=>{const p=new Image();p.src=items[(n+items.length)%items.length].src});};
  const open=(k,el)=>{opener=el;show(k);try{dlg.showModal()}catch(e){dlg.setAttribute('open','')}document.body.classList.add('lb-open');document.getElementById('lbClose').focus()};
  const close=()=>{dlg.close();};
  dlg.addEventListener('close',()=>{document.body.classList.remove('lb-open');opener&&opener.focus()});
  document.addEventListener('click',e=>{const t=e.target.closest('[data-gal]');if(t){e.preventDefault();open(+t.dataset.gal||0,t)}});
  document.getElementById('lbPrev').addEventListener('click',()=>show(i-1));
  document.getElementById('lbNext').addEventListener('click',()=>show(i+1));
  document.getElementById('lbClose').addEventListener('click',close);
  thumbs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.k)});
  dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){show(i+1);e.preventDefault()}if(e.key==='ArrowLeft'){show(i-1);e.preventDefault()}});
  dlg.addEventListener('click',e=>{if(e.target===dlg)close()});
  let x0=null;dlg.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
  dlg.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)show(dx<0?i+1:i-1);x0=null});
}
}
