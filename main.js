{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* ===== PARA EDITAR ===== */
// Ponelo en true cuando el sitio esté publicado en Netlify.
// Stickers de cada cara de la foto. l y t: posición (% del ancho de la foto), w: ancho (%), r: giro en grados.
const STICKERS = {
  frente: [ // Diseño Gráfico
    { f: 'chipgrafico',  l: -14, t: 90, w: 42, r: -5 },
    { f: 'disenadora',   l: 46,  t: -7, w: 42, r: 5 },
    { f: 'ai',           l: -12, t: 6,  w: 19, r: -10 },
    { f: 'corazon',      l: 86,  t: 40, w: 25, r: 9 },
    { f: 'insignia',     l: 74,  t: 82, w: 26, r: -8 },
  ],
  dorso: [ // Diseño Multimedial
    { f: 'chipmultimedial', l: -14, t: 91, w: 46, r: 4 },
    { f: 'cursor',          l: 84,  t: -4, w: 22, r: 8 },
    { f: 'ctrlz',           l: -16, t: 5,  w: 39, r: -7 },
    { f: 'estrella',        l: 86,  t: 46, w: 26, r: -6 },
    { f: 'psd',             l: 70,  t: 82, w: 18, r: 10 },
  ],
};

// Proyectos reales (traídos del Framer de Pili). Para sumar uno: copiá un bloque y cambiá los datos
const proyectos = PROY; // datos.js
/* ======================= */

const nombres = { grafico: 'Diseño Gráfico', multimedia: 'Diseño Multimedial', ambos: 'Diseño Gráfico y Multimedial' };

// La foto se da vuelta: con el mouse al pasar por encima, y con un toque o Enter en celular y teclado
const giro = $('#giro');
const dar = si => {
  if (giro.classList.contains('volteada') === si) return;
  giro.classList.toggle('volteada', si); giro.setAttribute('aria-pressed', si);
  if (window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches)
    gsap.fromTo($$('#capa-' + (si ? 'dorso' : 'frente') + ' img'),
      { scale: 1.6, opacity: 0, rotation: (i, el) => +el.dataset.r + 14 },
      { scale: 1, opacity: 1, rotation: (i, el) => +el.dataset.r, duration: .55, delay: 1, stagger: .3, ease: 'power4.out', overwrite: false });
};
// Dos formas de verla: con el mouse (al pasar por encima) y sola (cada tanto, si nadie la toca)
let enHover = false, visible = true, ultimoToque = 0;
const toque = () => { ultimoToque = Date.now(); };
giro.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { enHover = true; toque(); dar(true); } });
giro.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { enHover = false; toque(); dar(false); } });
giro.addEventListener('click', e => { toque(); if (e.pointerType !== 'mouse') dar(!giro.classList.contains('volteada')); });
new IntersectionObserver(([e]) => visible = e.isIntersecting, { threshold: .4 }).observe(giro);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    if (enHover || !visible || document.hidden || giro.matches(':focus-visible') || Date.now() - ultimoToque < 5000) return;
    dar(!giro.classList.contains('volteada'));
  }, 6000);
}

// Anclas: scroll suave hecho a mano (el de CSS se pelea con las secciones fijadas)
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'), t = id.length > 1 && document.querySelector(id);
  if (!t) return;
  e.preventDefault();
  const top = id === '#inicio' ? 0 : t.getBoundingClientRect().top + scrollY - document.querySelector('header').offsetHeight;
  scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}));

addEventListener('keydown', e => e.key === 'Escape' && abrir(false));

// La página siempre arranca arriba, aunque la última vez hayas quedado en otra parte
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (!location.hash) scrollTo(0, 0);
if (window.ScrollTrigger) ScrollTrigger.clearScrollMemory('manual');

const mover = window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;

// Los accesos de Diseño Gráfico / Multimedial eligen el filtro de Proyectos
let setFiltroProy = () => {};

// ---------- Stickers pegados a cada cara de la foto ----------
for (const cara of ['frente', 'dorso']) {
  $('#capa-' + cara).innerHTML = STICKERS[cara].map(p =>
    `<img src="assets/sticker-${p.f}.webp" alt="" style="left:${p.l}%;top:${p.t}%;width:${p.w}%" data-r="${p.r}">`).join('');
}

// Los accesos: el color nace desde donde entra el mouse
$$('.area').forEach(a => a.addEventListener('pointerenter', e => {
  const r = a.getBoundingClientRect();
  a.style.setProperty('--x', (e.clientX - r.left) + 'px');
  a.style.setProperty('--y', (e.clientY - r.top) + 'px');
}));

// ---------- Animaciones (pocas y suaves) ----------
if (mover) {
  gsap.registerPlugin(ScrollTrigger);

  // Entrada
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from('.hero h1', { y: 50, opacity: 0, duration: 1 }, .15)
    .from('.intro > *', { y: 24, opacity: 0, duration: .8, stagger: .1 }, .5)
    .from('.foto', { y: 50, opacity: 0, duration: 1.1 }, .3);

  // Stickers: arrancan solos apenas se abre la página, de a uno
  const stk = gsap.utils.toArray('.capa img');
  gsap.set(stk, { rotation: i => +stk[i].dataset.r });
  const frente = gsap.utils.toArray('#capa-frente img');
  frente.forEach((el, i) => gsap.from(el, { scale: 1.6, rotation: '+=14', opacity: 0, duration: .7, ease: 'power4.out', delay: 1.1 + i * .55 }));

  // Accesos y proyectos aparecen al llegar
  $$('.area').forEach((a, i) => gsap.from(a, { opacity: 0, y: 50, duration: .9, delay: i * .1, ease: 'power3.out', scrollTrigger: { trigger: '.areas', start: 'top 92%', once: true } }));

  // Banda de formas entre los accesos y Proyectos: pasan en cinta, aparecen al llegar y giran con el scroll
  {
    const pista = $('#banda .pista'), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const set = [['Diseño Gráfico', 'flor'], ['Diseño UX/UI', 'sol'], ['Branding', 'trebol'], ['Diseño Multimedial', 'corazon'], ['Redes sociales', 'ondas'], ['Diseño web', 'arco'], ['Identidad visual', 'circulo'], ['Motion', 'ojo']];
    const una = set.map(([t, c], i) => `<span class="fb"><b${i % 2 ? ' class="ln"' : ''}>${t}</b><i class="f ${c}"></i></span>`).join('');
    pista.innerHTML = quieto ? una : una + una;
    if (!quieto) {
      const formas = $$('#banda .f');
      const cinta = gsap.to(pista, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
      ScrollTrigger.create({ trigger: '#banda', start: 'top bottom', end: 'bottom top', onUpdate: s => gsap.to(cinta, { timeScale: 1 + Math.min(6, Math.abs(s.getVelocity()) / 350), duration: .25, overwrite: true, onComplete: () => gsap.to(cinta, { timeScale: 1, duration: 1.2 }) }) });
      gsap.from('#banda .fb', { opacity: 0, y: 40, scale: .85, duration: 1, ease: 'power3.out', stagger: .08, scrollTrigger: { trigger: '#banda', start: 'top 88%', once: true } });
      formas.forEach((f, i) => gsap.to(f, { rotation: i % 2 ? 200 : -200, ease: 'none', scrollTrigger: { trigger: '#banda', start: 'top bottom', end: 'bottom top', scrub: true } }));
    }
  }

  // Contacto: formas con distintos movimientos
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

  /* ---------- Proyectos: rebanadas verticales; se abre la que tocás o pasás ---------- */
  {
    gsap.registerPlugin(ScrollTrigger);
    const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const P = proyectos.map(p => ({ vista: p.vista, slug: p.slug, t: p.titulo, tipo: p.tipo, d: p.detalle, c: p.color, img: p.img, r: p.resumen, b: p.breve || p.resumen, s: p.secciones || [] }));
    const reb = $('#grilla'), visor = $('#visor');
    const pills = t => (t === 'grafico' || t === 'ambos' ? '<i class="pill g">Gráfico</i>' : '') + (t === 'multimedia' || t === 'ambos' ? '<i class="pill m">Multimedial</i>' : '');
    reb.innerHTML = P.map(p => `<div class="sl" role="button" tabindex="0" aria-label="${p.t}, ${nombres[p.tipo]}" style="--c:${p.c};${p.img ? `background-image:url(${p.img})` : ''}"><span class="v">${p.t}</span><span class="tx"><span class="pills">${pills(p.tipo)}</span><b>${p.t}</b><small>${p.d}</small><span class="rs">${p.b}</span><span class="ver">Ver proyecto →</span></span></div>`).join('');
    const sl = $$('.sl');
    let filtro = 'todos', cur = -1, tocado = false, visibleSec = false, timer = 0;
    const activas = () => sl.map((el, i) => i).filter(i => !sl[i].hidden);

    function abrirSl(i) { if (i === cur) return; cur = i; sl.forEach((s, k) => { s.classList.toggle('on', k === i); s.setAttribute('aria-expanded', k === i); }); }
    function calcular() {
      sl.forEach((el, i) => { el.hidden = !(filtro === 'todos' || P[i].tipo === filtro || P[i].tipo === 'ambos'); });
      const a = activas(); cur = -1; abrirSl(a[0]);
    }
    calcular();

    // Con mouse: se abre la que tocás, pero solo si el mouse se movió de verdad (no cuando las rebanadas se corren solas)
    let lx = -1, ly = -1;
    reb.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || (e.clientX === lx && e.clientY === ly)) return;
      lx = e.clientX; ly = e.clientY;
      const el = e.target.closest('.sl'); if (!el) return;
      const i = sl.indexOf(el); if (i === cur) { clearTimeout(timer); return; }
      tocado = true; clearTimeout(timer); timer = setTimeout(() => abrirSl(i), 70);
    });
    reb.addEventListener('pointerleave', () => clearTimeout(timer));
    // Click o toque: si ya está abierta, abre el proyecto; si no, la abre
    const activar = i => { tocado = true; if (i === cur) abrir(i); else abrirSl(i); };
    sl.forEach((el, i) => {
      el.addEventListener('click', () => activar(i));
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activar(i); } });
      el.addEventListener('focus', () => { if (el.matches(':focus-visible')) { tocado = true; abrirSl(i); } });
    });

    // Aparición al llegar + recorrido solo hasta que alguien las toca
    if (!reducido) {
      gsap.from(sl, { opacity: 0, y: 90, duration: .9, ease: 'power3.out', stagger: .07, scrollTrigger: { trigger: reb, start: 'top 88%', once: true } });
      new IntersectionObserver(([e]) => visibleSec = e.isIntersecting, { threshold: .45 }).observe(reb);
      if (matchMedia('(hover: hover)').matches) setInterval(() => {
        if (tocado || !visibleSec || document.hidden || visor.classList.contains('on')) return;
        const a = activas(), k = a.indexOf(cur); abrirSl(a[(k + 1) % a.length]);
      }, 2800);
    }

    // Filtro
    $$('.filtros button').forEach(b => b.onclick = () => {
      filtro = b.dataset.f; $$('.filtros button').forEach(x => x.setAttribute('aria-pressed', x === b));
      calcular(); ScrollTrigger.refresh();
      if (!reducido) gsap.fromTo(activas().map(i => sl[i]), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .6, stagger: .06, ease: 'power3.out', overwrite: 'auto' });
    });
    setFiltroProy = f => { const b = $$('.filtros button').find(x => x.dataset.f === f); b && b.click(); };

    // Vista del proyecto
    function abrir(i) {
      location.href = (P[i].vista || /grafico|ambos/.test(P[i].tipo)) ? 'grafico.html#/p/' + P[i].slug : 'proyectos.html#/p/' + P[i].slug; return;
      const p = P[i], im = $('#vimg');
      im.style.setProperty('--c', p.c); im.style.backgroundImage = p.img ? `url(${p.img})` : 'none';
      $('#vt').textContent = p.t; $('#vd').textContent = nombres[p.tipo] + ', ' + p.d;
      $('#vr').textContent = p.r || ''; $('#vs').innerHTML = p.s.map(x => `<h4>${x.h}</h4>` + x.p.split('\n\n').map(t => `<p>${t}</p>`).join('')).join('');
      $('.visor .vtx').scrollTop = 0;
      visor.classList.add('on'); gsap.fromTo('.visor .caja', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .5, ease: 'power3.out' });
      $('#cerrar').focus();
    }
    const cerrar = () => visor.classList.remove('on');
    $('#cerrar').onclick = cerrar; visor.addEventListener('click', e => { if (e.target === visor) cerrar(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    addEventListener('load', () => { if (!location.hash) scrollTo(0, 0); ScrollTrigger.refresh(); });
  }
}
