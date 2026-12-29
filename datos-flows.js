/* Los 4 proyectos multimedia: task flow y user flow, transcriptos de los flujos originales */
const FLOWS=(function(){
const F=FLUJOS,out={};
/* tramo común de registro / ingreso (Tinta y Neverland); la fila de abajo sigue desde la pantalla de llegada */
function acceso(aviso,llegada,resto){
  const b=F.Board();
  b.chain(310,100,[['ini','ini','Inicio abrir app'],['pan','pan','Pantalla de bienvenida'],['d1','dec','¿El usuario está registrado?']]);
  const x1=b.pos('d1').x;
  b.chain(100,x1,[['fr','pan','Formulario de registro'],['ar','acc','Completa formulario de registro y envía'],['d2','dec','¿Registro válido?'],['av','pan',aviso],['ac','acc','Ingresa a confirmar el usuario con el código'],['cu','pan','Confirmación de usuario'],['ob','pan','Onboarding']]);
  b.chain(520,x1,[['fi','pan','Formulario de ingreso'],['ai','acc','Ingresa datos y envía'],['d3','dec','¿Los datos son válidos?']]);
  b.chain(520,b.pos('ob').x,[['land','pan',llegada],...resto]);
  b.node('e2','err',b.pos('d2').x,250,'Error, notifica al usuario');
  b.node('e3','err',b.pos('d3').x,670,'Error, notifica al usuario');
  b.edge('ini.R','pan.L');b.edge('d1.T','fr.B');b.edge('d1.B','fi.T');
  b.edge('ob.B','land.T');b.edge('d3.R','land.L');
  b.edge('d2.B','e2.T');b.edge('e2.L',[[x1+45,250]],'fr.B+45');
  b.edge('d3.B','e3.T');b.edge('e3.L',[[x1+45,670]],'fi.B+45');
  b.label('d1','T','No');b.label('d1','B','Si');b.label('d2','R','Si');b.label('d2','B','No');b.label('d3','R','Si');b.label('d3','B','No');
  return b;
}
/* ---------- Tinta ---------- */
{const b=acceso('Aviso de verificación por','Inicio',[['bu','acc','Busca un título'],['se','acc','Selecciona el libro'],['mi','pan','Mira los detalles del libro'],['de','acc','Descarga el libro'],['to','acc','Toca para comenzar a leer'],['re','pan','Recorrido guiado de las funcionalidades'],['fin','pan','Inicio de lectura']]);
 out.tinta={user:b.svg('User flow de Tinta: registro o ingreso, onboarding, búsqueda, descarga y lectura de un libro'),
  task:F.task([[null,['Abre la app','Inicia sesión','Busca un título','Visualiza los detalles del libro','Lo descarga','Inicia la lectura']]],'Task flow de Tinta')};}
/* ---------- Neverland ---------- */
{const b=acceso('Aviso de verificación por SMS','HOME',[['ab','acc','Abre sección de canje'],['vp','pan','Ve los productos disponibles'],['el','acc','Elige un producto'],['dp','pan','Detalles del producto'],['dq','dec','¿Puntos suficientes?'],['cj','acc','Canjea producto'],['lc','pan','Loading del canje'],['dx','dec','¿Canje exitoso?'],['pe','pan','Pantalla de éxito, muestra puntos restantes'],['hp','pan','Historial de puntos'],['ci','ini','Cierre']]);
 b.node('eb','err',b.pos('dq').x,670,'Ítem bloqueado');b.node('ec','err',b.pos('dx').x,670,'Error, notifica al usuario');
 b.edge('dq.B','eb.T');b.edge('eb.L',[[b.pos('el').x,670]],'el.B');b.edge('dx.B','ec.T');b.edge('ec.L',[[b.pos('cj').x,670]],'cj.B');
 b.label('dq','R','Si');b.label('dq','B','No');b.label('dx','R','Si');b.label('dx','B','No');
 out.neverland={user:b.svg('User flow de Neverland: registro o ingreso, onboarding y canje de productos con puntos'),
  task:F.task([[null,['Abre la app','Inicia sesión','Toca sección canjear','Ve el catálogo','Elige un producto','Confirma el canje','Éxito']]],'Task flow de Neverland')};}
/* ---------- Wino ---------- */
{const b=F.Board();
 b.lane('Encargado',20,60,'fit',450).lane('Cocina',20,600,'fit',170).lane('Barra',20,850,'fit',170);
 b.chain(230,130,[['ab','ini','Abre sistema'],['vp','pan','Ve los perfiles del personal'],['ep','acc','Elige su perfil y pone el pin'],['mm','pan','Ve el mapa del salón'],['d1','dec','¿La mesa está disponible?']]);
 b.chain(410,b.pos('d1').x,[['sm','acc','Selecciona la mesa o mesas a unificar'],['ap','pan','Apertura de mesa'],['ing','acc','Ingresa número de comensales']]);
 b.chain(230,b.pos('ing').x,[['est','pan','Estado de la mesa'],['bp','acc','Busca el producto a agregar al pedido'],['d2','dec','¿Encuentra el producto?'],['lp','pan','Listado de productos'],['ag','acc','Agrega el producto'],['se','pan','Se envía pedido a cocina'],['co','pan','Confirmación de pedido listo'],['si','acc','Sirve el pedido y confirma'],['d3','dec','¿El cliente pide algo más?'],['ci','acc','Cierra el pedido'],['d4','dec','¿El cliente quiere dividir la cuenta?'],['rc','pan','Ve el resumen de cuenta'],['mp','acc','Selecciona el método de pago'],['pp','pan','Proceso de pago'],['cp','pan','Cierre de pedido']]);
 const mpx=b.pos('mp').x,d4x=b.pos('d4').x;
 b.node('sd','acc',d4x,410,'Selecciona dividir cuenta');b.node('sp','acc',mpx,410,'Selecciona el producto o monto que va a cobrar');b.node('rs','pan',(d4x+mpx)/2,410,'Ve el resumen de cuenta con productos seleccionables y con opción de indicar monto');
 b.edge('sd.R','rs.L');b.edge('rs.R','sp.L');b.edge('d4.B','sd.T');b.edge('sp.T','mp.B');
 b.node('ne','err',b.pos('d2').x,380,'Notifica al usuario');
 b.edge('d1.R','est.L');b.edge('d1.B','sm.T');b.edge('ing.T','est.B');
 b.edge('d2.B','ne.T');b.edge('ne.L',[[b.pos('bp').x,380]],'bp.B');
 b.edge('d3.T',[[b.pos('d3').x,100],[b.pos('bp').x,100]],'bp.T');
 b.label('d1','R','No');b.label('d1','B','Si');b.label('d2','R','Si');b.label('d2','B','No');b.label('d3','T','Si');b.label('d3','R','No');b.label('d4','R','No');b.label('d4','B','Si');
 ['Cocina','Barra'].forEach((n,i)=>{const y=i?935:685,p=i?'ba':'co';
  b.chain(y,190,[[p+'1','pan','Estados de pedidos'],[p+'2','acc','Actualiza el estado del producto a “En preparación”'],[p+'3','pan','El producto cambia de estado'],[p+'4','acc','Actualiza el estado del producto a “Listo”'],[p+'5','pan','Pedido servido se oculta']])});
 out.wino={user:b.svg('User flow de Wino: encargado, cocina y barra'),
  task:F.task([['Encargado',['Ingresa al sistema','Selecciona el perfil','Ve el mapa del salón','Selecciona las mesas','Selecciona los productos','Envía a cocina y barra','Confirmación de pedido listo por parte de cocina y barra','Sirve el pedido y confirma','Cierra el pedido']],['Cocina',['Recibe pedido por parte de salón (encargado)','Actualiza el estado de cada pedido','Pedido finalizado y ocultado']],['Barra',['Recibe pedido por parte de salón (encargado)','Actualiza el estado de cada pedido','Pedido finalizado y ocultado']]],'Task flow de Wino')};}
/* ---------- Atlas ---------- */
{const b=F.Board(),ap=[['ap','ini','Apertura de la app'],['sp','pan','Splashscreen'],['pp','pan','Pantalla de perfiles'],['sl','acc','Selecciona el perfil']];
 const pre=p=>ap.map(([i,t,x])=>[p+i,t,x]);
 b.lane('Meta 1',20,60,'fit',360).lane('Meta 2',20,480,'fit',340).lane('Meta 3',20,880,'fit',300).lane('Meta 4',20,1240,'fit',200);
 /* Meta 1 */
 b.chain(320,130,[...pre('a'),['api','pan','Pantalla de inicio'],['an','acc','Navega por la pantalla de inicio y selecciona el contenido'],['adt','pan','Pantalla de detalle del contenido'],['and','acc','Navega por la pantalla de detalle'],['atc','pan','Temporadas y capítulos'],['abr','acc','Aprieta el botón de reproducir'],['ad','dec','¿Carga correctamente?'],['arc','pan','Reproducción de contenido'],['aco','acc','Abre los controles de reproducción'],['ac1','pan','Controles y configuraciones de reproducción'],['aid','acc','Ajusta el idioma'],['ac2','pan','Controles y configuraciones de reproducción'],['ats','acc','Ajusta el tamaño de los subtítulos'],['afin','pan','Se reproduce el contenido con las nuevas configuraciones']]);
 b.node('ae','err',b.pos('ad').x,170,'Notifica al usuario');b.edge('ad.T','ae.B');b.edge('ae.L',[[b.pos('adt').x,170]],'adt.T');b.label('ad','R','Si');b.label('ad','T','No');
 /* Meta 2 */
 const m=590;
 b.chain(m,130,[...pre('b'),['bt','pan','Tipo de perfil'],['bn','dec','¿El nuevo perfil es niño?'],['bni','acc','Selecciona “Niños”'],['bp1','pan','Personalización del perfil'],['bcl','pan','Clasificaciones de restricción'],['bed','acc','Selecciona la edad mínima'],['bp2','pan','Personalización del perfil'],['bnm','acc','Pone el nombre y selecciona avatar'],['bcp','pan','Configuración de código parental'],['bpc','acc','Pone el código'],['bpf','pan','Pantalla de perfiles'],['bs2','acc','Selecciona el perfil'],['bpi','pan','Pantalla de inicio'],['bm1','acc','Abre el menú'],['bsy','pan','Secciones y perfil'],['btp','acc','Toca el perfil'],['bcd','pan','Código parental'],['bp3','acc','Pone el código'],['bpf2','pan','Pantalla de perfiles'],['beo','acc','Elige otro perfil'],['bpi2','pan','Pantalla de inicio'],['bm2','acc','Abre el menú'],['bsy2','pan','Secciones y perfil'],['btb','acc','Toca el buscador'],['bsb','pan','Sección de búsqueda'],['bsf','acc','Selecciona un filtro y escribe su búsqueda'],['bd','dec','¿Encontró el contenido?'],['brb','pan','Resultados de la búsqueda'],['bsc','acc','Selecciona el contenido'],['bdc','pan','Detalle de contenido']]);
 b.chain(m+140,b.pos('bn').x,[['bad','acc','Selecciona “Adultos”'],['bpa','pan','Personalización del perfil'],['bna','acc','Pone el nombre y selecciona avatar']]);
 b.edge('bn.B','bad.T');b.edge('bna.R',[[b.pos('bpf').x,m+140]],'bpf.B');b.label('bn','R','Si');b.label('bn','B','No');
 b.node('be','err',b.pos('bd').x,m+150,'Notifica al usuario');b.edge('bd.B','be.T');b.edge('be.L',[[b.pos('bsb').x,m+150]],'bsb.B');b.label('bd','R','Si');b.label('bd','B','No');
 /* Meta 3 */
 const n=1080;
 b.chain(n,130,[...pre('c'),['cpi','pan','Pantalla de inicio'],['cn','acc','Navega por la pantalla de inicio y selecciona el contenido'],['cdt','pan','Pantalla de detalle del contenido'],['cag','acc','Toca “Agregar a lista”'],['cll','pan','Listado de listas'],['ccn','acc','Toca “Crear nueva lista”'],['cpl','pan','Personalización de la lista'],['cd','dec','¿Quiere hacer la lista colaborativa?'],['cas','acc','Activa la opción de lista compartida'],['cca','pan','Configuración de accesos'],['cem','acc','Escribe los e-mails que tendrán acceso'],['cdt2','pan','Pantalla de detalle del contenido'],['cbr','acc','Aprieta el botón de reproducir'],['crc','pan','Reproducción de contenido'],['ctv','acc','Toca “Visualización Compartida”'],['ccd','pan','Pantalla de código'],['crs','pan','Reproducción compartida de contenido']]);
 b.edge('cd.T',[[b.pos('cd').x,975],[b.pos('cbr').x,975]],'cbr.T');b.label('cd','R','Si');b.label('cd','T','No');
 /* Meta 4 */
 b.chain(1340,130,[...pre('d'),['dpi','pan','Pantalla de inicio'],['dm','acc','Abre el menú'],['dsy','pan','Secciones y perfil'],['dmg','acc','Toca la sección “Mis Guardados”'],['dvl','pan','Ve sus listas creadas'],['dah','acc','Abre la lista de historial'],['dvh','pan','Ve los contenidos del historial'],['del','acc','Elimina un contenido']]);
 const p9=['Apertura de la app','Selección del perfil','Pantalla de inicio'];
 out.atlas={user:b.svg('User flow de Atlas: cuatro metas, de la apertura de la app a la reproducción, el perfil, las listas y la búsqueda'),
  task:F.task([['Meta 1',[...p9,'Navegación vertical entre categorías','Navegación horizontal en el carrusel de una categoría','Selección del contenido','Reproducción del contenido','Ajuste de idioma','Ajuste de tamaño de subtítulos']],['Meta 2',['Apertura de la app','Creación del perfil','Configuración de restricciones de contenido','Pantalla de inicio','Apertura del menú','Cambio de perfiles','Pantalla de inicio','Sección de búsqueda','Búsqueda de un contenido con filtros','Detalle del contenido buscado']],['Meta 3',[...p9,'Navegación vertical entre categorías','Navegación horizontal en el carrusel de una categoría','Selección del contenido','Pantalla de detalle','Agrega el contenido a una nueva lista colaborativa','Reproducción del contenido','Inicia una sesión de visualización compartida','Reproducción compartida del contenido']],['Meta 4',[...p9,'Accede a la sección “Mis Guardados”','Lista de historial','Elimina un contenido']]],'Task flow de Atlas')};}
return out})();
