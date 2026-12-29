window.montarProyectos=function(app){
'use strict';
const HREFP=q=>(q.vista||/grafico|ambos/.test(q.tipo))?`grafico.html#/p/${q.slug}`:`proyectos.html#/p/${q.slug}`;
app.innerHTML=`<div class="pl"><section class="mosaico" id="mosaico">
  <div class="filas" id="filas"></div>
  <h1 class="big" id="big" aria-label="Proyectos"></h1>
  <a class="bajar" href="#lista">Ver todos ↓</a>
</section>
<section class="lista" id="lista">
  <div class="cabl"><div class="filtros" role="group" aria-label="Filtrar proyectos"><button data-f="todos" aria-pressed="true">Todos</button><button data-f="grafico" aria-pressed="false">Diseño gráfico</button><button data-f="multimedia" aria-pressed="false">Diseño multimedial</button></div></div>
  <div class="grid" id="grid"></div>
</section></div>`;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,fino=matchMedia('(pointer:fine)').matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const FORMA={memento:'ondas',tinta:'trebol','casa-fernandez-blanco':'sol','negativo-digital':'ojo','mente-en-jaque':'corazon','antonio-gonzalez':'flor',neverland:'circulo',wino:'arco',atlas:'flor'};
const esG=p=>/grafico|ambos/.test(p.tipo),color=p=>esG(p)?'var(--rosa)':'var(--menta)';
const split=t=>t.split(' ').map(w=>`<span class="w">${[...w].map(x=>`<i>${x}</i>`).join('')}</span>`).join(' ');
const by=Object.fromEntries(PROY.map(p=>[p.slug,p]));

/* ---------- lista: tarjetas chicas, al pasar el mouse van mostrando fotos del propio proyecto ---------- */
const grid=$('#grid');
grid.innerHTML=PROY.map(p=>`<article class="it" id="it-${p.slug}" data-t="${p.tipo}"><a href="${HREFP(p)}"><div class="im"><img src="${p.img}" alt="${esc(p.titulo)}" loading="lazy"></div><div class="fo"><b>${esc(p.titulo)}</b><span class="pls">${p.tipo!=='multimedia'?'<span class="pill">Gráfico</span>':''}${p.tipo!=='grafico'?'<span class="pill m">Multimedial</span>':''}</span></div><p class="de">${esc(p.detalle)}</p></a></article>`).join('');
$$('.it').forEach(it=>{
  const slug=it.id.slice(3),fs=FOTOS[slug]||[],im=$('.im',it);let k=0,tm=0,cargado=false;
  let ult=0;
  const ir=n=>{if(n===k)return;k=n;const mi=++ult;const nu=new Image();nu.src=fs[k];nu.alt='';nu.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0';
    const poner=()=>{if(mi!==ult)return;im.appendChild(nu);gsap.fromTo(nu,{opacity:0,scale:1.07},{opacity:1,scale:1,duration:1.2,ease:'power2.out',onComplete:()=>{if(mi!==ult)return;[...$$('img',im)].forEach(x=>{if(x!==nu)x.remove()})}})};
    nu.decode?nu.decode().then(poner,poner):poner()};
  it.addEventListener('pointerenter',e=>{if(e.pointerType==='touch'||reduce||fs.length<2)return;
    if(!cargado){fs.forEach(s=>{const i=new Image();i.src=s});cargado=true}
    clearInterval(tm);setTimeout(()=>{if(it.matches(':hover'))ir((k+1)%fs.length)},250);
    tm=setInterval(()=>ir((k+1)%fs.length),2300)});
  it.addEventListener('pointerleave',()=>{clearInterval(tm);if(k!==0)ir(0)});
});
let trig=[];
function montarLista(){trig.forEach(t=>t.kill());trig=[];ScrollTrigger.refresh()}
function filtrar(f){
  $$('.filtros button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));
  const its=$$('.it'),ok=e=>f==='todos'||(f==='grafico'?/grafico|ambos/.test(e.dataset.t):/multimedia|ambos/.test(e.dataset.t));
  its.forEach(e=>{e.style.display=ok(e)?'':'none'});ScrollTrigger.refresh();
}
$$('.filtros button').forEach(b=>b.addEventListener('click',()=>filtrar(b.dataset.f)));
$('.bajar').addEventListener('click',e=>{e.preventDefault();const y=$('#lista').getBoundingClientRect().top+scrollY-84;scrollTo({top:y,behavior:reduce?'auto':'smooth'})});
montarLista();

/* ---------- mosaico: 3 filas que se deslizan en sentidos opuestos y cuyas fotos van cambiando ---------- */
const POOL=[...PROY.map(p=>({src:p.img,slug:p.slug})),
 ...[...Array.from({length:40},(_,i)=>'casa-fernandez-blanco-'+(i+1)),'memento-1','memento-2','memento-3','mente-en-jaque-2','mente-en-jaque-3','mente-en-jaque-5','mente-en-jaque-11','mente-en-jaque-13','mente-en-jaque-16','antonio-gonzalez-2','antonio-gonzalez-3','antonio-gonzalez-5','negativo-digital-2','negativo-digital-5','pinta-1','pinta-2','pinta-3','tinta-1','tinta-2','tinta-3','atlas-1','atlas-2','atlas-3','wino-1','wino-2','wino-3','neverland-1','neverland-2','neverland-3']
 .map(n=>({src:`assets/m-${n}.webp`,slug:n.replace(/-\d+$/,'')}))];
const ASP=[[4/5,1,4/3,3/2,3/4,16/10,1,4/5,3/2],[1,3/2,3/4,4/3,1,4/5,16/10,3/4,4/3],[3/2,4/5,1,16/10,3/4,4/3,1,3/2,4/5]];
const DIR=[-1,1,-1],VEL=[34,46,26];
const mez=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[a[i],a[k]]=[a[k],a[i]]}return a};
const filas=$('#filas');
// cada proyecto aporta lo mismo: se turnan los proyectos y dentro de cada uno van pasando todas sus fotos
const GR={};POOL.forEach(x=>(GR[x.slug]=GR[x.slug]||[]).push(x));
const COLA=Object.values(GR).map(l=>({l:mez(l),i:0}));let ui=0,orden=mez(COLA);
const tomar=()=>{if(ui&&ui%orden.length===0)orden=mez(COLA);const g=orden[ui++%orden.length];return g.l[g.i++%g.l.length]};
filas.innerHTML=[0,1,2].map(r=>{const tiles=ASP[r].map(ar=>{const im=[tomar(),tomar(),tomar()];return {ar,im}});
  const tiles2=ASP[r].map(ar=>({ar,im:[tomar(),tomar(),tomar()]}));const html=[...tiles,...tiles2].map(({ar,im},i)=>`<div class="t" style="aspect-ratio:${ar}" data-i="0" data-im='${JSON.stringify(im.map(x=>[x.src,x.slug]))}'><a href="${HREFP(by[im[0].slug])}"><img src="${im[0].src}" alt="" ${r?'loading="lazy"':''}><span class="n" style="--p:${esG(by[im[0].slug])?'var(--rosa)':'var(--menta)'}">${esc(by[im[0].slug].titulo)}</span></a></div>`).join('');
  return `<div class="fila"><div class="pista" data-r="${r}">${html}</div></div>`}).join('');
// las dos mitades de cada pista son iguales, así el bucle no se corta
const pistas=$$('.pista');
const est={intro:[1,1,1],t:0,last:performance.now(),w:[0,0,0]};
function medirP(){pistas.forEach((p,r)=>{const ts=$$('.t',p),n=ts.length/2;let w=0;for(let i=0;i<n;i++)w+=ts[i].getBoundingClientRect().width+parseFloat(getComputedStyle(p).columnGap||0);est.w[r]=w})}
function mover(){
  const sy=Math.min(scrollY,innerHeight*1.2);
  pistas.forEach((p,r)=>{const w=est.w[r]||1,m=(est.t*VEL[r]+sy*.7)%w,x=DIR[r]<0?-m:m-w;
    p.style.transform=`translate3d(${x-est.intro[r]*DIR[r]*500}px,0,0)`})
}
$('#big').innerHTML=split('Proyectos');
function swap(t){
  const im=JSON.parse(t.dataset.im),i=(+t.dataset.i+1)%im.length;t.dataset.i=i;
  const a=$('a',t),old=$('img',a),nu=document.createElement('img');nu.src=im[i][0];nu.alt='';nu.style.zIndex=1;
  const de=['inset(100% 0 0 0)','inset(0 0 100% 0)','inset(0 100% 0 0)','inset(0 0 0 100%)'][Math.floor(Math.random()*4)];
  nu.style.clipPath=de;a.insertBefore(nu,$('.n',a));
  const sl=im[i][1],pr=by[sl];
  const go=()=>{gsap.to(nu,{clipPath:'inset(0 0 0 0)',duration:.95,ease:'power3.inOut',onComplete:()=>{old.remove();nu.style.zIndex=''}});
    $('.n',a).textContent=pr.titulo;$('.n',a).style.setProperty('--p',esG(pr)?'var(--rosa)':'var(--menta)');a.href=HREFP(pr)};
  nu.decode?nu.decode().then(go,go):go();
}
let vivo=true;const dcs=[];
function ciclo(t){if(!vivo)return;dcs.push(gsap.delayedCall(2.4+Math.random()*3.6,()=>{if(!vivo)return;if(!document.hidden)swap(t);ciclo(t)}))}
medirP();addEventListener('resize',medirP);addEventListener('load',medirP);
let tk=null;
if(reduce){mover()}else{
  gsap.from('#big i',{yPercent:110,rotate:6,duration:1.1,ease:'power4.out',stagger:.04,delay:.5});
  gsap.from('.bajar',{y:20,opacity:0,duration:.9,ease:'power3.out',delay:1});
  gsap.from('.t',{scale:.82,opacity:0,duration:1,ease:'power3.out',stagger:{each:.025,from:'random'},delay:.1});
    [0,1,2].forEach(r=>gsap.to(est.intro,{[r]:0,duration:1.8,delay:.1+r*.15,ease:'power3.out'}));
  tk=()=>{const n=performance.now();est.t+=(n-est.last)/1000;est.last=n;mover()};gsap.ticker.add(tk);
  // las fotos van cambiando de a poco, cada tarjeta en su propio ritmo
  $$('.t').forEach((t,i)=>{if(i%1===0)ciclo(t)});
}
// si se llega desde los accesos del Inicio (#/proyectos/grafico o #/proyectos/multimedia), ya viene filtrado y parado en la lista
{const mh=location.hash.match(/proyectos\/(grafico|multimedia)/);
 if(mh){filtrar(mh[1]);const ir=()=>scrollTo(0,$('#lista').getBoundingClientRect().top+scrollY-84);ir();setTimeout(ir,350)}}
window.__off=()=>{vivo=false;dcs.forEach(d=>d.kill());tk&&gsap.ticker.remove(tk);removeEventListener('resize',medirP);removeEventListener('load',medirP);};

};
