/* ================= A05.02 · Buscador del catálogo ================= */
const LAB={id:"A05.02",parte:"a0502",titulo:"Laboratorio de colecciones",subtitulo:"Buscador del catálogo",KEY:"dwec-a0502-lab-v1",
  necesita:["a0501"],cadena:["ff","fp","cd","td","ge"],propias:["oc","fe","oe","cr"],bloqueFinal:"integracion",siguiente:"A05.03",
  ejemploLibre:'filtrarEventos(eventos, { texto: "festival", categoria: "", soloDisponibles: false })'};

const DATOS="const eventos = [\n"+EVENTOS_UP05.map(e=>"  "+JSON.stringify(e)).join(",\n")+"\n];\n";

const CSS_FESTWEB=CSS_BUSCADOR;
function paginaFestWeb(html){return html.replace('<div id="catalogo"',HTML_BUSCADOR+'<div id="catalogo"');}

/* aplicación: tarjeta (A05.01), buscador (huecos @0@…@4@), selección y formulario */
const APP=[
'const catalogo = document.querySelector("#catalogo");',
'const mensaje = document.querySelector("#mensaje-interaccion");',
'const campoBusqueda = document.querySelector("#busqueda");',
'const selectorCategoria = document.querySelector("#filtro-categoria");',
'const selectorOrden = document.querySelector("#orden");',
'const casillaDisponibles = document.querySelector("#solo-disponibles");',
'const resumen = document.querySelector("#resumen-catalogo");',
'function crearTarjetaEvento(evento) {',
'  const tarjeta = document.createElement("article");',
'  tarjeta.classList.add("evento");',
'  tarjeta.dataset.eventoId = evento.id.toString();',
'  if (evento.destacado) { tarjeta.classList.add("destacado"); }',
'  const imagen = document.createElement("img");',
'  imagen.src = evento.imagen; imagen.alt = evento.textoAlternativo;',
'  const contenido = document.createElement("div");',
'  contenido.classList.add("evento__contenido");',
'  const crear = (etiqueta, clase, texto) => { const e = document.createElement(etiqueta); e.classList.add(clase); e.textContent = texto; return e; };',
'  contenido.append(',
'    crear("p", "evento__categoria", evento.categoria),',
'    crear("h3", "evento__titulo", evento.nombre),',
'    crear("p", "evento__localidad", evento.localidad),',
'    crear("p", "evento__fecha", formatearFecha(evento.fecha)),',
'    crear("p", "evento__precio", formatearPrecio(evento.precioEntrada)),',
'    crear("p", "evento__disponibilidad", textoDisponibilidad(evento))',
'  );',
'  if (calcularDisponibles(evento) === 0) { tarjeta.classList.add("agotado"); }',
'  tarjeta.append(imagen, contenido);',
'  return tarjeta;',
'}',
'function leerFiltros() {',
'  return { texto: campoBusqueda.value, categoria: selectorCategoria.value, soloDisponibles: casillaDisponibles.checked };',
'}',
'function leerOrden() {',
'  return selectorOrden.value;',
'}',
'function rellenarCategorias() {',
'  const categorias = @0@;',
'  const actual = selectorCategoria.value;',
'  selectorCategoria.replaceChildren(new Option("Todas", ""), ...categorias.map((categoria) => new Option(categoria, categoria)));',
'  selectorCategoria.value = categorias.includes(actual) ? actual : "";',
'}',
'function aplicarFiltros() {',
'  const filtros = leerFiltros();',
'  const orden = leerOrden();',
'  const lista = @1@;',
'  catalogo.replaceChildren(...@2@);',
'  pintarResumen(lista);',
'}',
'function pintarResumen(lista) {',
'  if (lista.length === 0) {',
'    resumen.textContent = "No hay eventos que coincidan con la búsqueda.";',
'    return;',
'  }',
'  const datos = @3@;',
'  const palabra = datos.total === 1 ? "evento" : "eventos";',
'  resumen.textContent = `${datos.total} ${palabra} · ${datos.entradas} entradas disponibles · precio medio ${formatearPrecio(datos.precioMedio)}`;',
'}',
'campoBusqueda.addEventListener("input", @4@);',
'selectorCategoria.addEventListener("change", aplicarFiltros);',
'selectorOrden.addEventListener("change", aplicarFiltros);',
'casillaDisponibles.addEventListener("change", aplicarFiltros);',
'rellenarCategorias();',
'aplicarFiltros();',
'catalogo.addEventListener("click", (evento) => {',
'  if (!(evento.target instanceof Element)) { return; }',
'  const tarjeta = evento.target.closest(".evento");',
'  if (tarjeta === null) { return; }',
'  catalogo.querySelector(".seleccionado")?.classList.remove("seleccionado");',
'  tarjeta.classList.add("seleccionado");',
'  const eventoSeleccionado = eventos.find((e) => e.id === Number(tarjeta.dataset.eventoId));',
'  if (eventoSeleccionado !== undefined) {',
'    mensaje.textContent = generarEtiqueta(eventoSeleccionado, { mostrarLocalidad: true });',
'  }',
'});',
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
'  eventos.push(nuevoEvento);',
'  rellenarCategorias();',
'  aplicarFiltros();',
'  resultadoFormulario.textContent = `El evento "${nuevoEvento.nombre}" se ha añadido correctamente.`;',
'  formulario.reset();',
'});',''].join("\n");

const REF_BUS=['obtenerCategorias(eventos)','ordenarEventos(filtrarEventos(eventos, filtros), orden)','lista.map(crearTarjetaEvento)','calcularResumen(lista)','aplicarFiltros'];
const LINEAS_BUS=[
 '// main.ts (las constantes de los controles ya están declaradas)',
 'function rellenarCategorias(): void {',
 '  const categorias = '+H+';',
 '  const actual = selectorCategoria.value;',
 '  selectorCategoria.replaceChildren(',
 '    new Option("Todas", ""),',
 '    ...categorias.map((categoria) => new Option(categoria, categoria))',
 '  );',
 '  selectorCategoria.value = categorias.includes(actual) ? actual : "";',
 '}',
 '',
 'function aplicarFiltros(): void {',
 '  const filtros = leerFiltros();   // { texto, categoria, soloDisponibles }',
 '  const orden = leerOrden();       // "fecha", "precio-asc"…',
 '  const lista = '+H+';',
 '',
 '  catalogo.replaceChildren(...'+H+');',
 '  pintarResumen(lista);',
 '}',
 '',
 'function pintarResumen(lista: IEvento[]): void {',
 '  if (lista.length === 0) {',
 '    resumen.textContent = "No hay eventos que coincidan con la búsqueda.";',
 '    return;',
 '  }',
 '  const datos = '+H+';',
 '  const palabra = datos.total === 1 ? "evento" : "eventos";',
 '  resumen.textContent = `${datos.total} ${palabra} · ${datos.entradas} entradas disponibles · precio medio ${formatearPrecio(datos.precioMedio)}`;',
 '}',
 '',
 'campoBusqueda.addEventListener("input", '+H+');',
 'selectorCategoria.addEventListener("change", aplicarFiltros);',
 'selectorOrden.addEventListener("change", aplicarFiltros);',
 'casillaDisponibles.addEventListener("change", aplicarFiltros);',
 '',
 'rellenarCategorias();',
 'aplicarFiltros();'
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
 {id:"partida",titulo:"0. Punto de partida",partida:true,intro:"Este laboratorio continúa el proyecto de la A05.01: las tarjetas usan <code>formatearFecha()</code>, <code>formatearPrecio()</code>, <code>textoDisponibilidad()</code> y <code>generarEtiqueta()</code>. (Paso 3.)"},
 {id:"categorias",titulo:"1. Categorías",intro:"Escribe el cuerpo de <code>obtenerCategorias()</code>: las categorías distintas, ordenadas alfabéticamente. Rellenarán el selector del buscador. (Paso 4.)"},
 {id:"filtros",titulo:"2. Filtros",intro:"Escribe el cuerpo de <code>filtrarEventos()</code>. Recibe la lista y un objeto con los tres filtros del buscador, y devuelve una lista nueva con los eventos que los cumplen. (Paso 5.)"},
 {id:"orden",titulo:"3. Orden",intro:"Escribe el cuerpo de <code>ordenarEventos()</code>. Devuelve una lista nueva ordenada según el criterio, <b>sin modificar la original</b>. (Paso 6.)"},
 {id:"resumen",titulo:"4. Resumen",intro:"Escribe el cuerpo de <code>calcularResumen()</code>: cuántos eventos hay, cuántas entradas quedan entre todos y el precio medio. (Paso 7.)"},
 {id:"integracion",titulo:"5. Integración",intro:"Conecta las funciones con el buscador de <code>main.ts</code>, responde a las preguntas sobre callbacks y ejecuta las pruebas del paso 10 sobre <b>tu</b> código completo. (Pasos 8 a 10.)"}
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
 {id:"bus",b:"integracion",tipo:"huecos",t:"Conectar el buscador",lineas:LINEAS_BUS,anchos:[1,1,1,1,1],ref:REF_BUS,
  req:["El selector se rellena con <code>obtenerCategorias()</code>.","La lista que se pinta es la filtrada <b>y después</b> ordenada.","El catálogo se pinta transformando cada evento de la lista en su tarjeta.","El resumen se calcula con <code>calcularResumen()</code>.","El buscador vuelve a aplicar los filtros cada vez que se escribe."],
  pista:"Para la lista, anida las llamadas: <code>ordenarEventos(filtrarEventos(…), …)</code>. Para las tarjetas, <code>lista.map(crearTarjetaEvento)</code>. En <code>addEventListener</code> se pasa la función, <b>sin paréntesis</b>.",
  casos:()=>CASOS_BUS,
  extra(l,v){
    if(/\(\s*\)\s*$/.test(v[4]))return "En el último hueco has escrito <code>"+esc(v[4])+"</code>: con paréntesis, la función se ejecuta <b>ahora</b> y se pasa su resultado (<code>undefined</code>). Pasa la función: <code>aplicarFiltros</code>.";
    if(!l[0].ok&&/filtrarEventos/.test(v[1])&&!/ordenarEventos/.test(v[1]))return "La lista está filtrada pero no ordenada: pasa el resultado de <code>filtrarEventos()</code> a <code>ordenarEventos()</code>.";
    if(l[0].ok&&!l[3].ok)return "El catálogo no reacciona al buscador: revisa el último hueco.";
    return "";
  }},
 {id:"cb",b:"integracion",tipo:"test",t:"Callbacks y funciones puras",
  req:["Responde a las cuatro preguntas sobre el código que acabas de conectar."],
  preguntas:[
   ["En <code>campoBusqueda.addEventListener(\"input\", aplicarFiltros)</code>, ¿por qué <code>aplicarFiltros</code> va sin paréntesis?",
    ["Porque se entrega la función al navegador para que la llame cuando ocurra el evento.","Porque da igual ponerlos o no.","Porque las funciones sin parámetros nunca llevan paréntesis."],0,
    "Con paréntesis se ejecutaría en ese momento y se registraría su resultado, <code>undefined</code>. Es un callback: la llamará el navegador más tarde."],
   ["¿Cuál de estos callbacks es <b>asíncrono</b>?",
    ["El que recibe <code>filter()</code> dentro de <code>filtrarEventos()</code>.","El que recibe <code>addEventListener(\"input\", …)</code>.","El que recibe <code>sort()</code> dentro de <code>ordenarEventos()</code>."],1,
    "Los de <code>filter()</code> y <code>sort()</code> se ejecutan inmediatamente, antes de que termine la llamada. El de <code>addEventListener</code> se ejecuta más tarde, cada vez que se escribe."],
   ["¿Por qué <code>ordenarEventos()</code> ordena una copia?",
    ["Porque <code>sort()</code> modifica el array sobre el que se llama, y se cambiaría el orden de <code>eventos</code> para todo el programa.","Porque <code>sort()</code> no funciona con arrays de objetos.","Porque así se ordena más rápido."],0,
    "<code>sort()</code> ordena «en el sitio». Copiar con <code>[...eventos]</code> mantiene la función sin efectos secundarios."],
   ["¿Qué ventaja tiene que <code>filtrarEventos()</code> reciba los filtros como parámetro en lugar de leer ella misma los controles de la página?",
    ["Es una función pura: se puede probar sin la página, con cualquier lista y cualquier filtro, como hace este laboratorio.","Es obligatorio en TypeScript.","Así no hace falta <code>filter()</code>."],0,
    "Con los mismos argumentos devuelve siempre lo mismo y no toca nada de fuera. Por eso vive en <code>utils/colecciones.ts</code> y la lectura de los controles se queda en <code>main.ts</code>."]
  ],
  pista:"Piensa en <b>cuándo</b> se ejecuta cada función y en si cambia algo que esté fuera de ella."},
 {id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 10",
  req:["Se ejecutan las pruebas del paso 10 sobre <b>tu</b> código de todos los retos y sobre las funciones de la A05.01 de tu punto de partida."],
  pista:"Revisa qué prueba falla y vuelve al bloque correspondiente.",
  casos:()=>CASOS_BUS.concat([CASO_ALTA])}
];

const TIPOS_AYUDA={categorias:0,filtros:1,orden:1,resumen:1,integracion:1};
function programa(o,sobre){
  const t=huecos(o,"bus",sobre).map(sinTipos);
  return DATOS+libreria(o,sobre)+APP.replace(/@(\d)@/g,(m,k)=>t[+k]);
}
function ayudaBloque(p){return p in TIPOS_AYUDA?htmlDatos():"";}
