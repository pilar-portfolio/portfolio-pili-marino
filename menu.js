(function(){
const hd=document.querySelector('header,.cab');if(!hd)return;
const L=[['Inicio','index.html#inicio'],['Proyectos','proyectos.html#/proyectos'],['Sobre mí','sobre-mi.html'],['Contactame','index.html#contacto']];
const aqui=location.pathname.split('/').pop()||'index.html';
const b=document.createElement('button');b.className='hbg';b.type='button';b.setAttribute('aria-label','Abrir navegación');b.setAttribute('aria-expanded','false');b.innerHTML='<i></i><i></i><i></i>';
hd.appendChild(b);
const o=document.createElement('div');o.className='mov';o.id='mov';o.setAttribute('aria-hidden','true');
o.innerHTML='<i class="f flor m1 gira" style="animation:gira 26s linear infinite"></i><i class="f sol m2" style="animation:gira 18s linear infinite reverse"></i><ul>'+L.map(([t,h],k)=>`<li><a ${k===3?'class="cta" ':''}href="${h}"${h.split('#')[0]===aqui&&k<3?' aria-current="page"':''}>${t}</a></li>`).join('')+'</ul>';
document.body.appendChild(o);
const as=[...o.querySelectorAll('a')],fm=[...o.querySelectorAll('.f')];
let abierto=false,tl;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function set(si){
  if(si===abierto)return;abierto=si;
  document.documentElement.classList.toggle('menu-on',si);
  b.setAttribute('aria-expanded',si);b.setAttribute('aria-label',si?'Cerrar navegación':'Abrir navegación');o.setAttribute('aria-hidden',!si);
  if(tl)tl.kill();
  if(!window.gsap||reduce){o.classList.toggle('on',si);o.style.clipPath=si?'none':'';return}
  if(si){
    o.classList.add('on');
    tl=gsap.timeline();
    tl.fromTo(o,{clipPath:'circle(0px at calc(100% - 44px) 40px)'},{clipPath:'circle(150vmax at calc(100% - 44px) 40px)',duration:.9,ease:'power3.inOut'})
      .fromTo(as,{yPercent:115,rotate:6},{yPercent:0,rotate:0,duration:.8,ease:'power4.out',stagger:.09},.35)
      .fromTo(fm,{scale:0,rotate:-90},{scale:1,rotate:0,duration:1,ease:'back.out(1.6)',stagger:.12},.4);
  }else{
    tl=gsap.timeline({onComplete:()=>{o.classList.remove('on');gsap.set([o,...as,...fm],{clearProps:'all'})}});
    tl.to(as,{yPercent:-115,duration:.35,ease:'power2.in',stagger:.04})
      .to(o,{clipPath:'circle(0px at calc(100% - 44px) 40px)',duration:.6,ease:'power3.inOut'},.15);
  }
}
b.onclick=()=>set(!abierto);
o.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
addEventListener('hashchange',()=>set(false));
matchMedia('(min-width:701px)').addEventListener('change',e=>{if(e.matches){abierto=true;set(false);o.classList.remove('on')}});
})();
