gsap.registerPlugin(ScrollTrigger);
try{ScrollTrigger.config({ignoreMobileResize:true})}catch(e){}
const FORMA={memento:'ondas',tinta:'trebol','casa-fernandez-blanco':'sol','negativo-digital':'ojo','mente-en-jaque':'corazon','antonio-gonzalez':'flor',neverland:'circulo',wino:'arco',atlas:'flor',pinta:'flor'};
const BOOK={
  memento:{0:{id:'memento',n:10,ar:'2/1',r:2,t:'Pressbook de Memento'}},
  'mente-en-jaque':{1:{id:'mej-agenda',n:16,ar:'841.89/595.276',r:1.414,t:'Agenda de Mente en Jaque'}},
  'casa-fernandez-blanco':{1:{id:'cfb-catalogo',n:47,ar:'1140/842',r:1.354,t:'Catálogo institucional de la Casa Fernández Blanco',post:{h:'Un catálogo para recorrer la casa',p:'Un recorrido por la historia de la casa y por sus colecciones.\n\nEl catálogo institucional presenta cada sala con textos breves y fotos de sus objetos. Retoma los cortes a 45° del sistema institucional, para que el recorrido se lea con la misma identidad.'}},3:{id:'cfb-revista',n:16,ar:'849/600',r:1.415,t:'Revista Cuidar lo que amamos',post:{h:'Una revista para cuidar lo que se colecciona',p:'Una guía práctica para ordenar, conservar y entender mejor los objetos.\n\nLa revista Cuidar lo que amamos reúne consejos simples para el día a día y termina con fichas troqueladas para que cada persona arme su propio archivo de conservación.'}}}
};
const EXTRA=['trebol','flor','ondas','arco'];
const GAL={'casa-fernandez-blanco':[[1, 2], [3, 4, 6], [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], [18, 19, 21, 22, 23, 24, 25, 26], [27, 28, 29, 30, 31, 32, 33, 34], [35, 36, 37, 38, 39, 40], []],'memento':[[],[1]],'negativo-digital':[[6,13,14],[3,2,4],[7,15,16,1],[8,9,10,11,12],[]],'mente-en-jaque':[[2,20,5],[],[21,22,23,6,7,8]],'antonio-gonzalez':[1,2,3,4,5],'pinta':[[],[1,2,3,4],[5,6],[7,8,9,10,11,12,13],[14,15,16,17,18,19,20],[21,22,23]]};
const LISTA=PROY.filter(p=>p.tipo==='grafico'||p.tipo==='ambos'||p.vista==='grafico');
const app=document.getElementById('app'),cur=document.querySelector('.cur');
const nb=t=>t.replace(/ (\S+)$/,'\u00a0$1');
const split=(t,raw)=>(raw?t:nb(t)).split(' ').map(w=>`<span class="w">${[...w].map(x=>`<i>${x}</i>`).join('')}</span>`).join(' ');
const frag=p=>{const t=p.replace(/\n+/g,' ').trim(),m=t.match(/[^.!?]+[.!?]+(\s|$)/g)||[t],d=m[0].trim();return [d,t.slice(m[0].length).trim()]};
const dw=(d,i)=>nb(d).split(' ').map((w,k,a)=>i===2?`<span class="dw">${w}</span>`:`<span class="dw">${w}${k<a.length-1?' ':''}</span>`).join(i===2?' ':'');
const HREF=q=>(q.vista||/grafico|ambos/.test(q.tipo))?`grafico.html#/p/${q.slug}`:`proyectos.html#/p/${q.slug}`;
const PAL=['var(--rosa)','var(--menta)','var(--naranja)','var(--crema)','var(--agua)'];
const lugar=p=>{const i=PROY.indexOf(p),s=PROY[(i+1)%PROY.length];return `<a class="sig" href="${HREF(s)}" style="--c:${/grafico|ambos/.test(s.tipo)?'var(--rosa)':'var(--menta)'}"><div class="sg-t"><small>Siguiente proyecto</small><b>${esc(s.titulo)}</b><span>${esc(s.detalle)}</span></div><div class="sg-im"><img src="${s.img}" alt="Imagen de ${esc(s.titulo)}" loading="lazy"></div><b class="sg-fl" aria-hidden="true">→</b></a>`};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');

/* foto ampliada (una sola vez) */
const lb=document.createElement('div');lb.className='lb';lb.innerHTML='<div class="lbi"><img alt=""><button class="lbx" aria-label="Cerrar">✕</button></div>';document.body.appendChild(lb);
let lbOpen=false;
function abrir(src,alt){lbOpen=true;const i=lb.querySelector('img');i.src=src;i.alt=alt||'';lb.classList.add('on');document.documentElement.style.overflow='hidden';gsap.fromTo(lb,{opacity:0},{opacity:1,duration:.3});gsap.fromTo('.lbi',{scale:.88,y:24},{scale:1,y:0,duration:.6,ease:'power3.out'});lb.querySelector('.lbx').focus()}
function cerrar(){if(!lbOpen)return;lbOpen=false;gsap.to(lb,{opacity:0,duration:.25,onComplete:()=>{lb.classList.remove('on');document.documentElement.style.overflow=''}})}
lb.addEventListener('click',e=>{if(!e.target.closest('.lbi img'))cerrar()});
addEventListener('keydown',e=>{if(e.key==='Escape')cerrar()});

let ac=null;
function limpiar(){if(ac)ac.abort();ac=new AbortController();ScrollTrigger.getAll().forEach(s=>s.kill());gsap.killTweensOf('*');gsap.set(cur,{opacity:0,scale:0});cerrar()}

function build(slug){
  const p=LISTA.find(x=>x.slug===slug)||LISTA[0];
  const sg=ac.signal,shape=FORMA[p.slug]||'flor',s=p.secciones,ns=s.length;
  const tag=p.tag||(/gráfico/i.test(p.detalle)?p.detalle:p.detalle+' · Diseño gráfico');
  const ph=GAL[p.slug].flat().map(n=>`assets/g-${p.slug}-${n}.webp`);
  let ch=[];if(Array.isArray(GAL[p.slug][0]))ch=GAL[p.slug].map(l=>l.map(n=>`assets/g-${p.slug}-${n}.webp`));else{const sz=Math.ceil(ph.length/ns);for(let k=0;k<ns;k++)ch.push(ph.slice(k*sz,(k+1)*sz))}
  const hero=`<section class="hero"><a class="volver" href="proyectos.html#/proyectos">← Proyectos</a><span class="tag"${p.tipo==='multimedia'?' style="background:var(--menta)"':''}>${esc(tag)}</span>${p.logo?`<h1 class="hl" aria-label="${esc(p.titulo)}"><img class="plogo ${p.logoClase||''}" src="${p.logo}" alt=""></h1>${p.tif?`<p class="tif"${p.tipo==='multimedia'?'':' style="color:var(--rosa)"'}>${esc(p.tif)}</p>`:''}`:`<h1 aria-label="${esc(p.titulo)}">${split(p.titulo,1)}</h1>`}<p class="res">${nb(p.resumen)}</p><i class="f ${shape} gira abs" aria-hidden="true" style="width:min(26vw,320px);right:-4vw;top:12%"></i></section>`;
  const car=l=>`<section class="vp"><div class="tr">${l.map(u=>`<figure class="p"><img src="${u}" alt="${esc(p.titulo)}" loading="lazy" draggable="false"></figure>`).join('')}</div></section>`;
  const txt=(x,i)=>{const [d,r]=frag(x.p);return `<section class="tx t${i%3}"><i class="f ${EXTRA[(i+ (p.titulo.length%4))%4]} gira" aria-hidden="true"></i><div class="in">${i%3===1?'':`<h2>${split(x.h)}</h2>`}<div class="cuerpo"><p class="dest">${dw(d,i%3)}</p>${r?`<p class="rest">${nb(r)}</p>`:''}</div></div></section>`};
  const libroH=(c,k)=>`<section class="lib" data-b="${k}"><div class="lib-st"><div class="lib-bk cerrado" style="aspect-ratio:${c.ar};--ar:${c.r}" tabindex="0" role="group" aria-label="${esc(c.t)}: pasá las hojas con las flechas"><i class="bd"></i><i class="ed el"></i><i class="ed er"></i><div class="lb-l"></div><div class="lb-r"></div><i class="gut"></i><div class="lb-f"><div class="ff"></div><div class="fb"></div><i class="sh"></i></div></div><span class="lib-hint" aria-hidden="true"><i>↔</i> Pasá las hojas</span><button class="ar pv" aria-label="Página anterior">←</button><button class="ar nx" aria-label="Página siguiente">→</button></div><div class="ctl"><span class="cnt"><b>1</b> / ${c.n+1}</span></div></section>`;
  const libros=BOOK[p.slug]||{};
  const ficha=p.ficha?`<section class="ficha">${p.ficha.map(([a,b])=>`<div><small>${esc(a)}</small><b>${esc(b)}</b></div>`).join('')}</section>`:'';
  const datos=p.datos?`<section class="datos">${p.datos.map(([a,b])=>`<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</section>`:'';
  app.innerHTML=hero+ficha+s.map((x,i)=>txt(x,i)+(i===0?datos:'')+(libros[i]?libroH(libros[i],i)+(libros[i].post?txt(libros[i].post,i+2):''):'')+(ch[i]&&ch[i].length?car(ch[i]):'')).join('')+lugar(p)+'<div class="fin"></div>';

  gsap.from('.hero .plogo',{y:60,opacity:0,scale:.94,duration:1.2,ease:'power4.out',delay:.1});
  gsap.from('.hero h1 i',{yPercent:110,rotate:6,duration:1,ease:'power4.out',stagger:.028,delay:.1});
  gsap.from('.hero .res,.hero .tag,.hero .volver,.hero .tif',{y:20,opacity:0,duration:.8,ease:'power3.out',stagger:.08,delay:.4});
  gsap.from('.hero .f',{scale:.3,rotate:-90,opacity:0,duration:1.4,ease:'back.out(1.4)',delay:.3});

  app.querySelectorAll('.vp').forEach(vp=>{
    const tr=vp.firstElementChild,fg0=[...tr.children],N=fg0.length,s={x:0},C=N>1?(N<4?5:3):1,mid=Math.floor(C/2)*N;
    if(C>1){tr.innerHTML='';for(let k=0;k<C;k++)fg0.forEach(f=>{if(k===mid){tr.appendChild(f);return}const c=f.cloneNode(true);c.setAttribute('aria-hidden','true');c.firstElementChild.alt='';tr.appendChild(c)})}
    const fg=[...tr.children],M=fg.length;let idx=mid,drag=false,sx=0,lx=0,vel=0,moved=0;
    const tx=i=>vp.clientWidth/2-(fg[i].offsetLeft+fg[i].offsetWidth/2);
    const ap=()=>{tr.style.transform=`translate3d(${s.x}px,0,0)`;const cx=vp.clientWidth/2;fg.forEach(f=>{const c=f.offsetLeft+f.offsetWidth/2+s.x,d=Math.min(1,Math.abs(c-cx)/(f.offsetWidth*1.05+cx*.25));f.style.transform=`scale(${1-.2*d})`;f.style.opacity=1-.68*d})};
    let pv,nx;
    if(N>1){const ctl=document.createElement('div');ctl.className='ctl';ctl.innerHTML=`<button class="bt pv" aria-label="Foto anterior">←</button><button class="bt nx" aria-label="Foto siguiente">→</button>`;vp.after(ctl);pv=ctl.querySelector('.pv');nx=ctl.querySelector('.nx');pv.onclick=()=>go(idx-1);nx.onclick=()=>go(idx+1)}
    vp.tabIndex=0;
    const norm=()=>{if(C<2)return;const n=mid+((idx%N)+N)%N;if(n!==idx){const d=tx(n)-tx(idx);idx=n;s.x+=d;ap()}};
    const go=(i,inst)=>{gsap.killTweensOf(s);const b0=idx;norm();i+=idx-b0;idx=Math.max(0,Math.min(M-1,i));if(inst){norm();s.x=tx(idx);ap()}else gsap.to(s,{x:tx(idx),duration:.9,ease:'power3.out',onUpdate:ap,onComplete:norm})};
    const near=x=>{let b=0,bd=1e9;fg.forEach((f,i)=>{const d=Math.abs(tx(i)-x);if(d<bd){bd=d;b=i}});return b};
    go(mid+(matchMedia('(max-width:700px)').matches||N<=2?0:1),true);addEventListener('resize',()=>go(idx,true),{signal:sg});fg.forEach(f=>f.firstElementChild.addEventListener('load',()=>go(idx,true)));
    vp.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();go(idx-1)}if(e.key==='ArrowRight'){e.preventDefault();go(idx+1)}});
    vp.addEventListener('pointerdown',e=>{drag=true;moved=0;gsap.killTweensOf(s);norm();sx=e.clientX-s.x;lx=e.clientX;vel=0;gsap.to(cur,{scale:.8,duration:.2})});
    addEventListener('pointermove',e=>{if(!drag)return;vel=e.clientX-lx;lx=e.clientX;moved+=Math.abs(vel);s.x=Math.max(tx(M-1)-80,Math.min(tx(0)+80,e.clientX-sx));ap()},{signal:sg});
    addEventListener('pointerup',e=>{if(!drag)return;drag=false;gsap.to(cur,{scale:1,duration:.2});
      if(moved<6){const f=e.target.closest&&e.target.closest('.p');const i=fg.indexOf(f);if(i===idx)abrir(fg[i].firstElementChild.src,p.titulo);else go(i>=0?i:idx);return}
      go(near(s.x+vel*10))},{signal:sg});
    vp.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&Math.abs(e.deltaX)>30){e.preventDefault();if(!vp._w){vp._w=1;go(idx+(e.deltaX>0?1:-1));setTimeout(()=>vp._w=0,600)}}},{passive:false});
    const mm=e=>{const f=e.target.closest&&e.target.closest('.p');cur.firstElementChild.textContent=f&&fg.indexOf(f)===idx?'Ampliar':'Arrastrá';gsap.to(cur,{x:e.clientX,y:e.clientY,duration:.35,ease:'power3.out'})};
    vp.addEventListener('pointerenter',e=>{mm(e);gsap.to(cur,{opacity:1,scale:1,duration:.3})});
    vp.addEventListener('pointerleave',()=>gsap.to(cur,{opacity:0,scale:0,duration:.25}));
    vp.addEventListener('pointermove',mm);
  });

  /* pressbook con forma de libro: se hojea de a una doble página */
  app.querySelectorAll('.lib').forEach(lib=>{
    const cfg=libros[lib.dataset.b],N=cfg.n,bk=lib.querySelector('.lib-bk'),L=bk.querySelector('.lb-l'),R=bk.querySelector('.lb-r'),F=bk.querySelector('.lb-f'),ff=F.querySelector('.ff'),fb=F.querySelector('.fb'),sh=F.querySelector('.sh'),el=bk.querySelector('.el'),er=bk.querySelector('.er'),hint=lib.querySelector('.lib-hint'),gut=bk.querySelector('.gut');
    const pv=lib.querySelector('.pv'),nx=lib.querySelector('.nx'),cn=lib.querySelector('.cnt b');
    const src=k=>`url(assets/b-${cfg.id}-${k+1}.webp)`;
    const bg=(e,k,h)=>{e.style.backgroundImage=src(k);e.style.backgroundPosition=h?'100% 0':'0 0'};
    let i=0,busy=false,tocado=false;
    const pre=new Set();const carga=()=>{for(let k=Math.max(0,i-2);k<=Math.min(N-1,i+3);k++)if(!pre.has(k)){pre.add(k);const m=new Image();m.src=`assets/b-${cfg.id}-${k+1}.webp`}};
    const edges=()=>{const t=i>=N?1:(N>2?Math.max(0,i-1)/(N-2):0);el.style.width=i===0?'0%':(.6+2.2*t)+'%';er.style.width=i>=N?'0%':(.6+2.2*(1-t))+'%'};
    const sombras=nxt=>{F.style.setProperty('--a1',nxt?'270deg':'90deg');F.style.setProperty('--a2',nxt?'90deg':'270deg')};
    /* i=0 es la tapa: el libro cerrado, centrado; de ahí en adelante, dobles páginas */
    const show=()=>{bg(L,i>=N||i===0?0:i,0);bg(R,Math.min(i,N-1),1);cn.textContent=i+1;pv.disabled=i===0;nx.disabled=i===N;F.style.display='none';L.style.opacity=R.style.opacity='';bk.classList.toggle('cerrado',i===0);bk.classList.toggle('atras',i===N);edges();carga()};
    const toca=()=>{if(tocado)return;tocado=true;gsap.to(hint,{opacity:0,y:-6,duration:.4,onComplete:()=>hint.remove()})};
    const flip=d=>{
      const j=i+d;if(busy||j<0||j>N)return;busy=true;const nxt=d>0;toca();if(pk){pk.kill();pk=null}
      sombras(nxt);
      if(nxt&&j===N){bg(ff,i,1);bg(fb,0,0);R.style.opacity=0}            /* última hoja: queda la contratapa */
      else if(nxt){bg(R,j,1);bg(ff,i,1);bg(fb,j,0);if(i===0){bg(L,j,0);L.style.opacity=0}}
      else if(i===N){bg(L,j,0);bg(R,j,1);R.style.opacity=0;bg(ff,0,0);bg(fb,j,1)}   /* volver de la contratapa */
      else{bg(L,j,0);bg(ff,i,0);bg(fb,j===0?0:j,1)}
      if(!nxt&&j===0){bg(R,0,1)}
      bk.classList.toggle('cerrado',j===0);bk.classList.toggle('atras',j===N);
      gsap.set(F,{display:'block',left:nxt?'50%':'0%',transformOrigin:nxt?'0% 50%':'100% 50%',rotateY:0});
      gsap.to(F,{rotateY:nxt?-180:180,duration:1.1,ease:'power2.inOut',onUpdate:()=>{const t=Math.abs(gsap.getProperty(F,'rotateY'))/180;sh.style.opacity=Math.sin(t*Math.PI)*.4},onComplete:()=>{i=j;busy=false;show()}});
    };
    /* un asomo de la hoja para avisar que se puede pasar */
    let pk=null;const asomar=()=>{if(tocado||busy||i!==0||pk)return;sombras(true);bg(ff,0,1);bg(fb,1,0);gsap.set(F,{display:'block',left:'50%',transformOrigin:'0% 50%',rotateY:0});sh.style.opacity=0;
      pk=gsap.to(F,{rotateY:-20,duration:.8,ease:'power2.inOut',yoyo:true,repeat:1,onComplete:()=>{pk=null;if(i===0&&!busy)F.style.display='none'}})};
    ScrollTrigger.create({trigger:bk,start:'top 70%',once:true,onEnter:()=>{setTimeout(asomar,900);const iv=setInterval(()=>{if(tocado||!document.body.contains(bk)){clearInterval(iv);return}asomar()},6000)}});
    pv.onclick=()=>flip(-1);nx.onclick=()=>flip(1);
    bk.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();flip(-1)}if(e.key==='ArrowRight'){e.preventDefault();flip(1)}});
    let sx=null,mv=0;
    bk.addEventListener('pointerdown',e=>{sx=e.clientX;mv=0});
    addEventListener('pointerup',e=>{if(sx===null)return;mv=e.clientX-sx;sx=null;if(Math.abs(mv)>40){flip(mv<0?1:-1);return}if(Math.abs(mv)<8&&e.target.closest&&e.target.closest('.lib-bk')){const r=bk.getBoundingClientRect();flip(e.clientX<r.left+r.width/2?-1:1)}},{signal:sg});
    show();
    gsap.from(bk.parentElement,{y:60,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:bk,start:'top 90%',once:true}});
  });

  app.querySelectorAll('.tx').forEach((el,k)=>{
    gsap.from(el.querySelectorAll('h2 i'),{yPercent:110,rotate:5,duration:1,ease:'power4.out',stagger:.02,scrollTrigger:{trigger:el,start:k===0?'top 98%':'top 70%',once:true}});
    gsap.from(el.querySelector('.f'),{scale:0,rotate:-120,duration:1,ease:'back.out(1.8)',scrollTrigger:{trigger:el,start:k===0?'top 99%':'top 78%',once:true}});
    const kv=+(el.className.match(/\bt(\d)\b/)||[0,k%3])[1],d=el.querySelector('.dest'),ws=d.querySelectorAll('.dw'),st={trigger:d,start:'top 85%',end:'bottom 50%',scrub:.6};
    if(kv===0)gsap.fromTo(ws,{opacity:.18},{opacity:1,stagger:.12,ease:'none',scrollTrigger:st});
    else if(kv===1)gsap.fromTo(ws,{backgroundSize:'0% .11em'},{backgroundSize:'100% .11em',stagger:.1,ease:'none',scrollTrigger:st});
    else{ws.forEach(w=>w.innerHTML='<i>'+w.innerHTML+'</i>');gsap.fromTo(d.querySelectorAll('.dw i'),{yPercent:110},{yPercent:0,stagger:.05,duration:.9,ease:'power4.out',scrollTrigger:{trigger:d,start:'top 85%',once:true}})}
    const r=el.querySelector('.rest');if(r)gsap.from(r,{y:40,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:r,start:'top 90%',once:true}});
  });
  app.querySelectorAll('.sig').forEach(a=>{a.addEventListener('pointerenter',e=>{const r=a.getBoundingClientRect();a.style.setProperty('--x',(e.clientX-r.left)+'px');a.style.setProperty('--y',(e.clientY-r.top)+'px')});gsap.from(a,{y:50,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:a,start:'top 90%',once:true}})});
  document.querySelectorAll('.proto a').forEach(a=>a.classList.toggle('on',a.dataset.s===p.slug));
}
function fit(){document.querySelectorAll('.tx h2').forEach(h=>{h.style.fontSize='';let fs=parseFloat(getComputedStyle(h).fontSize),n=0;while(n++<14&&[...h.querySelectorAll('.w')].some(w=>w.offsetWidth>h.clientWidth+1)&&fs>18){fs*=.94;h.style.fontSize=fs+'px'}})}
addEventListener('resize',fit);
function ruta(){const m=(location.hash||'').match(/^#\/p\/([\w-]+)/);limpiar();scrollTo(0,0);build(m?m[1]:'casa-fernandez-blanco');fit();(document.fonts&&document.fonts.ready||Promise.resolve()).then(fit);setTimeout(()=>ScrollTrigger.refresh(),600)}
addEventListener('hashchange',ruta);ruta();
addEventListener('load',()=>ScrollTrigger.refresh());
