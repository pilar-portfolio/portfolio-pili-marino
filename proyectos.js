(()=>{
try{ScrollTrigger.config({ignoreMobileResize:true})}catch(e){}
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hover=matchMedia('(hover:hover)').matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pills=p=>(p.tipo!=='multimedia'?'<span class="pill">Gráfico</span>':'')+(p.tipo!=='grafico'?'<span class="pill m">Multimedial</span>':'');
const num=i=>String(i+1).padStart(2,'0');
let filtro='todos', triggers=[];
const limpiar=()=>{triggers.forEach(t=>t.kill());triggers=[];window.__off&&window.__off();window.__off=null};

/* ---------- Proyectos ---------- */
const HREF=q=>(q.vista||/grafico|ambos/.test(q.tipo))?`grafico.html#/p/${q.slug}`:`#/p/${q.slug}`;
const FORMA={memento:['ondas'],tinta:['trebol'],'casa-fernandez-blanco':['sol'],'negativo-digital':['ojo'],'mente-en-jaque':['corazon'],'antonio-gonzalez':['flor'],neverland:['circulo'],wino:['arco'],atlas:['flor']};
function proyectos(){
  limpiar();
  window.scrollTo(0,0);
  window.montarProyectos(app);
}

/* ---------- Detalle común ---------- */
const PAL=['var(--rosa)','var(--menta)','var(--naranja)','var(--crema)','var(--agua)'];
const lugar=(p,i)=>{const s=PROY[(i+1)%PROY.length];return `<a class="sig" href="${HREF(s)}" style="--c:${/grafico|ambos/.test(s.tipo)?'var(--rosa)':'var(--menta)'}"><div class="sg-t"><small>Siguiente proyecto</small><b>${esc(s.titulo)}</b><span>${esc(s.detalle)}</span></div><div class="sg-im"><img src="${s.img}" alt="Imagen de ${esc(s.titulo)}" loading="lazy"></div><b class="sg-fl" aria-hidden="true">→</b></a>`};
const ficha=(rows)=>`<dl class="ficha">${rows.map(([a,b,pend])=>`<div><dt>${a}</dt><dd${pend?' class="pend"':''}>${b}</dd></div>`).join('')}</dl>`;
const split=t=>t.split(' ').map(w=>`<span class="w">${[...w].map(x=>`<i>${x}</i>`).join('')}</span>`).join(' ');
const nbsp=t=>t.replace(/ (\S+)$/,'\u00a0$1');
function hero(p,lead){const sh=FORMA[p.slug]||'flor';return `<section class="gh"><a class="volver" href="#/proyectos">← Proyectos</a><span class="tag">Multimedial</span><h1 aria-label="${esc(p.titulo)}">${split(p.titulo)}</h1><p class="gres">${nbsp(esc(lead))}</p><i class="f ${sh} gira abs" aria-hidden="true" style="width:min(26vw,320px);right:-4vw;top:12%"></i></section>`}
function sigPos(){$$('.sig').forEach(a=>a.addEventListener('pointerenter',e=>{const r=a.getBoundingClientRect();a.style.setProperty('--x',(e.clientX-r.left)+'px');a.style.setProperty('--y',(e.clientY-r.top)+'px')}))}
function revelar(){
  if(reduce){$$('.dest .w').forEach(w=>w.style.opacity=1);$$('.d-sec.v1 .dest .w').forEach(w=>w.style.backgroundSize='100% .32em');return}
  $$('.pair .it').forEach(e=>gsap.fromTo(e.firstElementChild,{scale:1.18},{scale:1,ease:'none',scrollTrigger:{trigger:e,start:'top 95%',end:'top 40%',scrub:.6}}));
  $$('.dest').forEach(d=>{const v=+d.closest('.d-sec').dataset.v,ws=$$('.w',d);const st={trigger:d,start:'top 82%',end:'bottom 45%',scrub:.6};
    if(v===0)gsap.fromTo(ws,{opacity:.18},{opacity:1,stagger:.12,ease:'none',scrollTrigger:st});
    else if(v===1){gsap.fromTo(ws,{backgroundSize:'0% .32em'},{backgroundSize:'100% .32em',stagger:.1,ease:'none',scrollTrigger:st})}
    else if(v===2){ws.forEach(w=>{w.innerHTML='<i>'+w.innerHTML+'</i>'});gsap.fromTo($$('.w i',d),{yPercent:110},{yPercent:0,stagger:.05,duration:.9,ease:'power4.out',scrollTrigger:{trigger:d,start:'top 82%',once:true}})}
    else{gsap.set(ws,{opacity:1});gsap.fromTo(d,{clipPath:'inset(0 100% 0 0 round 30px)'},{clipPath:'inset(0 0% 0 0 round 30px)',duration:1.2,ease:'power4.out',scrollTrigger:{trigger:d,start:'top 82%',once:true}})}
  });
  $$('.deco').forEach(f=>{const dir=f.dataset.k%2?-1:1;gsap.to(f,{rotation:360*dir,y:-60,ease:'none',scrollTrigger:{trigger:f.parentElement,scrub:true,start:'top bottom',end:'bottom top'}});gsap.from(f,{scale:0,duration:.9,ease:'back.out(2)',scrollTrigger:{trigger:f.parentElement,start:'top 80%',once:true}})});
  $$('.d-sec,.gal,.bloque,.sig,.ficha').forEach(el=>{gsap.from(el,{y:50,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}})});
  const c=null;if(c){const t=gsap.fromTo(c,{yPercent:-4},{yPercent:4,ease:'none',scrollTrigger:{trigger:'.d-cover',scrub:true,start:'top bottom',end:'bottom top'}});}
  gsap.from('.gh h1 i',{yPercent:110,rotate:6,duration:1,ease:'power4.out',stagger:.028,delay:.1});
  gsap.from('.gh .gres,.gh .tag,.gh .volver',{y:20,opacity:0,duration:.8,ease:'power3.out',stagger:.08,delay:.4});
  gsap.from('.gh .f',{scale:.3,rotate:-90,opacity:0,duration:1.4,ease:'back.out(1.4)',delay:.3});
}

/* ---------- Detalle gráfico ---------- */
function grafico(p,i){
  limpiar();
  const s=p.secciones;
  const PHC=['var(--rosa)','var(--menta)','var(--crema)','var(--agua)'];
  const im=(src,r,t)=>({r,h:`<img src="assets/${src}" alt="${esc(t)}" loading="lazy">`});
  const ph=(r,k,t)=>({r,h:`<div class="ph" style="--c:${PHC[k%4]}">[Foto de ${esc(t)}]</div>`});
  const fgr=(items,cap)=>`<figure class="fig"><div class="row" style="--sum:${items.reduce((a,x)=>a+x.r,0).toFixed(2)}">${items.map(x=>`<div class="it" style="--r:${x.r}">${x.h}</div>`).join('')}</div></figure>`;
  const own=p.img.replace('assets/','');
  const pic=(h,r)=>`<div class="it" style="--r:${r}">${h}</div>`;
  const I=(src,t)=>`<img src="assets/${src}" alt="${esc(t)}" loading="lazy">`;
  const PH=(k)=>`<div class="ph" style="--c:${PHC[k%4]}">[Foto de ${esc(p.titulo)}]</div>`;
  /* galería con una foto fija (sticky) y otras que pasan; side = 'L' fija a la izquierda, 'R' a la derecha */
  const sticky=(side,fix,list,cap)=>`<figure class="fig stk ${list.length?side:'solo'}${p.slug==='casa-fernandez-blanco'?' eq':''}"><div class="fx"><div class="fxi">${fix}</div></div><div class="sc">${list.join('')}</div></figure>`;
  const pair=(a,b,cap)=>`<figure class="fig pair"><div class="row"><div class="it">${a}</div><div class="it">${b}</div></div></figure>`;
  const casa=p.slug==='casa-fernandez-blanco';
  /* Las fotos de cada proyecto van en GAL[slug] (cualquier cantidad); si no hay, quedan recuadros */
  const GAL={'antonio-gonzalez':[['g-antonio-gonzalez-1.webp',p.titulo],['g-antonio-gonzalez-2.webp',p.titulo],['g-antonio-gonzalez-3.webp',p.titulo],['g-antonio-gonzalez-4.webp',p.titulo],['g-antonio-gonzalez-5.webp',p.titulo]],'casa-fernandez-blanco':[['g-casa-fernandez-blanco-1.webp',p.titulo],['g-casa-fernandez-blanco-2.webp',p.titulo],['g-casa-fernandez-blanco-3.webp',p.titulo],['g-casa-fernandez-blanco-4.webp',p.titulo],['g-casa-fernandez-blanco-5.webp',p.titulo],['g-casa-fernandez-blanco-6.webp',p.titulo],['g-casa-fernandez-blanco-7.webp',p.titulo],['g-casa-fernandez-blanco-8.webp',p.titulo],['g-casa-fernandez-blanco-9.webp',p.titulo]],'memento':[5,1,2,3,4].map(n=>['g-memento-'+n+'.webp',p.titulo]),'mente-en-jaque':[['g-mente-en-jaque-1.webp',p.titulo],['g-mente-en-jaque-2.webp',p.titulo],['g-mente-en-jaque-3.webp',p.titulo],['g-mente-en-jaque-4.webp',p.titulo],['g-mente-en-jaque-5.webp',p.titulo],['g-mente-en-jaque-6.webp',p.titulo],['g-mente-en-jaque-7.webp',p.titulo],['g-mente-en-jaque-8.webp',p.titulo]],'negativo-digital':[5,1,2,3,4].map(n=>['g-negativo-digital-'+n+'.webp',p.titulo])};
  const lista=(GAL[p.slug]||[[own,p.titulo]]);
  const falt=0;
  const todas=lista.map(([f,t])=>I(f,t)).concat(Array.from({length:falt},(_,k)=>PH(k+1)));
  const FIG=[];let q=0,n=0;
  while(q<todas.length){
    const m=n%3,left=todas.length-q;
    if(m===1&&left!==3&&left>=2){const g=todas.slice(q,q+2);q+=2;FIG.push(pair(g[0],g[1],esc(p.titulo)));}
    else{const fix=todas[q++];let k=Math.min(3,todas.length-q);if(todas.length-q-k===1)k++;const rest=todas.slice(q,q+k);q+=k;FIG.push(sticky(m===2?'R':'L',fix,rest.map(h=>`<div class="sci">${h}</div>`),esc(p.titulo)));}
    n++;
  }
  app.innerHTML=`<div class="det">${hero(p,p.breve)}
  ${ficha([['Disciplina',esc(p.detalle)],['Rol','[Tu rol en el proyecto]',1],['Año','[Año]',1],['Entregables','Afiches, catálogo, flyers, estampillas, merchandising']])}
  ${s.map((x,k)=>{const fr=x.p.replace(/\n+/g,' ').match(/[^.!?]+[.!?]+(\s|$)/g)||[x.p];const d=fr[0].trim(),r=x.p.replace(/\n+/g,' ').slice(fr[0].length).trim();const F=['flor','trebol','sol','ondas'][k%4];return `<section class="d-sec v${k%4}" data-v="${k%4}"><h2>${esc(x.h)}</h2><div class="tx"><p class="dest">${d.split(' ').map(w=>`<span class="w">${esc(w)}</span>`).join(' ')}</p>${r?`<p class="rest">${esc(r)}</p>`:''}</div><i class="f ${F} deco" data-k="${k}" aria-hidden="true"></i></section>${FIG[k]||''}`}).join('')}
    <section class="gal" aria-label="Galería">${FIG.slice(s.length).join('')}</section>
    ${lugar(p,i)}</div>`;
  scrollTo(0,0);revelar();sigPos();
}

/* ---------- Detalle multimedial (contenido real del portfolio) ---------- */
const PROTO='https://www.figma.com/proto/XYeY8g00IWMAOTtbERhEFe/TP-2---Prototipo?node-id=37-215&viewport=357%2C325%2C0.06&t=3IKKrg5zb5UFkaEu-1&scaling=scale-down&content-scaling=fixed&page-id=37%3A214&starting-point-node-id=37%3A215&show-proto-sidebar=1';
const H10=['Visibilidad del estado del sistema','Correspondencia entre el sistema y el mundo real','Control y libertad del usuario','Consistencia y estándares','Prevención de errores','Reconocimiento antes que recuerdo','Flexibilidad y eficiencia de uso','Estética y diseño minimalista','Ayuda a reconocer y recuperarse de errores','Ayuda y documentación'];
const heu=a=>a.map((t,k)=>[H10[k],t]);
const DATA={
neverland:{
 anio:'2026',tipo:'Rediseño de app',tags:['App','Celular','Canjeo de puntos'],rol:'Diseño UX/UI',disp:'Celular',
 lead:'Análisis y rediseño de una app de canje de puntos, enfocado en claridad y accesibilidad.',
 desc:'Una app de fidelización más intuitiva, clara y accesible.\n\nEste proyecto consistió en el análisis y rediseño de una aplicación para Neverland. A partir de un análisis de usabilidad, se identificaron oportunidades de mejora y se optimizó la interfaz y la navegación.',
 bench:{intro:'Comparativa y análisis de aplicaciones similares, se analizaron 3 aplicaciones.',ref:[['App YPF','nev/ypf.webp','Es una plataforma digital que permite a los usuarios gestionar pagos, acceder a beneficios y participar del programa de fidelización ServiClub.'],['McDonald\'s','nev/mcd.webp','Permite realizar pedidos desde el celular, acceder a promociones y participar en el programa de fidelización MyMcDonald\'s Rewards.'],['Santander SuperClub','nev/san.webp','Es el programa de beneficios y puntos del Banco Santander, accesible desde la app oficial del banco. Los usuarios acumulan puntos automáticamente a través del consumo con sus tarjetas.']],
  concl:'El análisis de App YPF, McDonald\'s y Santander SuperClub permite identificar algunos patrones comunes en las aplicaciones que canjean puntos.',
  cards:[['El saldo está siempre visible y con jerarquía clara','A partir del análisis comparativo entre YPF Serviclub, McDonald\'s y Santander SuperClub, se puede observar que las tres aplicaciones comparten una serie de patrones consolidados en el mercado para los sistemas de acumulación y canje de puntos.'],['Los ítems sin saldo se bloquean antes de interactuar','Los ítems inaccesibles por saldo insuficiente se bloquean visualmente antes de que el usuario intente interactuar con ellos.'],['El historial siempre a mano','El historial de movimientos es accesible en cualquier momento desde la navegación principal. Estos elementos funcionan como estándares implícitos que el usuario ya conoce y espera encontrar en cualquier app de este tipo.']]},
 heu:{intro:'Análisis heurístico del flujo principal. Las pantallas analizadas incluyen la pantalla de inicio y todo el flujo de navegación asociado a estas pantallas.',items:heu([
  'Se identificó que el saldo de puntos tenía baja jerarquía visual y que el título "Canjeá tus puntos" generaba una expectativa incorrecta sobre la operación. En el rediseño, el saldo aparece destacado en el header global y cada pantalla comunica claramente el estado de la acción en curso.',
  'El título original describía la acción opuesta a lo que realmente ocurría en la pantalla. En el rediseño se utilizan términos familiares y precisos que reflejan exactamente lo que el usuario está haciendo.',
  'Se detectó que el botón para cerrar la ventana emergente era demasiado pequeño y que no existía forma de deshacer una acción una vez ejecutada. En el rediseño se amplió el área táctil de los controles y se incorporó una pantalla de confirmación previa al canje.',
  'Los botones "Historial" y "Volver" tenían el mismo tratamiento visual, sugiriendo que realizaban acciones de igual importancia. En el rediseño se diferencia el botón primario (relleno naranja) del secundario (solo borde), estableciendo una jerarquía visual clara.',
  'Todos los ítems del catálogo se veían igual independientemente del saldo disponible, lo que permitía que el usuario llegara hasta la ventana de confirmación para recién enterarse de que no podía completar el canje. En el rediseño los ítems inaccesibles aparecen bloqueados visualmente desde el catálogo.',
  'El título incorrecto de la pantalla y la ausencia del saldo global obligaban al usuario a razonar sobre qué estaba haciendo y recordar cuántos puntos tenía. En el rediseño la información clave está siempre visible y cada pantalla se explica por sí misma sin exigir memoria al usuario.',
  'El historial solo era accesible desde la pantalla de éxito post-acreditación, obligando al usuario a completar una acción para poder consultar sus movimientos. En el rediseño el historial tiene acceso directo desde la barra de navegación inferior, disponible en cualquier momento.',
  'Las pantallas de la interfaz original presentaban una jerarquía visual ordenada con íconos y nombres de actividad, lo cual se mantuvo como punto de partida positivo. En el rediseño se reforzó esta claridad eliminando información redundante y priorizando los datos más relevantes para el usuario.',
  'El mensaje de error original era específico y comprensible, lo que se tomó como una fortaleza a mantener. En el rediseño se amplió este criterio a todos los estados de error de la app.',
  'No existía ningún texto de ayuda que explicara al usuario cómo funciona el sistema de puntos, cuánto valen o dónde se pueden usar. En el rediseño se incorporó un onboarding de 3 slides que introduce el sistema al usuario la primera vez que ingresa, reduciendo la curva de aprendizaje desde el inicio.'])},
 flows:{intro:'Tres vistas del recorrido: los pasos mínimos, todas las decisiones posibles y las pantallas en orden.',items:[['Task flow','Los pasos mínimos que hace el usuario para completar cada tarea.','nev/flow-task.webp','Task flow de Neverland'],['User flow','Todas las decisiones y caminos posibles dentro de la app.','nev/flow-user.webp','User flow de Neverland'],['Wireflow','Las pantallas en orden, con el elemento que se toca en cada paso.','nev/flow-wire.webp','Wireflow de Neverland: las pantallas del recorrido','wire']]},
 diseno:{intro:'Prototipo final de la interfaz en contexto.',img:'nev/poster.webp',alt:'Neverland en un celular',wide:1,primero:1,vert:1,video:'nev/video.mp4',gal:['nev/mk1.webp','nev/mk2.webp','nev/mk3.webp','nev/mk4.webp','nev/mk5.webp']},
 uikit:{intro:'El UI Kit define los elementos visuales y de interacción de la app para mantener claridad y consistencia en la experiencia. Incluye paleta cromática, tipografías, íconos, botones, inputs, cards, gamificación y personaje.',img:'nev/uikit.webp',alt:'UI Kit de Neverland',plain:1}},
tinta:{
 anio:'2026',tipo:'App de lectura',tags:['App de lectura','Tablet','Personalización'],rol:'Diseño UX/UI',disp:'Tablet',
 lead:'Lectura digital clara, intuitiva y centrada en el contenido.',
 desc:'Una experiencia de lectura clara, intuitiva y centrada en el contenido.\n\nEste proyecto consiste en el diseño de una aplicación de lectura digital para tablet.',
 bench:{intro:'En esta etapa se realizó un análisis comparativo de otras interfaces para comprender las soluciones existentes, identificar oportunidades de mejora y detectar buenas prácticas aplicables al desarrollo de la propuesta.',ref:[['Amazon Kindle','tin/kindle.webp','Aplicación de lectura digital centrada en el acceso a un amplio catálogo de libros, que incorpora la posibilidad de leer contenidos adquiridos en Amazon.'],['Apple Books','tin/apple.webp','Aplicación de lectura digital integrada al ecosistema Apple, que permite comprar, organizar y leer libros con una experiencia centrada en el contenido.'],['Kobo Books','tin/kobo.webp','Aplicación de lectura digital que combina compra y lectura de libros, destacándose por sus opciones de personalización y estadísticas de lectura.']],concl:'Seis aprendizajes del análisis comparativo que guiaron el diseño.',cards:[['El vocabulario claro reduce la fricción','Hay que evitar etiquetas ambiguas y priorizar verbos de acción claros. El sistema debe comunicar su estado y sus opciones de forma transparente en todo momento.'],['Diseño limpio y jerarquía visual clara','Los elementos primarios dominan la pantalla y los secundarios se mantienen accesibles sin competir con la acción principal.'],['Navegación simple y orientada a la acción','La navegación debe tener opciones bien diferenciadas y reflejar claramente las secciones que el usuario va a usar con más frecuencia.'],['Onboarding orientado a la lectura','Un onboarding breve de preferencias y uno para los gestos de lectura permite diferenciar la app y mejorar la experiencia desde el primer uso.'],['El progreso visible sostiene el hábito','Incorporar el progreso tanto en la lectura como en la biblioteca facilita la continuidad y refuerza el hábito de leer.'],['La accesibilidad como parte del diseño','Las opciones de personalización de lectura deben estar disponibles de forma sencilla y sutil dentro de la vista de lectura.']]},
 heu:{intro:'Durante el proceso de diseño se evaluó la interfaz aplicando los principios heurísticos de Nielsen, priorizando aquellos más críticos para una app de lectura digital.',items:heu([
  'La barra de progreso en la vista de lectura, el indicador de página actual y los pasos del onboarding garantizan que el usuario siempre sepa dónde está dentro de la experiencia.',
  'La interfaz utiliza lenguaje natural y cercano, evitando tecnicismos. Términos como "Comenzar a leer", "Mi biblioteca" y "Recomendado para vos" resultan familiares para cualquier tipo de usuario.',
  'El usuario puede omitir el onboarding, volver atrás desde la pantalla de éxito de compra y modificar sus preferencias de notificación desde el perfil en cualquier momento.',
  'La interfaz mantiene coherencia visual en tipografía, colores y componentes a lo largo de todas las pantallas. Los botones, cards y popovers respetan el mismo patrón de diseño.',
  'Se incorporaron mensajes contextuales al tocar "Omitir" en el onboarding, una pantalla de error para códigos incorrectos y validación en tiempo real en el formulario de registro.',
  'Los libros se muestran siempre con portada, título, autor y género. El índice de capítulos está siempre accesible desde la vista de lectura, reduciendo la carga cognitiva.',
  'La barra de búsqueda permite encontrar libros rápidamente y la barra de progreso permite saltar a cualquier página con un deslizamiento, facilitando tanto a usuarios nuevos como frecuentes.',
  'Cada pantalla muestra únicamente la información necesaria. La paleta sobria, la tipografía jerarquizada y los espacios en blanco generosos refuerzan una experiencia de lectura sin distracciones.',
  'Se diseñaron mensajes de error claros y específicos, como el aviso de código incorrecto, indicando al usuario qué salió mal y cómo puede resolverlo.',
  'Los tooltips educativos al ingresar a la vista de lectura por primera vez y el tutorial de gestos de tres pasos cubren las interacciones principales sin necesidad de ayuda externa.'])},
 flows:{intro:'Se definió el flujo de navegación para organizar el recorrido del usuario dentro de la interfaz, estableciendo la secuencia de acciones y la relación entre las diferentes pantallas o secciones.',items:[['Task flow','Los pasos mínimos que hace el usuario para completar cada tarea.','tin/flow-task.webp','Task flow de Tinta'],['User flow','Todas las decisiones y caminos posibles dentro de la app.','tin/flow-user.webp','User flow de Tinta'],['Wireflow','Las pantallas en orden.','tin/wireflow.webp','Wireflow de Tinta','wire']]},
 diseno:{intro:'Prototipo final de la interfaz en contexto.',img:'tin/poster.webp',alt:'Tinta en una tablet',wide:1,primero:1,video:'tin/video.mp4',gal:['tin/mk1.webp','tin/mk2.webp','tin/mk3.webp','tin/mk4.webp','tin/mk5.webp','tin/mk6.webp','tin/mk7.webp']},
 pruebas:{conclusion:'Los resultados del test mostraron una efectividad del 100% en las tres tareas. La eficiencia fue buena en general, con la mayoría resolviendo cada tarea en menos de 2 minutos. En cuanto a la satisfacción, las tareas 1 y 2 fueron bien recibidas, mientras que la tarea 3 presentó mayor dificultad.',tareas:[['Tarea 01: Registro y personalización',[['Efectividad',[['Sí',100]]],['Eficiencia',[['Menos de 1 min',60],['1-2 min',40]]],['Satisfacción',[['Muy fácil',80],['Fácil',20]]]]],['Tarea 02: Búsqueda y compra de un libro',[['Efectividad',[['Sí',100]]],['Eficiencia',[['Menos de 1 min',40],['1-2 min',40],['2-3 min',20]]],['Satisfacción',[['Muy fácil',60],['Fácil',40]]]]],['Tarea 03: Personalización de la pantalla de lectura',[['Efectividad',[['Sí',100]]],['Eficiencia',[['Menos de 1 min',60],['1-2 min',40]]],['Satisfacción',[['Muy fácil',60],['Fácil',20],['Intermedia',20]]]]]]},
 mejoras:[['Tick de confirmación en el registro','Se agregó un indicador visual de tick en los campos del formulario de registro para confirmar en tiempo real que los datos ingresados son válidos.','tin/m1.webp','tin/m2.webp'],['Pantalla de error','Se diseñó una pantalla de error específica para cuando el usuario ingresa mal el mail o la contraseña.','tin/m3.webp','tin/m4.webp'],['Tono','Se actualizó la descripción del género Ficción por una más breve, mejorando la consistencia con el tono del resto de las cards.','tin/m5.webp','tin/m6.webp'],['Información accesible','Se sumó un texto aclaratorio debajo de las opciones de notificación indicando que pueden modificarse en cualquier momento desde el perfil.','tin/m7.webp','tin/m8.webp'],['Botón "Finalizar"','Se reemplazó "Siguiente" en la última pantalla del onboarding por "Finalizar", indicando que es el último paso.','tin/m7.webp','tin/m8.webp'],['Barra de progreso','En "Seguí con tu lectura" se agregó una barra de progreso para ver cuánto falta de cada libro sin abrirlo.','tin/m9.webp','tin/m10.webp'],['Precio en el botón','Se reemplazó "Obtener" por el precio real del libro ($30.000) para que el usuario sepa el costo antes de confirmar.','tin/m11.webp','tin/m12.webp'],['Botón de atrás','Se incorporó un botón de atrás en la pantalla de éxito para volver a explorar la app.','tin/m13.webp','tin/m14.webp'],['Pantalla de éxito más simple','Se eliminó el monto de la pantalla de éxito para enfocarla en la confirmación positiva.','tin/m13.webp','tin/m14.webp'],['Indicador de página','Se sumó el indicador de página actual en la vista de lectura.','tin/m15.webp','tin/m16.webp'],['Círculo indicador','Se agregó un círculo sobre la zona central en el tooltip de lectura, señalando el área que hay que tocar para acceder al menú.','tin/m17.webp','tin/m18.webp']],
 uikit:{intro:'El UI Kit define los elementos visuales y de interacción de la app para mantener claridad y consistencia en la experiencia.',img:'tin/uikit.webp',alt:'UI Kit de Tinta',tall:1}},
wino:{
 anio:'2026',tipo:'Sistema de gestión de pedidos en bar',tags:['Sistema de gestión de pedidos','POS - Tablet','Procesos'],rol:'Diseño UX/UI',disp:'Tablet',
 lead:'Pedidos rápidos y sin errores para meseros y cocina.',
 desc:'Una interfaz para tablet que agiliza los pedidos en una vinería.\n\nEste proyecto consiste en el diseño de una interfaz digital para la gestión de pedidos, considerando las necesidades operativas de los meseros y de cocina. Se priorizó la claridad de la información, la rapidez de interacción y la reducción de errores.',
 bench:{intro:'En esta etapa se realizó un análisis comparativo de otras interfaces para comprender las soluciones existentes, identificar oportunidades de mejora y detectar buenas prácticas aplicables al desarrollo de la propuesta.',ref:[['Rústica Pastelería','win/rustica.webp','Cafetería y pastelería dentro de la universidad UADE. Tiene servicio para llevar, por lo que no asignan mesas, solo se pide y se retira.'],['La Cantina','win/cantina.webp','Bar de la universidad UADE: cafetería, snacks, almuerzos y cenas, pastelería. No asignan mesas, simplemente se pide y se retira.'],['San Miguel','win/sanmiguel.webp','Confitería en Recoleta, ofrece desayuno, merienda y platos para almorzar y cenar. Cuenta con mesas adentro y afuera del local.']],concl:'Cinco aprendizajes que guiaron el diseño de la interfaz.',cards:[['Claridad visual y jerarquía de la información','Una interfaz para meseros debe permitir identificar de un vistazo qué acción corresponde a cada momento del servicio.'],['Vocabulario adaptado al rol','Un vocabulario simple, directo y propio del lenguaje gastronómico, para que cualquier operador comprenda las acciones sin capacitación extensa.'],['Indicación del estado del proceso','La interfaz debe mostrar en todo momento el estado de cada pedido y del salón en general.'],['El pago como referencia positiva','Priorizar la simplicidad y la confirmación clara al diseñar el proceso de pago.'],['Fluidez operativa y cantidad de pasos','En un entorno de alta demanda, reducir la fricción y minimizar los pasos para registrar y cerrar un pedido es prioritario.']]},
 heu:{intro:'Durante el proceso de diseño se evaluó la interfaz aplicando los principios heurísticos de Nielsen, priorizando aquellos más críticos para una interfaz de pedidos.',items:heu([
  'El mapa del salón muestra en todo momento el estado de cada mesa mediante colores diferenciados, y el panel lateral actualiza el resumen del pedido en tiempo real.',
  'La interfaz utiliza terminología propia del rubro gastronómico como "comanda" y "cuenta", y representa el salón visualmente tal como se vería desde la barra.',
  'El encargado puede modificar o eliminar ítems del pedido antes de confirmar, y cada pantalla cuenta con un botón de cancelar o volver claramente visible.',
  'Los colores, la ubicación de los botones y la barra superior se mantienen iguales en todas las pantallas, de modo que no hace falta reaprender la lógica del sistema.',
  'Las mesas ocupadas se diferencian visualmente de las libres para evitar abrirlas por error, y el sistema calcula automáticamente el monto restante en el pago dividido.',
  'Los productos se muestran con imagen y nombre, el resumen del pedido permanece visible mientras se seleccionan ítems, y el mapa muestra el estado del salón de un vistazo.',
  'Las acciones más frecuentes, como agregar un producto o abrir una mesa, requieren un solo toque, y juntar mesas o dividir la cuenta están disponibles en el flujo principal.',
  'Cada pantalla muestra únicamente la información necesaria para la tarea en curso, con una paleta reducida donde cada color cumple una función específica.',
  'El flujo es lo suficientemente intuitivo para operar sin documentación y, en momentos críticos como el pago por QR, el sistema muestra los pasos en lenguaje claro.',
  'El flujo general de la app es lo suficientemente intuitivo como para que un usuario entrenado pueda operar sin documentación.'])},
 flows:{intro:'Se definió el flujo de navegación para organizar el recorrido del usuario dentro de la interfaz, estableciendo la secuencia de acciones y la relación entre las diferentes pantallas o secciones.',items:[['Task flow','Los pasos mínimos que hace el usuario para completar cada tarea.','win/flow-task.webp','Task flow de Wino'],['User flow','Todas las decisiones y caminos posibles dentro de la app.','win/flow-user.webp','User flow de Wino'],['Wireflow','Las pantallas del encargado, la cocina y la barra.','win/wireflow.webp','Wireflow de Wino','wire']]},
 diseno:{intro:'Prototipo final de la interfaz en contexto.',img:'win/poster.webp',alt:'Wino en una tablet',wide:1,primero:1,video:'win/video.mp4',gal:['win/mk1.webp','win/mk2.webp','win/mk3.webp','win/mk4.webp','win/mk5.webp','win/mk6.webp','win/mk7.webp','win/mk8.webp']},
 pruebas:{conclusion:'Los resultados del test mostraron una efectividad del 100% en las tres tareas. En cuanto a la eficiencia, la mayoría resolvió cada tarea en menos de un minuto. Las tareas 1 y 2 fueron las mejor valoradas, mientras que la tarea 3 presentó un poco más de dificultad.',tareas:[['Tarea 01: Unificar mesas',[['¿Lograste unificar ambas mesas en una única comanda?',[['Sí',100]]],['¿Cuánto tiempo te tomó encontrar y usar la función?',[['Menos de 1 min',80],['1-2 min',20]]],['¿Qué tan sencilla fue la unificación?',[['Muy fácil',80],['Fácil',20]]]]],['Tarea 02: Cargar y gestionar el pedido',[['¿Registraste todo y actualizaste su estado hasta servirlo?',[['Sí',100]]],['¿Cuánto tiempo te tomó?',[['Menos de 1 min',60],['1-2 min',20],['2-3 min',20]]],['¿Qué tan clara y cómoda fue la gestión?',[['Muy fácil',60],['Fácil',40]]]]],['Tarea 03: Dividir y cerrar la cuenta',[['¿Registraste el pago en efectivo y dividiste el resto entre tarjeta y Mercado Pago?',[['Sí',100]]],['¿Cuánto tiempo te tomó el cobro y cierre?',[['Menos de 1 min',80],['1-2 min',20]]],['¿Qué tan sencillo fue gestionar los pagos?',[['Muy fácil',40],['Fácil',40],['Intermedia',20]]]]]]},
 leyes:[['Ley de Hick','El mapa de mesas organiza las mesas por color y estado, reduciendo el tiempo de búsqueda. La selección de productos está dividida por categorías, de modo que el encargado nunca ve toda la carta al mismo tiempo.'],['Ley de Fitts','Las tarjetas de producto son grandes, con imagen y nombre visible, aptas para uso táctil. El botón de acción principal está siempre abajo a la derecha, zona de fácil acceso en una tablet horizontal. El teclado numérico usa teclas grandes con buena separación.'],['Ley de Jakob','El layout de resumen del pedido + productos sigue el patrón de los sistemas POS conocidos. El teclado numérico sigue el patrón del teclado telefónico, y el flujo de pago replica apps como Mercado Pago.'],['Ley de Miller','El mapa del salón agrupa las mesas por zona, evitando procesar las 15 mesas como una lista lineal. El resumen del pedido muestra los ítems ya seleccionados de forma persistente.']],
 mejoras:[['Teclado numérico del PIN','Se cambió el teclado numérico del PIN porque tenía íconos de función poco obvia y no era consistente con el teclado del número de comensales.','win/m2.webp','win/m3.webp'],['Pantalla de error del PIN','Se diseñó una pantalla de error específica para cuando el PIN es incorrecto.','win/m2.webp','win/m5.webp'],['Ícono de ayuda','A partir del análisis heurístico y los testeos, se agregó un tooltip en la apertura de mesas con un breve instructivo.','win/m7.webp','win/m8.webp'],['Pantalla de error de comensales','Se diseñó una pantalla de error para cuando se ingresa un número inválido de comensales.','win/m10.webp','win/m11.webp'],['Disponibilidad de productos','Se muestra cómo se ve un producto no disponible, para evitar confusiones al cargar un pedido.','win/m13.webp','win/m15.webp'],['Botón','Se reemplazó el botón principal por el botón secundario.','win/m12.webp','win/m14.webp']],
 uikit:{intro:'El UI Kit define los elementos visuales y de interacción de la app para mantener claridad y consistencia en la experiencia.',img:'win/uikit.webp',alt:'UI Kit de Wino',tall:1,plain:1}}
,atlas:{
"anio": "2026",
"tipo": "Streaming en TV",
"tags": [
"Streaming",
"Televisión",
"Joystick"
],
"rol": "Diseño UX/UI",
"disp": "Televisión",
"lead": "Streaming para pantallas grandes, pensado para el control remoto.",
"desc": "Una plataforma de streaming pensada para el control remoto.\n\nEste proyecto consiste en el diseño de una interfaz para una plataforma de streaming destinada a televisores, considerando las particularidades de interacción en pantallas de gran formato y la navegación mediante control remoto.",
"bench": {
"intro": "En esta etapa se realizó un análisis comparativo de otras interfaces para comprender las soluciones existentes, identificar oportunidades de mejora y detectar buenas prácticas aplicables al desarrollo de la propuesta.",
"ref": [
[
"Pluto TV",
"atl/pluto.webp",
"Plataforma de streaming gratuita que combina canales de televisión en vivo con contenido on demand. Su propuesta busca replicar la experiencia de la televisión tradicional."
],
[
"Amazon Prime Video",
"atl/prime.webp",
"Servicio de streaming por suscripción que ofrece películas, series, documentales y producciones originales, cuenta con un catálogo extenso."
],
[
"Rocky Mountain Channel",
"atl/rocky.webp",
"Plataforma especializada en contenido relacionado con actividades al aire libre, naturaleza, viajes y aventura. Su catálogo está orientado a usuarios interesados en la exploración de destinos, deportes outdoor y el turismo."
]
],
"concl": "Cinco aprendizajes que guiaron el diseño de la interfaz de TV.",
"cards": [
[
"Densidad de información",
"Usar un hero destacado en la parte superior del home ayuda a jerarquizar la cantidad de elementos visibles simultáneamente. Cada pantalla debe tener un punto focal claro."
],
[
"El estado de foco",
"Diseñar un estado de foco fuerte y consistente para todos los componentes interactivos."
],
[
"Consistencia en las miniaturas",
"Definir un solo formato de miniatura y mantenerlo consistente en toda la interfaz, teniendo en cuenta algunos cambios de formato en carruseles."
],
[
"Vocabulario familiar y estándar",
"Usar vocabulario estandarizado en navegación y acciones. Evitar nombres creativos o ambiguos en los menús principales y priorizar la claridad por sobre la originalidad."
],
[
"Navegación lateral",
"Un menú lateral que colapsado muestre al menos los íconos de cada sección. Al expandirse con el direccional izquierdo, se despliegan íconos + etiquetas."
]
]
},
"heu": {
"intro": "Durante el proceso de diseño se evaluó la interfaz aplicando los principios heurísticos de Nielsen, priorizando aquellos más críticos para una interfaz de streaming.",
"items": heu(["La interfaz mantiene al usuario informada en todo momento: la barra de progreso en el reproductor indica el tiempo transcurrido y restante, y el panel de configuración muestra el idioma y tamaño de subtítulos activos de forma visible.", "Atlas usa un lenguaje cercano y familiar: \"¿Quién está viendo?\", categorías geográficas como Europa o Japón, y listas con nombres propios creados por el usuario. Todo el vocabulario refleja cómo las personas hablan de los viajes en su vida cotidiana.", "Cada pantalla secundaria incluye un botón \"Atrás\" en la esquina superior izquierda, y todos los modales tienen una opción de Cancelar visible, permitiendo al usuario salir de cualquier acción sin consecuencias.", "La interfaz respeta las convenciones del mercado de streaming: carruseles horizontales, hero banner, avatares de perfil circulares y reproductor full-screen con controles auto-hide, siguiendo el modelo mental que los usuarios ya tienen de plataformas como Netflix o Prime Video.", "Se agregaron medidas preventivas en los flujos más sensibles: validación en tiempo real en el campo de mail, campo de nombre marcado como obligatorio en la creación de perfil, y descripciones de cada clasificación de contenido para que el usuario elija con información antes de confirmar.", "Las categorías siempre tienen su etiqueta visible sobre el carrusel, la vista de detalle reúne toda la información del contenido en una sola pantalla, y el buscador ofrece sugerencias de destinos para que el usuario reconozca sin tener que recordar.", "El botón \"Reproducir\" tiene el foco por defecto al entrar al detalle del contenido, permitiendo iniciar la reproducción en un solo click. La opción de guardar en lista está disponible directamente desde esa misma pantalla, sin necesidad de salir.", "La apertura de la app es solo logo sobre fondo oscuro. El reproductor en reposo muestra únicamente el video, sin elementos que distraigan. Los modales son compactos y con la información mínima necesaria para completar la acción.", "Se diseñaron mensajes de error claros y específicos: el aviso de mail inválido indica exactamente qué salió mal y cómo resolverlo, y el modal de confirmación antes de eliminar del historial permite al usuario cancelar si actuó por error.", "Cada tipo de perfil incluye una descripción breve de qué contenido permite ver, las clasificaciones de edad explican qué incluye cada nivel, y la función de reproducción compartida muestra un texto explicativo la primera vez que el usuario la encuentra. Además se incorporó una sección de Ayuda accesible desde el menú lateral."])
},
"flows": {
"intro": "Se definió el flujo de navegación para organizar el recorrido del usuario dentro de la interfaz, estableciendo la secuencia de acciones y la relación entre las diferentes pantallas o secciones.",
"items": [
[
"Task flow",
"Los pasos mínimos que hace el usuario para completar cada tarea.",
"atl/flow-task.webp",
"Task flow de Atlas"
],
[
"User flow",
"Todas las decisiones y caminos posibles dentro de la app.",
"atl/flow-user.webp",
"User flow de Atlas"
],
[
"Wireflow",
"Las cuatro metas del usuario, pantalla por pantalla.",
"atl/wireflow.webp",
"Wireflow de Atlas",
"wire"
]
]
},
"diseno": {
"intro": "Prototipo final de la interfaz en contexto.",
"img": "atl/poster.webp",
"video": "atl/video.mp4",
"alt": "Atlas en un televisor",
"wide": 1,
"primero": 1,
"gal": ["atl/mk1.webp","atl/mk2.webp","atl/mk3.webp","atl/mk4.webp","atl/mk5.webp","atl/mk6.webp","atl/mk7.webp","atl/mk8.webp","atl/mk9.webp","atl/mk10.webp"]
},
"pruebas": {
"conclusion": "Los resultados del test mostraron una efectividad del 100% en las cuatro tareas. En cuanto a la eficiencia, la mayoría resolvió cada tarea entre 1 y 2 minutos. Las tareas 1 y 4 fueron las mejor valoradas, mientras que la 2 y la 3 presentaron un poco más de dificultad.",
"tareas": [
[
"Tarea 01: Explorar y reproducir contenido",
[
[
"¿Lograste reproducir un episodio y ajustar el idioma y los subtítulos?",
[
[
"Sí",
100
]
]
],
[
"¿Cuánto tiempo te tomó?",
[
[
"Menos de 1 min",
80
],
[
"1-2 min",
20
]
]
],
[
"¿Qué tan cómodo fue navegar con el control remoto?",
[
[
"Muy fácil",
80
],
[
"Fácil",
20
]
]
]
]
],
[
"Tarea 02: Crear perfil, cambiar usuario y buscar contenido",
[
[
"¿Lograste crear el perfil con restricciones, cambiar de perfil y encontrar una serie sobre Japón?",
[
[
"Sí",
100
]
]
],
[
"¿Cuánto tiempo te tomó?",
[
[
"Menos de 1 min",
60
],
[
"1-2 min",
20
],
[
"2-3 min",
20
]
]
],
[
"¿Qué tan sencillo fue configurar el perfil y usar el buscador?",
[
[
"Muy fácil",
60
],
[
"Fácil",
40
]
]
]
]
],
[
"Tarea 03: Crear lista compartida e iniciar sesión conjunta",
[
[
"¿Lograste crear la lista colaborativa, compartirla e iniciar una sesión compartida?",
[
[
"Sí",
100
]
]
],
[
"¿Cuánto tiempo te tomó?",
[
[
"Menos de 1 min",
80
],
[
"1-2 min",
20
]
]
],
[
"¿Qué tan intuitivo fue armar una lista con otra persona?",
[
[
"Muy fácil",
40
],
[
"Fácil",
40
],
[
"Intermedia",
20
]
]
]
]
],
[
"Tarea 04: Gestionar el historial",
[
[
"¿Lograste acceder al historial y eliminar contenido?",
[
[
"Sí",
100
]
]
],
[
"¿Cuánto tiempo te tomó?",
[
[
"Menos de 1 min",
100
]
]
],
[
"¿Qué tan fácil fue gestionar el historial?",
[
[
"Muy fácil",
80
],
[
"Fácil",
20
]
]
]
]
]
]
},
"leyes": [
[
"Ley de Hick",
"Solo hay 3 perfiles + el botón de agregar nuevo: el usuario decide rápido sin sobrecarga. Las opciones de configuración están agrupadas en cuatro categorías (Audio, Subtítulos, Tamaño, Estilos) en vez de listarse juntas."
],
[
"Ley de Fitts",
"El botón \"Reproducir\" es el CTA principal y tiene el foco por defecto. Las teclas del teclado numérico son grandes y están bien separadas, reduciendo el riesgo de elegir el número equivocado con el D-pad. Los avatares de perfil son grandes y están centrados."
],
[
"Ley de Jakob",
"La pantalla \"¿Quién está viendo?\" con avatares circulares y el patrón de hero banner + carruseles horizontales siguen los estándares de la industria del streaming: el usuario transfiere su modelo mental desde otras plataformas."
],
[
"Ley de Miller",
"Cuatro categorías de configuración (Audio, Subtítulos, Tamaño, Estilos) y cinco opciones de clasificación (Todos, 7+, 10+, 13+, 16+): el usuario puede retenerlas todas en su memoria de trabajo mientras decide."
]
],
"mejoras": [
[
"Lenguaje: PIN de acceso",
"El término \"código parental\" resultaba técnico y ajeno al lenguaje cotidiano. Se reemplazó por \"Crear PIN de acceso\", una expresión más natural y directa.",
"atl/mantes.webp",
"atl/m2.webp"
],
[
"Lenguaje: amigos",
"El campo decía \"Agregá los mails de los colaboradores\", un término más propio de herramientas de trabajo. Ahora dice \"Agregá a tus amigos\", más cercano y acorde al contexto.",
"atl/m3.webp",
"atl/m4.webp"
],
[
"Botón de salida",
"La pantalla de creación del PIN no tenía salida visible. Si el usuario llegaba por error, quedaba atrapado sin poder cancelar la acción.",
"atl/mantes.webp",
"atl/m2.webp"
],
[
"Campos obligatorios",
"El formulario de creación de perfil no indicaba cuáles campos eran requeridos. Se agregó un asterisco y una etiqueta de \"obligatorio\" junto al campo.",
"atl/m5.webp",
"atl/m6.webp"
],
[
"Mensaje de error",
"Se diseñó un mensaje de error claro que aparece debajo del campo e indica el problema.",
"atl/mantes.webp",
"atl/m7.webp"
]
],
"uikit": {
"intro": "Design System organizado en cuatro partes: Foundations (color, tipografía, grilla, íconos, glow), Componentes (átomos, moléculas y organismos), Plantillas y Guidelines (foco, voz y tono).",
"tabs": [["Foundations",["foundations-1","foundations-2","foundations-3","foundations-4","foundations-5"]],["Componentes",["componentes-1","componentes-2","componentes-3","componentes-4"]],["Plantillas",["plantillas-1","plantillas-2","plantillas-3","plantillas-4"]],["Guidelines",["guidelines-1","guidelines-2"]]]
}
}
};
const sec=(id,n,t,body,intro)=>`<section class="bloque" id="${id}"><div class="ey">${n} · ${t}</div>${intro?`<p class="intro">${esc(intro)}</p>`:''}${body}</section>`;
const pendBox=(t,c)=>`<div class="ph" style="--c:${c||'var(--rosa)'}">${esc(t)}: se suma en el próximo paso</div>`;
const vec=(slug,im)=>{const k=/flow-task/.test(im)?'task':/flow-user/.test(im)?'user':'';return k&&typeof FLOWS!=='undefined'&&FLOWS[slug]?FLOWS[slug][k]:''};
function multimedia(p,i){
  limpiar();
  const D=DATA[p.slug]||DATA.neverland; const secs=[]; let n=0; const N=()=>String(++n).padStart(2,'0');
  const bar=(arr)=>`<div class="bars">${arr.map(([l,v],k)=>`<div class="bar"><span>${esc(l)}</span><i style="--v:${v}%;--c:${['var(--rosa)','var(--menta)','var(--crema)'][k%3]}"></i><b>${v}%</b></div>`).join('')}</div>`;
  // Benchmark
  const B=D.bench;
  secs.push(['benchmark','Benchmark',sec('benchmark',N(),'Benchmark',`<h2>Qué miré antes de diseñar</h2><ul class="refs">${B.ref.map(([t,im,tx],k)=>`<li>${im?`<img src="assets/${im}" alt="Ícono de ${esc(t)}">`:`<span class="ini" style="--c:${['var(--rosa)','var(--menta)','var(--crema)'][k%3]}">${esc(t[0])}</span>`}<div><h3>${esc(t)}</h3><p>${esc(tx)}</p></div></li>`).join('')}</ul>
   <h3 class="sub">Conclusiones</h3><p class="intro">${esc(B.concl)}</p><div class="cards3">${B.cards.map(([t,tx],k)=>`<div class="card" style="--c:${['var(--rosa)','var(--menta)','var(--crema)'][k%3]}"><span class="big">${String(k+1).padStart(2,'0')}</span><h3>${esc(t)}</h3><p>${esc(tx)}</p></div>`).join('')}</div>`,B.intro)]);
  // Heurísticas
  const Hh=D.heu;
  secs.push(['heuristicas','Heurísticas',sec('heuristicas',N(),'Análisis heurístico',`<h2>Análisis heurístico</h2><div class="heu">${Hh.items.map(([t,tx],k)=>`<div class="hf"><button aria-expanded="false" aria-controls="h${k}"><span class="n">${String(k+1).padStart(2,'0')}</span><b>${esc(t)}</b><span class="mas" aria-hidden="true"></span></button><div class="det-h" id="h${k}"><div><div class="g2"><p>${esc(tx)}</p></div></div></div></div>`).join('')}</div>`,Hh.intro)]);
  // Flows
  const F=D.flows;
  let fl='<h2>Flujos de interacción</h2>';
  if(F.items) fl+=F.items.map(([t,d,im,alt,w])=>`<figure class="flujo"><figcaption><h3>${t}</h3><p>${d}</p>${t==='Wireflow'?'':'<span class="pista" aria-hidden="true">Deslizá para recorrerlo →</span>'}</figcaption><div class="lienzo" tabindex="0">${vec(p.slug,im)||`<img class="${/task/.test(im)?"tk":""}${w?" wr":""}" src="assets/${im}" alt="${esc(alt)}" loading="lazy">`}</div></figure>`).join('');
  else{ if(F.pasos)fl+=`<figure class="flujo"><figcaption><h3>Task flow</h3><p>Los pasos mínimos que hace el usuario para completar la tarea.</p></figcaption><ol class="task">${F.pasos.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></figure>`;
    fl+=F.pend.map(t=>`<figure class="flujo">${pendBox(t)}</figure>`).join('');}
  secs.push(['flujo','Flows',sec('flujo',N(),'Flows',fl,F.intro)]);
  // Diseño
  const Di=D.diseno;
  secs.push(['diseno','Interfaz',sec('diseno',N(),'Diseño de interfaz',`<h2>La interfaz en contexto</h2><div class="proto-box">${Di.video?`<video class="tab pv${Di.vert?' vert':''}" src="assets/${Di.video}" poster="assets/${Di.img}" controls muted loop playsinline preload="metadata" aria-label="${esc(Di.alt)}"></video>`:Di.img?`<img class="${Di.wide?'tab':'cel'}" src="assets/${Di.img}" alt="${esc(Di.alt)}">`:pendBox(Di.pend,'var(--menta)')}${Di.gal?`<div class="pgal">${Di.gal.map(u=>`<img src="assets/${u}" alt="${esc(Di.alt)}" loading="lazy">`).join('')}</div>`:''}</div>`,Di.intro)]);
  // Pruebas
  if(D.pruebas) secs.push(['pruebas','Pruebas',sec('pruebas',N(),'Pruebas de usabilidad',`<h2>Qué pasó al probarlo</h2>${D.pruebas.tareas.map(([t,qs])=>`<div class="tarea"><h3>${esc(t)}</h3><div class="qs">${qs.map(([q,a])=>`<div class="q"><p>${esc(q)}</p>${bar(a)}</div>`).join('')}</div></div>`).join('')}<p class="concl">${esc(D.pruebas.conclusion)}</p>`)]);
  if(D.leyes) secs.push(['leyes','Leyes UX',sec('leyes',N(),'Leyes UX',`<h2>Leyes UX aplicadas</h2><div class="cards3 c4">${D.leyes.map(([t,tx],k)=>`<div class="card" style="--c:${['var(--rosa)','var(--menta)','var(--crema)','var(--agua)'][k%4]}"><h3>${esc(t)}</h3><p>${esc(tx)}</p></div>`).join('')}</div>`)]);
  if(D.mejoras) secs.push(['mejoras','Mejoras',sec('mejoras',N(),'Mejoras realizadas',`<h2>Qué cambié después</h2><ul class="mej">${D.mejoras.map(([t,tx,a,b],k)=>`<li><span class="n">${String(k+1).padStart(2,'0')}</span><div><h3>${esc(t)}</h3><p>${esc(tx)}</p>${a&&b?`<div class="ab"><figure><figcaption>Antes</figcaption><img src="assets/${a}" alt="Antes: ${esc(t)}" loading="lazy"></figure><figure><figcaption>Después</figcaption><img src="assets/${b}" alt="Después: ${esc(t)}" loading="lazy"></figure></div>`:''}</div></li>`).join('')}</ul>`,'Cambios del prototipo a partir del análisis heurístico y de las pruebas de usabilidad.')]);
  // UI kit
  const U=D.uikit;
  secs.push(['uikit',U.tabs?'Design System':'UI Kit',sec('uikit',N(),U.tabs?'Design System':'UI Kit',`<h2>Sistema visual</h2>${U.tabs?`<div class="dstabs" role="tablist">${U.tabs.map(([t],k)=>`<button role="tab" class="${k?'':'on'}" data-k="${k}">${esc(t)}</button>`).join('')}</div>${U.tabs.map(([t,ims],k)=>`<div class="dspane" data-k="${k}"${k?' hidden':''}>${ims.map(n=>`<img src="assets/atl/ds-${n}.webp" alt="Design System de Atlas: ${esc(t)}" loading="lazy">`).join('')}</div>`).join('')}`:U.img?`<div class="proto-box${U.plain?' plain':' blk'}"><img class="uik" src="assets/${U.img}" alt="${esc(U.alt)}" loading="lazy"></div>`:pendBox(U.pend,'var(--agua)')}`,U.intro)]);
  if(D.diseno&&D.diseno.primero){const k=secs.findIndex(x=>x[0]==='diseno');if(k>0)secs.unshift(secs.splice(k,1)[0]);secs.forEach((x,m)=>{x[2]=x[2].replace(/(<div class="ey">)\d+/,'$1'+String(m+1).padStart(2,'0'))})}
  app.innerHTML=`<div class="det">${hero(p,D.lead)}
  <section class="d-sec v0" data-v="0"><h2>De qué se trata</h2><div class="tx"><p class="dest">${esc(D.desc.split(/\n\n/)[0]).split(' ').map(w=>`<span class="w">${w}</span>`).join(' ')}</p>${D.desc.split(/\n\n/)[1]?`<p class="rest">${esc(D.desc.split(/\n\n/).slice(1).join(' '))}</p>`:''}</div></section>
  <div class="mm"><nav class="idx" aria-label="En esta página">${secs.map(([id,t],k)=>`<a href="#" data-id="${id}"><i>${String(k+1).padStart(2,'0')}</i>${t}</a>`).join('')}</nav>
  <div class="mm-main">${secs.map(x=>x[2]).join('')}</div></div>${lugar(p,i)}</div>`;
  scrollTo(0,0);revelar();
  $$('video.pv').forEach(v=>{v.muted=true;if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const q=v.play();if(q&&q.catch)q.catch(()=>{})}else v.pause()}),{threshold:.45}).observe(v)}});
  $$('.dstabs button').forEach(b=>b.onclick=()=>{$$('.dstabs button').forEach(x=>x.classList.toggle('on',x===b));$$('.dspane').forEach(p=>p.hidden=p.dataset.k!==b.dataset.k)});
  $$('.hf>button').forEach(b=>b.onclick=()=>{const h=b.parentElement,o=!h.classList.contains('abierta');h.classList.toggle('abierta',o);b.setAttribute('aria-expanded',o)});
  const links=$$('.idx a');
  $$('.mm-main img').forEach(i=>{i.loading='eager'});
  /* scroll suave que recalcula el destino en cada cuadro: las fotos terminan de cargar y la página cambia de alto, así siempre llega */
  const ir=id=>{const el=document.getElementById(id),y0=scrollY,top=()=>el.getBoundingClientRect().top+scrollY-(innerWidth<=900?150:90);
    if(reduce){scrollTo(0,top());return}
    const o={t:0};gsap.to(o,{t:1,duration:1.1,ease:'power3.inOut',overwrite:true,onUpdate:()=>scrollTo(0,y0+(top()-y0)*o.t),onComplete:()=>scrollTo(0,top())})};
  links.forEach(a=>a.onclick=e=>{e.preventDefault();ir(a.dataset.id)});
  /* el ítem activo es la última sección cuyo borde superior ya pasó la cabecera (así al tocar una, queda marcada esa) */
  const bl=$$('.bloque');let raf=0;
  const spy=()=>{raf=0;let on=bl[0];bl.forEach(b=>{if(b.getBoundingClientRect().top<=(innerWidth<=900?170:130))on=b});
    links.forEach(a=>a.classList.toggle('on',a.dataset.id===on.id));
    if(innerWidth<=900){const x=$('.idx a.on'),n=$('.idx');if(x&&n){const t=x.offsetLeft-(n.clientWidth-x.offsetWidth)/2;if(Math.abs(n.scrollLeft-t)>4)n.scrollTo({left:t,behavior:'auto'})}}};
  const onS=()=>{if(!raf)raf=requestAnimationFrame(spy)};
  addEventListener('scroll',onS,{passive:true});spy();
  window.__off=()=>removeEventListener('scroll',onS);
}

/* ---------- Router ---------- */
function ruta(){
  const h=location.hash||'#/proyectos', m=h.match(/^#\/p\/(.+)$/);
  document.documentElement.style.scrollBehavior='auto';
  if(m){const i=PROY.findIndex(p=>p.slug===m[1]);if(i<0)return proyectos();const p=PROY[i];if(p.tipo!=='multimedia'||p.vista){location.replace(HREF(p));return}multimedia(p,i)}
  else proyectos();
  $$('.proto a').forEach(a=>{const t=a.dataset.t;a.classList.toggle('on',t==='proyectos'?!m:(m&&((t==='multi')===(PROY.find(p=>p.slug===m[1])?.tipo==='multimedia'))))});
  ScrollTrigger.refresh();
}
addEventListener('hashchange',ruta);ruta();
})();
