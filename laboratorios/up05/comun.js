/* ================= Común a los laboratorios A05.02 a A05.04 ================= */
const EVENTOS_UP05=[
 [1,"Festival Mediterránea","Música","Gandia, Valencia","2027-08-14","mediterranea","Escenario del Festival Mediterránea",true,35,5000,3200],
 [2,"Medusa Festival","Música electrónica","Cullera, Valencia","2027-08-16","medusa","Escenario del Medusa Festival",false,49.9,12000,11970],
 [3,"Nits al Castell","Teatro","Xàtiva, Valencia","2027-08-21","teatro","Representación teatral al aire libre",false,0,400,400],
 [4,"Jazz al Port","Música","València","2027-07-10","jazz","Concierto de jazz junto al puerto",false,22,800,350],
 [5,"Gran Fondo Costa Blanca","Deporte","Dénia, Alicante","2027-09-05","granfondo","Ciclistas en la salida del Gran Fondo",false,40,1500,1500],
 [6,"Jornadas Web Valencia","Tecnología","València","2027-10-02","jornadas","Auditorio de las Jornadas Web",true,15,300,120],
 [7,"Teatre al Carrer","Teatro","Alcoi, Alicante","2027-07-24","teatre","Actores en una plaza de Alcoi",false,0,600,150],
 [8,"Carrera Nocturna del Turia","Deporte","València","2027-11-13","carrera","Corredores de noche en el jardín del Turia",false,12,3000,2990]
].map(([id,nombre,categoria,localidad,fecha,img,textoAlternativo,destacado,precioEntrada,aforoTotal,entradasVendidas])=>
  ({id,nombre,categoria,localidad,fecha,imagen:"/imagenes/"+img+".svg",textoAlternativo,destacado,precioEntrada,aforoTotal,entradasVendidas}));
const CSS_BUSCADOR=`
.buscador{display:flex;flex-wrap:wrap;gap:.75rem 1rem;align-items:flex-end;margin:0 0 1rem;padding:1rem;border:1px solid #ecd9c5;border-radius:12px;background:#fff}
.buscador__campo{display:flex;flex-direction:column;gap:.25rem;font-size:.85rem;font-weight:650}
.buscador__campo input,.buscador__campo select{font:inherit;font-weight:400;padding:.45rem .6rem;border:1px solid #d9c3ad;border-radius:8px;min-width:10rem;background:#fff}
.buscador__texto{flex:1 1 14rem}
.buscador__check{display:flex;gap:.4rem;align-items:center;font-size:.9rem;padding-bottom:.55rem}
.resumen-catalogo{margin:0 0 1rem;font-weight:650;color:#7a3d10}
`;
const HTML_BUSCADOR=`<div class="buscador" role="search" aria-label="Buscar eventos">
  <div class="buscador__campo buscador__texto"><label for="busqueda">Buscar</label><input id="busqueda" type="search" placeholder="Nombre o localidad" autocomplete="off"></div>
  <div class="buscador__campo"><label for="filtro-categoria">Categoría</label><select id="filtro-categoria"><option value="">Todas</option></select></div>
  <div class="buscador__campo"><label for="orden">Ordenar por</label><select id="orden"><option value="fecha">Fecha</option><option value="precio-asc">Precio: de menor a mayor</option><option value="precio-desc">Precio: de mayor a menor</option><option value="nombre">Nombre</option></select></div>
  <label class="buscador__check"><input id="solo-disponibles" type="checkbox"> Solo con entradas</label>
</div>
<p id="resumen-catalogo" class="resumen-catalogo" aria-live="polite"></p>
`;
/* simulación mínima de la reactividad de Vue para los programas de los laboratorios:
   ref() guarda el valor en .value y computed() lo recalcula en cada lectura. Tras cada cambio,
   la simulación vuelve a «pintar» la plantilla, donde las referencias se usan ya desenvueltas. */
const VUE_SIM=[
'const ref = (valor) => ({ value: valor });',
'const computed = (calcular) => ({ get value() { return calcular(); } });',
''].join("\n");
/* datos y ayudantes de las pruebas */
const E=EVENTOS_UP05;
const nom=l=>Array.isArray(l)?l.map(e=>e&&e.nombre):l;
const filtro=(texto,categoria,soloDisponibles)=>({texto,categoria,soloDisponibles});
const fd=f=>'{ texto: '+JSON.stringify(f.texto)+', categoria: '+JSON.stringify(f.categoria)+', soloDisponibles: '+f.soloDisponibles+' }';
const POR_FECHA=["Jazz al Port","Teatre al Carrer","Festival Mediterránea","Medusa Festival","Nits al Castell","Gran Fondo Costa Blanca","Jornadas Web Valencia","Carrera Nocturna del Turia"];
const POR_PRECIO=["Nits al Castell","Teatre al Carrer","Carrera Nocturna del Turia","Jornadas Web Valencia","Jazz al Port","Festival Mediterránea","Gran Fondo Costa Blanca","Medusa Festival"];
const POR_NOMBRE=["Carrera Nocturna del Turia","Festival Mediterránea","Gran Fondo Costa Blanca","Jazz al Port","Jornadas Web Valencia","Medusa Festival","Nits al Castell","Teatre al Carrer"];
const ORIGINAL=E.map(e=>e.nombre);
/* pruebas sobre la página */
const ctl=id=>doc().querySelector("#"+id);
const opciones=()=>Array.from(ctl("filtro-categoria").options).map(o=>nb(o.textContent).trim());
const resumenTxt=()=>nb(ctl("resumen-catalogo").textContent).trim();
const enLista=l=>l.length?l.join(", "):"ninguna tarjeta";
const igual=(a,b)=>a.join("|")===b.join("|");
function htmlDatos(variable){
  variable=variable||"eventos";
  const fila=e=>'<tr><td>'+esc(e.nombre)+'</td><td>'+esc(e.categoria)+'</td><td>'+esc(e.localidad)+'</td><td>'+e.fecha+'</td><td>'+String(e.precioEntrada).replace(".",",")+'</td><td>'+Math.max(0,e.aforoTotal-e.entradasVendidas)+'</td></tr>';
  return '<details class="ayuda"'+(pestana==="categorias"||pestana==="json"?" open":"")+'><summary>📘 Los ocho eventos de prueba (<code>'+variable+'</code>)</summary>'+
    '<table class="res"><tr><th>Nombre</th><th>Categoría</th><th>Localidad</th><th>Fecha</th><th>Precio</th><th>Disp.</th></tr>'+E.map(fila).join("")+'</table>'+
    '<p>Son los tres eventos de la A05.01 y cinco nuevos. «Disp.» es lo que devuelve <code>calcularDisponibles()</code>.</p></details>';
}
/* pruebas del buscador (A05.02 y aceptación de la A05.04) */
const R_INICIAL="8 eventos · 2920 entradas disponibles · precio medio 21,74 €";
const CASOS_BUS=[
  {desc:"Al cargar se muestran los 8 eventos ordenados por fecha (Jazz al Port primero)",hacer:()=>{},ver:()=>({ok:igual(titulos(),POR_FECHA),obt:enLista(titulos())})},
  {desc:"El selector de categoría ofrece «Todas» y las 5 categorías en orden alfabético",hacer:()=>{},ver:()=>{const o=opciones(); return {ok:igual(o,["Todas","Deporte","Música","Música electrónica","Teatro","Tecnología"]),obt:o.join(", ")};}},
  {desc:"El resumen inicial dice «"+R_INICIAL+"»",hacer:()=>{},ver:()=>({ok:resumenTxt()===R_INICIAL,obt:"«"+resumenTxt()+"»"})},
  {desc:"Escribir «festival» en el buscador: Festival Mediterránea y Medusa Festival",hacer:()=>escribir("busqueda","festival"),ver:()=>({ok:igual(titulos(),["Festival Mediterránea","Medusa Festival"]),obt:enLista(titulos())})},
  {desc:"Categoría «Deporte»: Gran Fondo y Carrera Nocturna; resumen «2 eventos · 10 entradas disponibles · precio medio 26,00 €»",hacer:()=>elegir("filtro-categoria","Deporte"),
   ver:()=>({ok:igual(titulos(),["Gran Fondo Costa Blanca","Carrera Nocturna del Turia"])&&resumenTxt()==="2 eventos · 10 entradas disponibles · precio medio 26,00 €",obt:enLista(titulos())+" · «"+resumenTxt()+"»"})},
  {desc:"«Solo con entradas» y orden por precio de menor a mayor: Teatre al Carrer, Carrera Nocturna, Jornadas Web, Jazz al Port, Festival Mediterránea, Medusa Festival",hacer:()=>{marcar("solo-disponibles",true); elegir("orden","precio-asc");},
   ver:()=>({ok:igual(titulos(),["Teatre al Carrer","Carrera Nocturna del Turia","Jornadas Web Valencia","Jazz al Port","Festival Mediterránea","Medusa Festival"]),obt:enLista(titulos())})},
  {desc:"Ordenar por nombre: Carrera Nocturna del Turia primero y Teatre al Carrer el último",hacer:()=>elegir("orden","nombre"),ver:()=>({ok:igual(titulos(),POR_NOMBRE),obt:enLista(titulos())})},
  {desc:"Buscar «zzz»: ninguna tarjeta y el resumen «No hay eventos que coincidan con la búsqueda.»",hacer:()=>escribir("busqueda","zzz"),
   ver:()=>({ok:tarjetas().length===0&&resumenTxt()==="No hay eventos que coincidan con la búsqueda.",obt:enLista(titulos())+" · «"+resumenTxt()+"»"})},
  {desc:"Pulsar «Inscribirme» en la primera tarjeta: «Inscripción solicitada: Jazz al Port · 10/07/2027 · València · 22,00 €»",hacer:()=>pulsar(tarjetas()[0],".boton-inscripcion"),ver:()=>({ok:mensajeTxt()==="Inscripción solicitada: Jazz al Port · 10/07/2027 · València · 22,00 €",obt:"«"+mensajeTxt()+"»"})}
];
