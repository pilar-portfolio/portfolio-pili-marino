/* Flujos UX dibujados como vector: mismos tamaños, tipografía y colores en todos los proyectos.
   Formas con significado fijo: óvalo oscuro = inicio, rectángulo gris = pantalla, paralelogramo = acción del usuario,
   rombo = decisión, círculo oscuro = error. */
window.FLUJOS=(function(){
  const COL={ini:'#4a4a4a',pan:'#c8c8c2',acc:'#f7cfe3',dec:'#d6177a',err:'#7d0a3c',pas:'#f79cc4',lin:'#8a8a82',txt:'#1d1d1b',lane:'#e6e4dd'};
  const BASE={ini:[170,56,20],pan:[164,60,21],acc:[200,56,25],dec:[210,104,19],err:[92,92,11],pas:[210,72,24]};
  const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const wrap=(s,n)=>{if(s.includes('|'))return s.split('|');const out=[];let cur='';s.split(' ').forEach(w=>{if(cur&&(cur+' '+w).length>n){out.push(cur);cur=w}else cur=cur?cur+' '+w:w});out.push(cur);return out};
  function Board(){
    const N={},E=[],T=[],LN=[];let guard=0;
    const api={
      node(id,t,x,y,text){const [w,h0,n]=BASE[t],l=wrap(text,n),h=t==='dec'?Math.max(h0,l.length*18+56):t==='err'||t==='ini'?h0:Math.max(h0,l.length*18+24);N[id]={t,x,y,l,w,h};return api},
      lane(title,x,y,w,h){LN.push({title,x,y,w,h});return api},
      /* fila de nodos encadenados con flecha; devuelve el x del último */
      chain(y,x0,items){let prev=null;items.forEach(([id,t,text],i)=>{
          const [w]=BASE[t];let x=x0;
          if(prev){const p=N[prev];x=p.x+p.w/2+w/2+(p.t==='dec'?100:58)}else x=x0;
          api.node(id,t,x,y,text);if(prev)E.push([prev+'.R',id+'.L']);prev=id});return N[prev].x},
      edge(a,via,b){E.push(b===undefined?[a,via]:[a,via,b]);return api},
      label(id,side,text){const n=N[id];const p={R:[n.x+n.w/2+14,n.y-10],B:[n.x+12,n.y+n.h/2+22],T:[n.x+12,n.y-n.h/2-12],L:[n.x-n.w/2-30,n.y-10]}[side];T.push([p[0],p[1],text]);return api},
      pos:id=>N[id],
      svg(alt,minW,minH){
        const pt=s=>{if(Array.isArray(s))return s;const m=s.match(/^([\w-]+)\.([LRTB])([+-]\d+)?$/);const n=N[m[1]],o=+(m[3]||0);
          return {L:[n.x-n.w/2,n.y+o],R:[n.x+n.w/2,n.y+o],T:[n.x+o,n.y-n.h/2],B:[n.x+o,n.y+n.h/2]}[m[2]]};
        let mx=0,my=0;Object.values(N).forEach(n=>{mx=Math.max(mx,n.x+n.w/2);my=Math.max(my,n.y+n.h/2)});LN.forEach(l=>{if(l.w!=='fit')mx=Math.max(mx,l.x+l.w);my=Math.max(my,l.y+l.h)});
        LN.forEach(l=>{if(l.w==='fit')l.w=mx+40-l.x});mx=Math.max(mx,...LN.map(l=>l.x+l.w-40+40));
        const W=Math.max(minW||0,Math.ceil(mx+40)),H=Math.max(minH||0,Math.ceil(my+40));
        const lanes=LN.map(l=>`<rect x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" rx="48" fill="${COL.lane}"/>`+(l.title?`<text x="${l.x+6}" y="${l.y-14}" font-size="19" font-weight="600" fill="#121312" font-family="Bricolage Grotesque,sans-serif">${esc(l.title)}</text>`:'')).join('');
        const es=E.map(e=>{const via=e.length===3?e[1]:[],pts=[pt(e[0]),...via,pt(e[e.length-1])];return `<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${COL.lin}" stroke-width="1.8" stroke-linejoin="round" marker-end="url(#fl-p)"/>`}).join('');
        const ns=Object.values(N).map(shape).join('');
        const ts=T.map(([x,y,s])=>`<text x="${x}" y="${y}" font-size="15" font-weight="500" fill="#1d1d1b">${esc(s)}</text>`).join('');
        return `<svg class="fv" viewBox="0 0 ${W} ${H}" style="--w:${W}" role="img" aria-label="${esc(alt||'')}" xmlns="http://www.w3.org/2000/svg"><defs><marker id="fl-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M1 1l8 4-8 4" fill="none" stroke="${COL.lin}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>${lanes}${es}${ns}${ts}</svg>`}
    };return api}
  function shape(n){
    const {w,h,x,y}=n,f=COL[n.t],lt=n.t==='dec'||n.t==='err'||n.t==='ini'?'#fff':(n.t==='pas'?'#121312':COL.txt);let g='';
    if(n.t==='ini'||n.t==='pas')g=`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${f}"/>`;
    else if(n.t==='pan')g=`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="9" fill="${f}"/>`;
    else if(n.t==='acc'){const k=18;g=`<polygon points="${x-w/2+k},${y-h/2} ${x+w/2},${y-h/2} ${x+w/2-k},${y+h/2} ${x-w/2},${y+h/2}" fill="${f}"/>`}
    else if(n.t==='dec')g=`<polygon points="${x},${y-h/2} ${x+w/2},${y} ${x},${y+h/2} ${x-w/2},${y}" fill="${f}"/>`;
    else g=`<circle cx="${x}" cy="${y}" r="${w/2}" fill="${f}"/>`;
    const L=n.l,lh=18,y0=y-(L.length-1)*lh/2;
    return g+`<text text-anchor="middle" dominant-baseline="central" font-size="15" font-weight="${n.t==='pas'?600:400}" fill="${lt}">${L.map((s,i)=>`<tspan x="${x}" y="${y0+i*lh}">${esc(s)}</tspan>`).join('')}</text>`}
  /* task flow: una o varias filas (carriles) de pasos, todos del mismo tamaño */
  function task(rows,alt){
    const build=LW=>{const b=Board();let y=20,mx=0;
      rows.forEach(([title,steps],r)=>{
        const lane=!!title,y0=lane?y+34:y,cy=lane?y0+75:y0+50;
        const lx=b.chain(cy,155,steps.map((s,i)=>['r'+r+'p'+i,'pas',s]));mx=Math.max(mx,lx+105+40);
        if(lane)b.lane(title,20,y0,LW,150);
        y=lane?y0+150+42:y0+100});
      return [b,mx]};
    const [,mx]=build(0);const [b]=build(mx-20);
    return b.svg(alt,mx,0);
  }
  return {Board,task};
})();
