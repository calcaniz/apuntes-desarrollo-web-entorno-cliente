/* ================= A05.02 · Buscador del catálogo ================= */
const LAB={id:"A05.02",parte:"a0502",titulo:"Laboratorio de colecciones",subtitulo:"Buscador del catálogo",KEY:"dwec-a0502-lab-v1",
  necesita:["a0501"],cadena:["ff","fp","cd","td","ge"],propias:["oc","fe","oe","cr"],bloqueFinal:"integracion",siguiente:"A05.03",
  ejemploLibre:'filtrarEventos(eventos, { texto: "festival", categoria: "", soloDisponibles: false })'};

const DATOS="const eventos = [\n"+EVENTOS_UP05.map(e=>"  "+JSON.stringify(e)).join(",\n")+"\n];\n";

const CSS_FESTWEB=CSS_BUSCADOR;
function paginaFestWeb(html){return html.replace('<div id="catalogo"',HTML_BUSCADOR+'<div id="catalogo"');}

/* simulación de App.vue (sin Vue): script con los huecos @0@ @1@ @2@ y plantilla simulada con @3@ (v-model) y @4@ (v-for).
   En plantilla() las referencias llegan desenvueltas, como en una plantilla de Vue. */
const APP=[
'const eventos = ref([...eventosDatos]);',
'const catalogo = document.querySelector("#catalogo");',
'const mensaje = document.querySelector("#mensaje-interaccion");',
'const campoBusqueda = document.querySelector("#busqueda");',
'const selectorCategoria = document.querySelector("#filtro-categoria");',
'const selectorOrden = document.querySelector("#orden");',
'const casillaDisponibles = document.querySelector("#solo-disponibles");',
'const resumen = document.querySelector("#resumen-catalogo");',
'const busqueda = ref("");',
'const categoriaElegida = ref("");',
'const soloDisponibles = ref(false);',
'const orden = ref("fecha");',
'const categorias = computed(() => @0@);',
'const filtros = computed(() => ({ texto: busqueda.value, categoria: categoriaElegida.value, soloDisponibles: soloDisponibles.value }));',
'const eventosVisibles = computed(() => @1@);',
'const textoResumen = computed(() => {',
'  const lista = eventosVisibles.value;',
'  if (lista.length === 0) { return "No hay eventos que coincidan con la búsqueda."; }',
'  const datos = @2@;',
'  const palabra = datos.total === 1 ? "evento" : "eventos";',
'  return `${datos.total} ${palabra} · ${datos.entradas} entradas disponibles · precio medio ${formatearPrecio(datos.precioMedio)}`;',
'});',
'function gestionarInscripcion(eventoId) {',
'  const eventoSeleccionado = eventos.value.find((evento) => evento.id === eventoId);',
'  if (eventoSeleccionado === undefined) { mensaje.textContent = "No se ha podido identificar el evento."; return; }',
'  mensaje.textContent = `Inscripción solicitada: ${generarEtiqueta(eventoSeleccionado, { mostrarLocalidad: true })}`;',
'}',
'function crearTarjetaEvento(evento) {',
'  const tarjeta = document.createElement("article");',
'  tarjeta.classList.add("evento");',
'  tarjeta.dataset.eventoId = evento.id.toString();',
'  if (evento.destacado) { tarjeta.classList.add("destacado"); }',
'  if (calcularDisponibles(evento) === 0) { tarjeta.classList.add("agotado"); }',
'  const imagen = document.createElement("img");',
'  imagen.src = evento.imagen; imagen.alt = evento.textoAlternativo;',
'  const contenido = document.createElement("div");',
'  contenido.classList.add("evento__contenido");',
'  const crear = (etiqueta, clase, texto) => { const e = document.createElement(etiqueta); e.classList.add(clase); e.textContent = texto; return e; };',
'  const boton = document.createElement("button");',
'  boton.classList.add("boton-inscripcion"); boton.type = "button"; boton.textContent = "Inscribirme";',
'  boton.addEventListener("click", () => gestionarInscripcion(evento.id));',
'  contenido.append(',
'    crear("p", "evento__categoria", evento.categoria),',
'    crear("h3", "evento__titulo", evento.nombre),',
'    crear("p", "evento__localidad", evento.localidad),',
'    crear("p", "evento__fecha", formatearFecha(evento.fecha)),',
'    crear("p", "evento__precio", formatearPrecio(evento.precioEntrada)),',
'    crear("p", "evento__disponibilidad", textoDisponibilidad(evento)),',
'    boton',
'  );',
'  tarjeta.append(imagen, contenido);',
'  return tarjeta;',
'}',
'function plantilla({ eventos, busqueda, categoriaElegida, soloDisponibles, orden, categorias, filtros, eventosVisibles, textoResumen }) {',
'  campoBusqueda.value = busqueda;',
'  selectorCategoria.replaceChildren(new Option("Todas", ""), ...categorias.map((categoria) => new Option(categoria, categoria)));',
'  selectorCategoria.value = categoriaElegida;',
'  selectorOrden.value = orden;',
'  casillaDisponibles.checked = soloDisponibles;',
'  resumen.textContent = textoResumen;',
'  const lista = @4@;',
'  if (!Array.isArray(lista)) { throw new TypeError("el v-for del catálogo no ha recibido un array, sino " + String(lista)); }',
'  catalogo.replaceChildren(...lista.map(crearTarjetaEvento));',
'}',
'function pintar() {',
'  plantilla({ eventos: eventos.value, busqueda: busqueda.value, categoriaElegida: categoriaElegida.value, soloDisponibles: soloDisponibles.value, orden: orden.value,',
'    categorias: categorias.value, filtros: filtros.value, eventosVisibles: eventosVisibles.value, textoResumen: textoResumen.value });',
'}',
'campoBusqueda.addEventListener("input", () => { @3@.value = campoBusqueda.value; pintar(); });',
'selectorCategoria.addEventListener("change", () => { categoriaElegida.value = selectorCategoria.value; pintar(); });',
'selectorOrden.addEventListener("change", () => { orden.value = selectorOrden.value; pintar(); });',
'casillaDisponibles.addEventListener("change", () => { soloDisponibles.value = casillaDisponibles.checked; pintar(); });',
'pintar();',
'const formulario = document.querySelector("#formulario-evento");',
'const campoNombre = document.querySelector("#nombre");',
'const campoLocalidad = document.querySelector("#localidad");',
'const campoFecha = document.querySelector("#fecha");',
'const resultadoFormulario = document.querySelector("#resultado-formulario");',
'function validarTexto(campo, texto) {',
'  if (campo.value.trim().length < 3) { campo.setCustomValidity(texto + " debe tener al menos 3 caracteres."); } else { campo.setCustomValidity(""); }',
'}',
'const validarNombre = () => validarTexto(campoNombre, "El nombre");',
'const validarLocalidad = () => validarTexto(campoLocalidad, "La localidad");',
'const hoy = new Date().toLocaleDateString("sv-SE");',
'campoFecha.min = hoy;',
'const validarFecha = () => {',
'  if (campoFecha.value === "") { campoFecha.setCustomValidity("Selecciona una fecha."); }',
'  else if (campoFecha.value < hoy) { campoFecha.setCustomValidity("La fecha no puede ser anterior a hoy."); }',
'  else { campoFecha.setCustomValidity(""); }',
'};',
'campoNombre.addEventListener("input", validarNombre);',
'campoLocalidad.addEventListener("input", validarLocalidad);',
'campoFecha.addEventListener("change", validarFecha);',
'formulario.addEventListener("submit", (evento) => {',
'  evento.preventDefault();',
'  validarNombre(); validarLocalidad(); validarFecha();',
'  if (!formulario.checkValidity()) { formulario.reportValidity(); return; }',
'  const datos = new FormData(formulario);',
'  const nombre = String(datos.get("nombre") ?? "").trim();',
'  const nuevoEvento = { id: Date.now(), nombre, categoria: String(datos.get("categoria") ?? ""), localidad: String(datos.get("localidad") ?? "").trim(), fecha: String(datos.get("fecha") ?? ""), imagen: "/imagenes/mediterranea.svg", textoAlternativo: "Imagen de " + nombre, destacado: datos.has("destacado"), precioEntrada: Number(datos.get("precio")), aforoTotal: Number(datos.get("aforo")), entradasVendidas: 0 };',
'  eventos.value.push(nuevoEvento);',
'  pintar();',
'  resultadoFormulario.textContent = `El evento "${nuevoEvento.nombre}" se ha añadido correctamente.`;',
'  formulario.reset();',
'});',''].join("\n");

const REF_BUS=['obtenerCategorias(eventos.value)','ordenarEventos(filtrarEventos(eventos.value, filtros.value), orden.value)','calcularResumen(lista)','busqueda','eventosVisibles'];
const pistaValueBus=v=>{
  if(/\.value/.test(v[3]+" "+v[4]))return "En la plantilla no se escribe <code>.value</code>: Vue desenvuelve las referencias. Escribe solo su nombre, por ejemplo <code>v-model=\"busqueda\"</code> (apartado 7.11).";
  if(/\beventos\b(?!\.value)/.test(v[0]+" "+v[1]))return "En <code>&lt;script setup&gt;</code>, <code>eventos</code> es una referencia: el array está en <code>eventos.value</code>.";
  if(/\b(filtros|orden)\b(?!\.value)/.test(v[1]))return "<code>filtros</code> y <code>orden</code> también son referencias: <code>filtros.value</code> y <code>orden.value</code>.";
  return "";
};
const LINEAS_BUS=[
 '// src/App.vue · <script setup lang="ts">',
 'const busqueda = ref("");',
 'const categoriaElegida = ref("");',
 'const soloDisponibles = ref(false);',
 'const orden = ref<CriterioOrden>("fecha");',
 '',
 'const categorias = computed(() => '+H+');',
 '',
 'const filtros = computed<FiltrosCatalogo>(() => ({',
 '  texto: busqueda.value,',
 '  categoria: categoriaElegida.value,',
 '  soloDisponibles: soloDisponibles.value,',
 '}));',
 '',
 'const eventosVisibles = computed(() => '+H+');',
 '',
 'const textoResumen = computed(() => {',
 '  const lista = eventosVisibles.value;',
 '  if (lista.length === 0) {',
 '    return "No hay eventos que coincidan con la búsqueda.";',
 '  }',
 '  const datos = '+H+';',
 '  const palabra = datos.total === 1 ? "evento" : "eventos";',
 '  return `${datos.total} ${palabra} · ${datos.entradas} entradas disponibles · precio medio ${formatearPrecio(datos.precioMedio)}`;',
 '});',
 '',
 '<!-- src/App.vue · plantilla (fragmento) -->',
 '<input id="busqueda" v-model="'+H+'" type="search" />',
 '<!-- … los selectores y la casilla, con su v-model … -->',
 '<p id="resumen-catalogo">{{ textoResumen }}</p>',
 '<EventoCard v-for="evento in '+H+'" :key="evento.id" :evento="evento" />'
];

const ESQ={
  oc:'// Obtén un array con la categoría de cada evento (map).\n\n// Quita las repetidas con un Set y conviértelo de nuevo en array.\n\n// Ordénalas alfabéticamente con localeCompare(…, "es").\n',
  fe:'// Prepara el texto buscado: sin espacios en los extremos y en minúsculas.\n\n// Devuelve los eventos que cumplen las tres condiciones (filter):\n//  · el nombre o la localidad contienen el texto\n//  · la categoría coincide, o el filtro de categoría está vacío\n//  · quedan entradas, o no se ha marcado «solo con entradas»\n',
  oe:'// Haz una copia: sort() modifica el array sobre el que se llama.\n\n// Ordena la copia según el criterio:\n//  "precio-asc", "precio-desc", "nombre" o, en cualquier otro caso, por fecha.\n',
  cr:'// Suma las entradas disponibles de todos los eventos (reduce + calcularDisponibles).\n\n// Calcula el precio medio; si la lista está vacía, 0.\n\n// Devuelve un objeto con total, entradas y precioMedio.\n'
};

/* datos de las pruebas: los mismos ocho eventos */
const OPERA=[{id:20,nombre:"Lago de los cisnes",categoria:"Teatro",localidad:"Alicante",fecha:"2027-12-01",precioEntrada:30,aforoTotal:900,entradasVendidas:100},
  {id:21,nombre:"La Traviata",categoria:"Ópera",localidad:"València",fecha:"2027-12-05",precioEntrada:60,aforoTotal:1400,entradasVendidas:900},
  {id:22,nombre:"Ballet Nacional",categoria:"Danza",localidad:"Elche",fecha:"2027-12-09",precioEntrada:25,aforoTotal:800,entradasVendidas:800}];
const resumenFijo=r=>r&&typeof r==="object"?{total:r.total,entradas:r.entradas,precioMedio:typeof r.precioMedio==="number"?Math.round(r.precioMedio*100)/100:r.precioMedio}:r;
const ev2=(i,c)=>Object.assign({},E[i],c||{});
const CASOS={
  oc:[
    ['obtenerCategorias(eventos) con los 8 eventos',F=>F.obtenerCategorias(E),["Deporte","Música","Música electrónica","Teatro","Tecnología"]],
    ['obtenerCategorias([Nits al Castell, Gran Fondo, Festival Mediterránea, Jazz al Port])',F=>F.obtenerCategorias([E[2],E[4],E[0],E[3]]),["Deporte","Música","Teatro"]],
    ['obtenerCategorias([Teatro, Ópera, Danza]): la Ó se ordena como O',F=>F.obtenerCategorias(OPERA),["Danza","Ópera","Teatro"]],
    ['obtenerCategorias([])',F=>F.obtenerCategorias([]),[]]
  ],
  fe:[
    ['filtrarEventos(eventos, '+fd(filtro("","",false))+')',F=>nom(F.filtrarEventos(E,filtro("","",false))),ORIGINAL],
    ['filtrarEventos(eventos, '+fd(filtro("festival","",false))+')',F=>nom(F.filtrarEventos(E,filtro("festival","",false))),["Festival Mediterránea","Medusa Festival"]],
    ['filtrarEventos(eventos, '+fd(filtro("  CULLERA ","",false))+'): busca también en la localidad',F=>nom(F.filtrarEventos(E,filtro("  CULLERA ","",false))),["Medusa Festival"]],
    ['filtrarEventos(eventos, '+fd(filtro("","Teatro",false))+')',F=>nom(F.filtrarEventos(E,filtro("","Teatro",false))),["Nits al Castell","Teatre al Carrer"]],
    ['filtrarEventos(eventos, '+fd(filtro("","Música",false))+'): «Música electrónica» no es «Música»',F=>nom(F.filtrarEventos(E,filtro("","Música",false))),["Festival Mediterránea","Jazz al Port"]],
    ['filtrarEventos(eventos, '+fd(filtro("","",true))+'): fuera los agotados',F=>nom(F.filtrarEventos(E,filtro("","",true))),["Festival Mediterránea","Medusa Festival","Jazz al Port","Jornadas Web Valencia","Teatre al Carrer","Carrera Nocturna del Turia"]],
    ['filtrarEventos(eventos, '+fd(filtro("val","Música",true))+')',F=>nom(F.filtrarEventos(E,filtro("val","Música",true))),["Festival Mediterránea","Jazz al Port"]]
  ],
  oe:[
    ['ordenarEventos(eventos, "fecha")',F=>nom(F.ordenarEventos(E,"fecha")),POR_FECHA],
    ['ordenarEventos(eventos, "precio-asc")',F=>nom(F.ordenarEventos(E,"precio-asc")),POR_PRECIO],
    ['ordenarEventos(eventos, "precio-desc")',F=>nom(F.ordenarEventos(E,"precio-desc")),["Medusa Festival","Gran Fondo Costa Blanca","Festival Mediterránea","Jazz al Port","Jornadas Web Valencia","Carrera Nocturna del Turia","Nits al Castell","Teatre al Carrer"]],
    ['ordenarEventos(eventos, "nombre")',F=>nom(F.ordenarEventos(E,"nombre")),POR_NOMBRE],
    ['después de ordenarEventos(lista, "nombre"), lista conserva su orden original',F=>{const c=E.slice(); F.ordenarEventos(c,"nombre"); return nom(c);},ORIGINAL]
  ],
  cr:[
    ['calcularResumen(eventos) con los 8 eventos',F=>resumenFijo(F.calcularResumen(E)),{total:8,entradas:2920,precioMedio:21.74}],
    ['calcularResumen([Festival Mediterránea, Nits al Castell])',F=>resumenFijo(F.calcularResumen([E[0],E[2]])),{total:2,entradas:1800,precioMedio:17.5}],
    ['calcularResumen([Medusa, evento con aforo 100 y 120 vendidas]): las entradas nunca restan',F=>resumenFijo(F.calcularResumen([E[1],ev2(2,{aforoTotal:100,entradasVendidas:120})])),{total:2,entradas:30,precioMedio:24.95}],
    ['calcularResumen([]): lista vacía, sin NaN',F=>resumenFijo(F.calcularResumen([])),{total:0,entradas:0,precioMedio:0}]
  ]
};
const AYUDA={
  oc(l){
    const o=l.map(x=>x.valor);
    if(Array.isArray(o[0])&&o[0].some(x=>x&&typeof x==="object"))return "El array contiene eventos completos: transforma cada evento en su categoría con <code>map((evento) =&gt; evento.categoria)</code>.";
    if(Array.isArray(o[0])&&o[0].length>5)return "Hay categorías repetidas. Un <code>Set</code> solo guarda valores distintos: <code>[...new Set(categorias)]</code>.";
    if(o[0]&&!Array.isArray(o[0])&&typeof o[0]==="object")return "La función devuelve un <code>Set</code>: <b>TypeScript lo rechazaría</b>, porque la firma dice <code>string[]</code>. Conviértelo en array con <code>[...conjunto]</code> o <code>Array.from(conjunto)</code>.";
    if(l[0].ok&&!l[2].ok&&Array.isArray(o[2])&&o[2][2]==="Ópera")return "<code>sort()</code> sin función compara códigos de carácter y la <code>Ó</code> va detrás de la <code>Z</code>. Usa <code>sort((a, b) =&gt; a.localeCompare(b, \"es\"))</code>.";
    if(!l[0].ok&&Array.isArray(o[0])&&o[0].length===5)return "Las categorías no están ordenadas alfabéticamente.";
    return "";
  },
  fe(l){
    const o=l.map(x=>x.valor);
    if(!l[0].ok&&Array.isArray(o[0])&&o[0].length===0)return "Sin filtros deben aparecer todos los eventos. Recuerda que <code>\"…\".includes(\"\")</code> es <code>true</code>, y que una categoría vacía significa «todas».";
    if(l[1].ok&&!l[2].ok)return "Con <code>\"  CULLERA \"</code> no encuentra nada: quita los espacios con <code>trim()</code>, pasa a minúsculas el texto buscado <b>y</b> el nombre o la localidad, y busca también en <code>evento.localidad</code>.";
    if(!l[1].ok&&Array.isArray(o[1])&&o[1].length===0)return "Con <code>\"festival\"</code> no aparece «Festival Mediterránea»: compara en minúsculas los dos lados con <code>toLowerCase()</code>.";
    if(l[3].ok&&!l[4].ok&&Array.isArray(o[4])&&o[4].includes("Medusa Festival"))return "La categoría tiene que coincidir <b>exactamente</b> (<code>===</code>): con <code>includes()</code>, «Música electrónica» también pasaría el filtro «Música».";
    if(!l[5].ok&&Array.isArray(o[5])&&o[5].length===8)return "Con <code>soloDisponibles: true</code> deben desaparecer los agotados: <code>calcularDisponibles(evento) &gt; 0</code>.";
    if(!l[5].ok&&Array.isArray(o[5])&&o[5].length===2)return "Con <code>soloDisponibles: true</code> se quedan los que <b>tienen</b> entradas, no los agotados.";
    if(!l[0].ok&&Array.isArray(o[0])&&o[0].length===6)return "Con <code>soloDisponibles: false</code> no se filtra por disponibilidad: la condición es <code>!filtros.soloDisponibles || calcularDisponibles(evento) &gt; 0</code>.";
    return "";
  },
  oe(l){
    const o=l.map(x=>x.valor);
    if(l.slice(0,4).every(x=>x.ok)&&!l[4].ok)return "La lista original ha cambiado de orden: <code>sort()</code> ordena <b>el propio array</b>. Ordena una copia: <code>const copia = [...eventos];</code>.";
    if(!l[1].ok&&l[2].ok===false&&Array.isArray(o[1])&&o[1][0]==="Medusa Festival")return "Los dos órdenes por precio están al revés: <code>a.precioEntrada - b.precioEntrada</code> ordena de menor a mayor.";
    if(!l[0].ok&&Array.isArray(o[0])&&o[0].join()===ORIGINAL.join())return "Con <code>\"fecha\"</code> la lista no cambia: ordena con <code>a.fecha.localeCompare(b.fecha)</code>. Las fechas <code>AAAA-MM-DD</code> se ordenan bien como texto.";
    if(!l[3].ok)return "Para el nombre, compara textos con <code>a.nombre.localeCompare(b.nombre, \"es\")</code>.";
    return "";
  },
  cr(l){
    const o=l.map(x=>x.valor);
    if(o[0]&&typeof o[0]==="object"&&o[0].total===undefined)return "El objeto debe tener exactamente las propiedades <code>total</code>, <code>entradas</code> y <code>precioMedio</code>.";
    if(l[0].ok&&!l[3].ok&&o[3]&&o[3].precioMedio!==0)return "Con la lista vacía el precio medio sale <code>NaN</code> (0 / 0). Si <code>eventos.length === 0</code>, el precio medio es <code>0</code>.";
    if(l[0].ok&&!l[2].ok)return "Con un evento de datos erróneos las entradas bajan: suma <code>calcularDisponibles(evento)</code> en lugar de <code>aforoTotal - entradasVendidas</code>.";
    if(!l[0].ok&&o[0]&&o[0].entradas===10380)return "Estás sumando el aforo total: las entradas disponibles son las que quedan, <code>calcularDisponibles(evento)</code>.";
    if(!l[0].ok&&o[0]&&o[0].precioMedio===173.9)return "Has sumado los precios pero falta dividir entre el número de eventos.";
    return "";
  }
};

const ALTA={nombre:"Feria de Cullera",categoria:"Música",localidad:"Cullera",fecha:fechaLocal(30),precio:"0",aforo:"100"};
const CASO_ALTA={desc:"Alta de «Feria de Cullera» (gratuita, aforo 100, dentro de 30 días): aparece la primera y el resumen pasa a «9 eventos · 3020 entradas disponibles · precio medio 19,32 €»",
  hacer:()=>{rellenar(ALTA); enviar();},
  ver:()=>({ok:titulos()[0]==="Feria de Cullera"&&tarjetas().length===9&&resumenTxt()==="9 eventos · 3020 entradas disponibles · precio medio 19,32 €",obt:tarjetas().length+" tarjetas, primera «"+titulos()[0]+"» · «"+resumenTxt()+"»"})};

const BLOQUES=[
 {id:"partida",titulo:"0. Punto de partida",partida:true,intro:"Este laboratorio continúa el proyecto de la A05.01: las tarjetas usan <code>formatearFecha()</code>, <code>formatearPrecio()</code>, <code>textoDisponibilidad()</code> y <code>generarEtiqueta()</code>. (Paso 4.)"},
 {id:"categorias",titulo:"1. Categorías",intro:"Escribe el cuerpo de <code>obtenerCategorias()</code>: las categorías distintas, ordenadas alfabéticamente. Rellenarán el selector del buscador. (Paso 5.)"},
 {id:"filtros",titulo:"2. Filtros",intro:"Escribe el cuerpo de <code>filtrarEventos()</code>. Recibe la lista y un objeto con los tres filtros del buscador, y devuelve una lista nueva con los eventos que los cumplen. (Paso 6.)"},
 {id:"orden",titulo:"3. Orden",intro:"Escribe el cuerpo de <code>ordenarEventos()</code>. Devuelve una lista nueva ordenada según el criterio, <b>sin modificar la original</b>. (Paso 7.)"},
 {id:"resumen",titulo:"4. Resumen",intro:"Escribe el cuerpo de <code>calcularResumen()</code>: cuántos eventos hay, cuántas entradas quedan entre todos y el precio medio. (Paso 8.)"},
 {id:"integracion",titulo:"5. Integración",intro:"Conecta las funciones con el buscador de <code>App.vue</code> mediante propiedades calculadas, responde a las preguntas sobre callbacks y ejecuta las pruebas del paso 11 sobre <b>tu</b> código completo. La página de la izquierda simula FestWeb: tu código es el mismo que el del proyecto, pero el laboratorio no ejecuta Vue. (Pasos 9 a 11.)"}
];
const RETOS=[
 {id:"oc",b:"categorias",tipo:"editor",t:"obtenerCategorias()",esq:ESQ.oc,
  req:["Devuelve un array de <code>string</code> con cada categoría <b>una sola vez</b>.","Ordenado alfabéticamente según el español: <code>Ópera</code> va entre <code>Danza</code> y <code>Teatro</code>.","Con una lista vacía devuelve <code>[]</code>."],
  pista:"Encadena tres pasos: <code>eventos.map(…)</code> para quedarte con las categorías, <code>[...new Set(categorias)]</code> para quitar las repetidas y <code>.sort((a, b) =&gt; a.localeCompare(b, \"es\"))</code>.",
  chk:chkFuncion("oc")},
 {id:"fe",b:"filtros",tipo:"editor",t:"filtrarEventos()",esq:ESQ.fe,
  antes:["export interface FiltrosCatalogo {","  texto: string;            // se busca en el nombre y en la localidad","  categoria: string;        // \"\" = todas","  soloDisponibles: boolean; // true = fuera los agotados","}"],
  req:["El texto se busca, sin distinguir mayúsculas ni espacios en los extremos, en el <b>nombre</b> o en la <b>localidad</b>.","La categoría debe coincidir exactamente; <code>\"\"</code> significa todas.","Con <code>soloDisponibles</code> a <code>true</code>, solo los eventos con <code>calcularDisponibles(evento) &gt; 0</code>.","Devuelve una lista nueva con <code>filter()</code>, en el mismo orden."],
  pista:"Dentro de <code>filter()</code> calcula tres booleanos (<code>coincideTexto</code>, <code>coincideCategoria</code>, <code>coincideDisponibilidad</code>) y devuelve los tres unidos con <code>&amp;&amp;</code>. Para la categoría: <code>filtros.categoria === \"\" || evento.categoria === filtros.categoria</code>.",
  chk:chkFuncion("fe")},
 {id:"oe",b:"orden",tipo:"editor",t:"ordenarEventos()",esq:ESQ.oe,
  antes:["export type CriterioOrden = \"fecha\" | \"precio-asc\" | \"precio-desc\" | \"nombre\";"],
  req:["<code>\"precio-asc\"</code>: de menor a mayor precio; <code>\"precio-desc\"</code>: de mayor a menor.","<code>\"nombre\"</code>: alfabético con <code>localeCompare(…, \"es\")</code>.","Cualquier otro criterio (<code>\"fecha\"</code>): por fecha, de la más próxima a la más lejana.","<b>No modifica</b> el array recibido: ordena una copia."],
  pista:"Empieza con <code>const copia = [...eventos];</code>. Para números, <code>sort((a, b) =&gt; a.precioEntrada - b.precioEntrada)</code>; para textos, <code>a.nombre.localeCompare(b.nombre, \"es\")</code>. Las fechas <code>AAAA-MM-DD</code> se ordenan bien como texto.",
  chk:chkFuncion("oe")},
 {id:"cr",b:"resumen",tipo:"editor",t:"calcularResumen()",esq:ESQ.cr,
  antes:["export interface ResumenCatalogo {","  total: number;       // número de eventos","  entradas: number;    // entradas disponibles entre todos","  precioMedio: number; // 0 si no hay eventos","}"],
  req:["<code>total</code>: número de eventos.","<code>entradas</code>: suma de <code>calcularDisponibles(evento)</code> con <code>reduce()</code>.","<code>precioMedio</code>: media de <code>precioEntrada</code>; con la lista vacía, <code>0</code> (nunca <code>NaN</code>).","Devuelve un objeto <code>{ total, entradas, precioMedio }</code>."],
  pista:"<code>eventos.reduce((total, evento) =&gt; total + calcularDisponibles(evento), 0)</code> suma las entradas. Haz lo mismo con los precios y divide entre <code>eventos.length</code> solo si no es 0 (operador ternario).",
  chk:chkFuncion("cr")},
 {id:"bus",b:"integracion",tipo:"huecos",t:"Conectar el buscador",lineas:LINEAS_BUS,anchos:[1,1,1,0,0],ref:REF_BUS,
  req:["Las categorías del selector se calculan con <code>obtenerCategorias()</code>.","La lista que se muestra es la filtrada <b>y después</b> ordenada.","El resumen se calcula con <code>calcularResumen()</code>.","El campo de búsqueda está enlazado con su referencia mediante <code>v-model</code>.","El catálogo muestra la lista calculada."],
  pista:"En <code>&lt;script setup&gt;</code> las referencias se leen con <code>.value</code>: <code>eventos.value</code>, <code>filtros.value</code>, <code>orden.value</code>. Para la lista, anida las llamadas: <code>ordenarEventos(filtrarEventos(…), …)</code>. En la plantilla se escribe el nombre de la referencia, <b>sin</b> <code>.value</code>.",
  casos:()=>CASOS_BUS,
  extraError:v=>pistaValueBus(v),
  extra(l,v){
    const pv=pistaValueBus(v); if(pv)return pv;
    if(!l[0].ok&&/filtrarEventos/.test(v[1])&&!/ordenarEventos/.test(v[1]))return "La lista está filtrada pero no ordenada: pasa el resultado de <code>filtrarEventos()</code> a <code>ordenarEventos()</code>.";
    if(/^\s*eventos\s*$/.test(v[4]))return "El <code>v-for</code> recorre todos los eventos: debe recorrer la lista calculada, <code>eventosVisibles</code>, para que se apliquen la búsqueda y el orden.";
    if(l[0].ok&&!l[3].ok)return "El catálogo no reacciona al buscador: revisa el <code>v-model</code> del campo de búsqueda.";
    return "";
  }},
 {id:"cb",b:"integracion",tipo:"test",t:"Callbacks y funciones puras",
  req:["Responde a las cuatro preguntas sobre el código que acabas de conectar."],
  preguntas:[
   ["En <code>computed(() =&gt; obtenerCategorias(eventos.value))</code>, ¿qué recibe <code>computed()</code>?",
    ["Una función: Vue la ejecuta cuando necesita el valor y la vuelve a ejecutar cuando cambia <code>eventos</code>.","El array de categorías, calculado una sola vez al crear el componente.","Una copia de la referencia <code>eventos</code>."],0,
    "Es un callback: <code>computed()</code> guarda la función y decide cuándo llamarla. Si se escribiera el resultado en lugar de la función, el valor no se actualizaría nunca."],
   ["¿Cuál de estos callbacks es <b>asíncrono</b>?",
    ["El que recibe <code>filter()</code> dentro de <code>filtrarEventos()</code>.","El que recibe <code>onMounted()</code> en la A04.05.","El que recibe <code>sort()</code> dentro de <code>ordenarEventos()</code>."],1,
    "Los de <code>filter()</code> y <code>sort()</code> se ejecutan inmediatamente, antes de que termine la llamada. El de <code>onMounted()</code> se ejecuta más tarde, cuando Vue ha colocado el componente en la página."],
   ["¿Por qué <code>ordenarEventos()</code> ordena una copia?",
    ["Porque <code>sort()</code> modifica el array sobre el que se llama, y se cambiaría el orden de <code>eventos</code> para toda la aplicación.","Porque <code>sort()</code> no funciona con arrays de objetos.","Porque así se ordena más rápido."],0,
    "<code>sort()</code> ordena «en el sitio». Copiar con <code>[...eventos]</code> mantiene la función sin efectos secundarios, como debe ser todo lo que se ejecuta dentro de un <code>computed()</code>."],
   ["¿Qué ventaja tiene que <code>filtrarEventos()</code> reciba los filtros como parámetro en lugar de leer ella misma las referencias de <code>App.vue</code>?",
    ["Es una función pura: se puede probar sin la página ni Vue, con cualquier lista y cualquier filtro, como hace este laboratorio.","Es obligatorio en TypeScript.","Así no hace falta <code>filter()</code>."],0,
    "Con los mismos argumentos devuelve siempre lo mismo y no toca nada de fuera. Por eso vive en <code>utils/colecciones.ts</code> y las referencias del buscador se quedan en <code>App.vue</code>."]
  ],
  pista:"Piensa en <b>cuándo</b> se ejecuta cada función y en si cambia algo que esté fuera de ella."},
 {id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 11",
  req:["Se ejecutan las pruebas del paso 11 sobre <b>tu</b> código de todos los retos y sobre las funciones de la A05.01 de tu punto de partida."],
  pista:"Revisa qué prueba falla y vuelve al bloque correspondiente.",
  casos:()=>CASOS_BUS.concat([CASO_ALTA])}
];

const TIPOS_AYUDA={categorias:0,filtros:1,orden:1,resumen:1,integracion:1};
function programa(o,sobre){
  const t=huecos(o,"bus",sobre).map(sinTipos);
  return DATOS+libreria(o,sobre)+VUE_SIM+"const eventosDatos = eventos;\n{\n"+APP.replace(/@(\d)@/g,(m,k)=>t[+k])+"}\n";
}
function ayudaBloque(p){return p in TIPOS_AYUDA?htmlDatos():"";}
