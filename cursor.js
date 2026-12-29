/* Cursor con forma: una flor chica con grano sigue al mouse y gira despacio. Siempre la misma. Solo con mouse. */
(function(){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const st=document.createElement('style');
  st.textContent=`html.cur-on,html.cur-on *{cursor:none!important}
html.cur-on input,html.cur-on textarea,html.cur-on select{cursor:text!important}
#cur{position:fixed;left:0;top:0;z-index:99999;width:30px;pointer-events:none;margin:-15px 0 0 -15px;opacity:0;transition:opacity .25s,width .35s cubic-bezier(.2,1.3,.3,1),margin .35s cubic-bezier(.2,1.3,.3,1);will-change:transform}
#cur.vivo{opacity:1}
#cur.txt{opacity:0}
#cur i{display:block;width:100%;aspect-ratio:1;animation:cgira 9s linear infinite;filter:drop-shadow(0 2px 6px #0005)}
@keyframes cgira{to{rotate:360deg}}
@media(prefers-reduced-motion:reduce){#cur i{animation:none}}`;
  document.head.appendChild(st);
  const el=document.createElement('div');el.id='cur';el.setAttribute('aria-hidden','true');
  const f=document.createElement('i');f.className='f flor';el.appendChild(f);document.body.appendChild(el);
  let x=-100,y=-100,cx=x,cy=y,forma='flor',vivo=false;
  const poner=n=>{if(n!==forma){forma=n;f.className='f '+n}};
  addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    x=e.clientX;y=e.clientY;
    if(!vivo){vivo=true;cx=x;cy=y;document.documentElement.classList.add('cur-on');el.classList.add('vivo')}
    const t=e.target.closest?e.target:null;
    const txt=t&&t.closest('input,textarea,select');
    el.classList.toggle('txt',!!txt);
  },{passive:true});
  addEventListener('pointerdown',()=>{f.style.scale='.7'});addEventListener('pointerup',()=>{f.style.scale=''});
  f.style.transition='scale .2s';
  document.addEventListener('mouseleave',()=>el.classList.remove('vivo'));
  document.addEventListener('mouseenter',()=>{if(vivo)el.classList.add('vivo')});
  (function loop(){cx+=(x-cx)*(reduce?1:.22);cy+=(y-cy)*(reduce?1:.22);el.style.transform=`translate3d(${cx}px,${cy}px,0)`;requestAnimationFrame(loop)})();
})();
