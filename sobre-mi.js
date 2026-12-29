(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const split=t=>t.split(' ').map(w=>`<span class="w">${[...w].map(x=>`<i>${x}</i>`).join('')}</span>`).join(' ');
$('#smt').innerHTML=split('Hola,')+'<span class="mbr"></span> <span class="sub-r" style="white-space:nowrap">'+split('soy Pilar').replace('</span> <span','</span>&nbsp;<span')+'</span>';
const FOTOS={grafico:'assets/foto-grafico.webp',multimedial:'assets/foto-multimedial.webp',antonio:'assets/proy-antonio-gonzalez.webp',jaen:'assets/foto-jaen.webp',cfb:'assets/proy-casa-fernandez-blanco.webp',pinta:'assets/proy-pinta.webp'};
const pasos=$$('.sm-paso'),fa=$('#fa'),fb=$('#fb'),forma=$('#smf');
let actual=-1,frente='a',fotoAct='grafico';
const DEG={flor:'radial-gradient(circle at 12% 12%,var(--naranja) 12%,transparent 55%),radial-gradient(circle at 90% 95%,#6a45ad 10%,transparent 55%),linear-gradient(var(--rosa),var(--rosa))'};
function poner(i){
  if(i===actual)return;actual=i;
  pasos.forEach((p,k)=>p.classList.toggle('on',k===i));
  const p=pasos[i],f=p.dataset.foto,sh=p.dataset.forma;
  forma.className='f '+sh+' sm-forma';
  if(!reduce&&window.gsap){gsap.fromTo(forma,{scale:.6,opacity:0},{scale:1,opacity:1,duration:.9,ease:'back.out(1.5)'})}
  if(f!==fotoAct){
    const entra=frente==='a'?fb:fa,sale=frente==='a'?fa:fb;
    entra.src=FOTOS[f];
    if(reduce||!window.gsap){entra.style.clipPath='none';entra.style.zIndex=2;sale.style.zIndex=1}
    else{entra.style.zIndex=2;sale.style.zIndex=1;
      gsap.fromTo(entra,{clipPath:'inset(100% 0 0 0)',scale:1.12},{clipPath:'inset(0% 0 0 0)',scale:1,duration:1,ease:'power3.inOut'})}
    frente=frente==='a'?'b':'a';fotoAct=f;
  }
}
function medir(){
  const mid=innerHeight*.5;let best=0,d=1e9;
  pasos.forEach((p,k)=>{const r=p.getBoundingClientRect(),c=r.top+r.height/2,dd=Math.abs(c-mid);if(dd<d){d=dd;best=k}});
  poner(best);
}
let raf=0;addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;medir()})},{passive:true});addEventListener('resize',medir);
fa.style.zIndex=2;fb.style.zIndex=1;fb.style.clipPath='inset(100% 0 0 0)';
medir();
if(!reduce&&window.gsap){
  gsap.from('#smt i',{yPercent:110,rotate:5,duration:1.1,ease:'power4.out',stagger:.04,delay:.1});
  gsap.from('.sm-txt > :not(h1)',{y:24,opacity:0,duration:.9,ease:'power3.out',stagger:.12,delay:.5});
  $$('.sm-stick img').forEach((im,i)=>{
    gsap.from(im,{scale:1.7,rotation:'+=18',opacity:0,duration:.7,ease:'power4.out',delay:.4+i*.14,onComplete(){
      if(im.dataset.i==='giro')gsap.to(im,{rotation:'+=360',duration:26,ease:'none',repeat:-1});
      else gsap.to(im,{x:(i%2?1:-1)*(8+i*2),y:(i%2?-1:1)*(10+i*2),rotation:(i%2?1:-1)*(4+i),duration:2.4+i*.45,ease:'sine.inOut',repeat:-1,yoyo:true});
    }});
  });
}
if(window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger);
 {
    const sec = $('#contacto'), cajas = $$('#contacto .adorno'), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!quieto) {
      gsap.from(cajas, { scale: 0, rotation: () => gsap.utils.random(-140, 140), opacity: 0, duration: 1.2, ease: 'back.out(1.7)', stagger: .12, scrollTrigger: { trigger: sec, start: 'top 65%', once: true } });
      const mov = {
        giro:     el => gsap.to(el, { rotation: 360, duration: 22, ease: 'none', repeat: -1 }),
        flota:    el => gsap.to(el, { y: -26, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }),
        mece:     el => gsap.fromTo(el, { rotation: -14 }, { rotation: 14, scale: 1.07, duration: 2.1, ease: 'sine.inOut', yoyo: true, repeat: -1 }),
        late:     el => gsap.timeline({ repeat: -1, repeatDelay: 1.1 }).to(el, { scale: 1.18, duration: .16 }).to(el, { scale: 1, duration: .16 }).to(el, { scale: 1.12, duration: .14 }).to(el, { scale: 1, duration: .24 }),
        parpadea: el => gsap.timeline({ repeat: -1, repeatDelay: 2.8 }).to(el, { scaleY: .08, duration: .12, ease: 'power2.in' }).to(el, { scaleY: 1, duration: .2, ease: 'power2.out' }),
        rebota:   el => { gsap.set(el, { transformOrigin: '50% 100%' }); return gsap.timeline({ repeat: -1, repeatDelay: .4 }).to(el, { scaleY: 1.18, scaleX: .88, duration: .5, ease: 'sine.inOut' }).to(el, { scaleY: .86, scaleX: 1.14, duration: .35, ease: 'sine.inOut' }).to(el, { scaleY: 1, scaleX: 1, duration: .5, ease: 'elastic.out(1,.4)' }); },
        desliza:  el => gsap.fromTo(el, { x: -34, rotation: -8 }, { x: 34, rotation: 8, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }),
        scroll:   el => gsap.to(el, { rotation: 540, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 1 } }),
      };
      $$('#contacto .f').forEach(el => mov[el.dataset.m] && mov[el.dataset.m](el));
      // Al pasar o tocar una forma, da un salto
      cajas.forEach(c => c.addEventListener('pointerenter', () => gsap.fromTo(c, { scale: 1 }, { scale: 1.22, duration: .22, yoyo: true, repeat: 1, ease: 'power2.out', overwrite: 'auto' })));
      // El fondo se mueve distinto según la forma
      if (matchMedia('(hover:hover)').matches) {
        const q = cajas.map(c => [gsap.quickTo(c, 'x', { duration: .9, ease: 'power3' }), gsap.quickTo(c, 'y', { duration: .9, ease: 'power3' }), +c.dataset.p]);
        sec.addEventListener('pointermove', e => { const r = sec.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5; q.forEach(([qx, qy, d]) => { qx(dx * d * 70); qy(dy * d * 70); }); });
      }
    }
 }
}
})();
