/* ================= A05.01 · Utilidades de formato ================= */
const LAB={id:"A05.01",parte:"a0501",titulo:"Laboratorio de funciones",subtitulo:"Utilidades de formato",KEY:"dwec-a0501-lab-v1",
  propias:["ff","fp","cd","td","ge"],cadena:[],bloqueFinal:"integracion",siguiente:"A05.02",ejemploLibre:'formatearFecha("2027-12-25")'};
const DATOS=[
'const eventos = [',
'  { id: 1, nombre: "Festival Mediterránea", categoria: "Música", localidad: "Gandia, Valencia", fecha: "2027-08-14", imagen: "/imagenes/mediterranea.svg", textoAlternativo: "Escenario del Festival Mediterránea", destacado: true, precioEntrada: 35, aforoTotal: 5000, entradasVendidas: 3200 },',
'  { id: 2, nombre: "Medusa Festival", categoria: "Música electrónica", localidad: "Cullera, Valencia", fecha: "2027-08-16", imagen: "/imagenes/medusa.svg", textoAlternativo: "Escenario del Medusa Festival", destacado: false, precioEntrada: 49.9, aforoTotal: 12000, entradasVendidas: 11970 },',
'  { id: 3, nombre: "Nits al Castell", categoria: "Teatro", localidad: "Xàtiva, Valencia", fecha: "2027-08-21", imagen: "/imagenes/teatro.svg", textoAlternativo: "Representación teatral al aire libre", destacado: false, precioEntrada: 0, aforoTotal: 400, entradasVendidas: 400 }',
'];',''].join("\n");

/* resto de la aplicación: tarjeta (con los huecos @0@…@4@), catálogo, interacción y formulario */
const APP=[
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
'  const boton = document.createElement("button");',
'  boton.classList.add("boton-inscripcion"); boton.type = "button"; boton.dataset.accion = "inscribir"; boton.textContent = "Inscribirme";',
'  contenido.append(',
'    crear("p", "evento__categoria", evento.categoria),',
'    crear("h3", "evento__titulo", evento.nombre),',
'    crear("p", "evento__localidad", evento.localidad),',
'    crear("p", "evento__fecha", @0@),',
'    crear("p", "evento__precio", @1@),',
'    crear("p", "evento__disponibilidad", @2@),',
'    boton',
'  );',
'  if (@3@) {',
'    tarjeta.classList.add("agotado");',
'  }',
'  tarjeta.append(imagen, contenido);',
'  return tarjeta;',
'}',
'const catalogo = document.querySelector("#catalogo");',
'const mensaje = document.querySelector("#mensaje-interaccion");',
'eventos.forEach((evento) => catalogo.append(crearTarjetaEvento(evento)));',
'function gestionarInscripcion(tarjeta, boton) {',
'  const eventoSeleccionado = eventos.find((evento) => evento.id === Number(tarjeta.dataset.eventoId));',
'  if (eventoSeleccionado === undefined) { mensaje.textContent = "No se ha podido identificar el evento."; return; }',
'  tarjeta.classList.add("inscrito"); boton.disabled = true; boton.textContent = "Inscrito";',
'  mensaje.textContent = "Te has inscrito en " + eventoSeleccionado.nombre;',
'}',
'function gestionarInteraccionCatalogo(evento) {',
'  if (!(evento.target instanceof Element)) { return; }',
'  const boton = evento.target.closest(".boton-inscripcion");',
'  if (boton !== null) {',
'    const tarjetaBoton = boton.closest(".evento");',
'    if (tarjetaBoton === null) { return; }',
'    catalogo.querySelectorAll(".evento.inscrito").forEach((t) => t.classList.remove("inscrito"));',
'    catalogo.querySelectorAll(".boton-inscripcion").forEach((b) => { b.disabled = false; b.textContent = "Inscribirme"; });',
'    gestionarInscripcion(tarjetaBoton, boton);',
'    return;',
'  }',
'  const tarjeta = evento.target.closest(".evento");',
'  if (tarjeta === null) { return; }',
'  catalogo.querySelector(".seleccionado")?.classList.remove("seleccionado");',
'  tarjeta.classList.add("seleccionado");',
'  const eventoSeleccionado = eventos.find((evento) => evento.id === Number(tarjeta.dataset.eventoId));',
'  if (eventoSeleccionado !== undefined) {',
'    mensaje.textContent = @4@;',
'  }',
'}',
'catalogo.addEventListener("click", gestionarInteraccionCatalogo);',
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
'  const categoria = String(datos.get("categoria") ?? "");',
'  const localidad = String(datos.get("localidad") ?? "").trim();',
'  const fecha = String(datos.get("fecha") ?? "");',
'  const destacado = datos.has("destacado");',
'  const precio = Number(datos.get("precio"));',
'  const aforo = Number(datos.get("aforo"));',
'  const nuevoEvento = { id: Date.now(), nombre, categoria, localidad, fecha, imagen: "/imagenes/mediterranea.svg", textoAlternativo: "Imagen de " + nombre, destacado, precioEntrada: precio, aforoTotal: aforo, entradasVendidas: 0 };',
'  eventos.push(nuevoEvento);',
'  catalogo.append(crearTarjetaEvento(nuevoEvento));',
'  resultadoFormulario.textContent = `El evento "${nuevoEvento.nombre}" se ha añadido correctamente.`;',
'  formulario.reset();',
'  campoNombre.focus();',
'});',''].join("\n");

const REF_TAR=['formatearFecha(evento.fecha)','formatearPrecio(evento.precioEntrada)','textoDisponibilidad(evento)','calcularDisponibles(evento) === 0','generarEtiqueta(eventoSeleccionado, { mostrarLocalidad: true })'];
const ESQ={
  ff:'// Si la fecha está vacía, devuelve "Fecha por confirmar".\n\n// Separa la fecha por "-", invierte sus partes y únelas con "/".\n',
  fp:'// Si el precio es 0, devuelve "Gratuito".\n\n// Dos decimales, coma decimal y " €" al final.\n',
  cd:'// Entradas que quedan: aforo menos vendidas, nunca menos de 0.\n',
  td:'// Obtén las entradas disponibles con calcularDisponibles().\n\n// 0 → "Agotado" (retorno anticipado).\n\n// Menos de 50 → "¡Últimas N entradas!".\n\n// En otro caso → "N entradas disponibles".\n',
  ge:'// Valores predeterminados de las opciones, con ??.\n\n// La etiqueta siempre empieza por el nombre y la fecha formateada.\n\n// Añade la localidad y el precio según las opciones.\n\n// Une las partes con el separador.\n'
};
const LINEAS_TAR=[
 'function crearTarjetaEvento(evento: IEvento): HTMLElement {',
 '  // … tarjeta, imagen, contenido y botón como en la A04.04 …',
 '  contenido.append(',
 '    crear("p", "evento__categoria", evento.categoria),',
 '    crear("h3", "evento__titulo", evento.nombre),',
 '    crear("p", "evento__localidad", evento.localidad),',
 '    crear("p", "evento__fecha", '+H+'),',
 '    crear("p", "evento__precio", '+H+'),',
 '    crear("p", "evento__disponibilidad", '+H+'),',
 '    boton',
 '  );',
 '',
 '  if ('+H+') {',
 '    tarjeta.classList.add("agotado");',
 '  }',
 '  // …',
 '}',
 '',
 '// En gestionarInteraccionCatalogo(), al seleccionar una tarjeta:',
 'const eventoSeleccionado = eventos.find((evento) => evento.id === Number(tarjeta.dataset.eventoId));',
 '',
 'if (eventoSeleccionado !== undefined) {',
 '  mensaje.textContent = '+H+';',
 '}'
];

const EV={
  med:{id:1,nombre:"Festival Mediterránea",categoria:"Música",localidad:"Gandia, Valencia",fecha:"2027-08-14",precioEntrada:35,aforoTotal:5000,entradasVendidas:3200},
  medusa:{id:2,nombre:"Medusa Festival",categoria:"Música electrónica",localidad:"Cullera, Valencia",fecha:"2027-08-16",precioEntrada:49.9,aforoTotal:12000,entradasVendidas:11970},
  nits:{id:3,nombre:"Nits al Castell",categoria:"Teatro",localidad:"Xàtiva, Valencia",fecha:"2027-08-21",precioEntrada:0,aforoTotal:400,entradasVendidas:400}
};
const ev=(base,cambios)=>Object.assign({},EV[base]||base,cambios||{});
/* cada caso: [descripción de la llamada, función que llama, valor esperado] */
const CASOS={
  ff:[
    ['formatearFecha("2027-08-14")',F=>F.formatearFecha("2027-08-14"),"14/08/2027"],
    ['formatearFecha("2027-01-05")',F=>F.formatearFecha("2027-01-05"),"05/01/2027"],
    ['formatearFecha("2028-12-31")',F=>F.formatearFecha("2028-12-31"),"31/12/2028"],
    ['formatearFecha("")',F=>F.formatearFecha(""),"Fecha por confirmar"]
  ],
  fp:[
    ['formatearPrecio(35)',F=>F.formatearPrecio(35),"35,00 €"],
    ['formatearPrecio(49.9)',F=>F.formatearPrecio(49.9),"49,90 €"],
    ['formatearPrecio(7.5)',F=>F.formatearPrecio(7.5),"7,50 €"],
    ['formatearPrecio(120)',F=>F.formatearPrecio(120),"120,00 €"],
    ['formatearPrecio(0)',F=>F.formatearPrecio(0),"Gratuito"]
  ],
  cd:[
    ['aforo 5000, vendidas 3200',F=>F.calcularDisponibles(ev("med")),1800],
    ['aforo 12000, vendidas 11970',F=>F.calcularDisponibles(ev("medusa")),30],
    ['aforo 400, vendidas 400',F=>F.calcularDisponibles(ev("nits")),0],
    ['aforo 100, vendidas 120 (datos erróneos)',F=>F.calcularDisponibles(ev("nits",{aforoTotal:100,entradasVendidas:120})),0]
  ],
  td:[
    ['0 disponibles (aforo 400, vendidas 400)',F=>F.textoDisponibilidad(ev("nits")),"Agotado"],
    ['30 disponibles',F=>F.textoDisponibilidad(ev("medusa")),"¡Últimas 30 entradas!"],
    ['49 disponibles',F=>F.textoDisponibilidad(ev("nits",{aforoTotal:449})),"¡Últimas 49 entradas!"],
    ['50 disponibles',F=>F.textoDisponibilidad(ev("nits",{aforoTotal:450})),"50 entradas disponibles"],
    ['1800 disponibles',F=>F.textoDisponibilidad(ev("med")),"1800 entradas disponibles"],
    ['aforo 100, vendidas 120 (datos erróneos)',F=>F.textoDisponibilidad(ev("nits",{aforoTotal:100,entradasVendidas:120})),"Agotado"]
  ],
  ge:[
    ['generarEtiqueta(mediterranea), sin opciones: precio sí, localidad no',F=>F.generarEtiqueta(ev("med")),"Festival Mediterránea · 14/08/2027 · 35,00 €"],
    ['generarEtiqueta(mediterranea, { mostrarLocalidad: true })',F=>F.generarEtiqueta(ev("med"),{mostrarLocalidad:true}),"Festival Mediterránea · 14/08/2027 · Gandia, Valencia · 35,00 €"],
    ['generarEtiqueta(mediterranea, { mostrarPrecio: false })',F=>F.generarEtiqueta(ev("med"),{mostrarPrecio:false}),"Festival Mediterránea · 14/08/2027"],
    ['generarEtiqueta(mediterranea, { separador: " | " })',F=>F.generarEtiqueta(ev("med"),{separador:" | "}),"Festival Mediterránea | 14/08/2027 | 35,00 €"],
    ['generarEtiqueta(nits, { mostrarLocalidad: true, mostrarPrecio: false, separador: " / " })',F=>F.generarEtiqueta(ev("nits"),{mostrarLocalidad:true,mostrarPrecio:false,separador:" / "}),"Nits al Castell / 21/08/2027 / Xàtiva, Valencia"],
    ['generarEtiqueta(nits), sin opciones: precio sí (gratuito)',F=>F.generarEtiqueta(ev("nits")),"Nits al Castell · 21/08/2027 · Gratuito"]
  ]
};
const AYUDA={
  ff(l){
    const o=l.map(x=>x.valor);
    if(l.every(x=>x.err))return "";
    if(typeof o[0]==="string"&&/-/.test(o[0]))return "La fecha conserva los guiones: después de separar e invertir las partes hay que unirlas con <code>join(\"/\")</code>.";
    if(typeof o[0]==="string"&&/^2027/.test(o[0]))return "El año aparece al principio: invierte el orden de las partes con <code>reverse()</code> antes de unirlas.";
    if(typeof o[1]==="string"&&/^5\/1\//.test(o[1]))return "Faltan los ceros a la izquierda (<code>05/01/2027</code>). Si usas <code>toLocaleDateString()</code>, necesitarías las opciones <code>day: \"2-digit\"</code> y <code>month: \"2-digit\"</code>; es más sencillo trabajar directamente con la cadena.";
    if(Array.isArray(o[0]))return "La función devuelve un array: <b>TypeScript lo rechazaría</b>, porque debe devolver un <code>string</code>. Une las partes con <code>join()</code>.";
    if(!l[3].ok&&l[0].ok)return "Falta el caso de la cadena vacía: compruébalo al principio y devuelve <code>\"Fecha por confirmar\"</code> (retorno anticipado).";
    return "";
  },
  fp(l){
    const o=l.map(x=>x.valor);
    if(typeof o[0]==="number")return "La función devuelve un <code>number</code>: <b>TypeScript lo rechazaría</b>, porque la firma indica que devuelve un <code>string</code>.";
    if(typeof o[0]==="string"&&/\./.test(o[0]))return "El precio usa punto decimal. <code>toFixed()</code> siempre devuelve punto: sustitúyelo por una coma con <code>replace(\".\", \",\")</code>.";
    if(typeof o[0]==="string"&&/^35 ?€$/.test(nb(o[0])))return "Faltan los decimales: <code>toFixed(2)</code> devuelve el número como texto con dos decimales.";
    if(typeof o[0]==="string"&&/\d€$/.test(nb(o[0])))return "Falta el espacio antes del símbolo <code>€</code>.";
    if(!l[4].ok&&l[0].ok)return "Un precio de <code>0</code> debe mostrarse como <code>\"Gratuito\"</code>: trata ese caso al principio de la función.";
    return "";
  },
  cd(l){
    if(typeof l[0].valor==="string")return "La función devuelve un <code>string</code>: <b>TypeScript lo rechazaría</b>, porque debe devolver un <code>number</code>.";
    if(l[0].ok&&!l[3].ok&&typeof l[3].valor==="number"&&l[3].valor<0)return "Con datos erróneos el resultado es negativo. <code>Math.max(0, valor)</code> devuelve el mayor de los dos números, así que nunca baja de 0.";
    return "";
  },
  td(l){
    if(l[0].ok&&l[1].ok&&!l[3].ok)return "Con 50 entradas el texto debe ser «50 entradas disponibles»: el mensaje de últimas entradas es solo para <b>menos</b> de 50.";
    if(l[0].ok&&l[4].ok&&!l[2].ok)return "Con 49 entradas debe aparecer el mensaje de últimas entradas: revisa la condición.";
    if(l.slice(0,5).every(x=>x.ok)&&!l[5].ok)return "Con datos erróneos (más vendidas que aforo) debe mostrarse «Agotado». Si utilizas <code>calcularDisponibles()</code> en lugar de repetir la resta, este caso queda resuelto.";
    if(!l[1].ok&&typeof l[1].valor==="string"&&/30/.test(l[1].valor))return "Revisa el texto exacto: <code>¡Últimas 30 entradas!</code>, con los dos signos de exclamación.";
    return "";
  },
  ge(l){
    const o=l.map(x=>x.valor);
    if(!l[0].ok&&o[0]==="Festival Mediterránea · 14/08/2027")return "Sin opciones, el precio <b>sí</b> debe aparecer: el valor predeterminado de <code>mostrarPrecio</code> es <code>true</code>. Escribe <code>opciones.mostrarPrecio ?? true</code>.";
    if(l[0].ok&&!l[2].ok&&typeof o[2]==="string"&&/€/.test(o[2]))return "Con <code>mostrarPrecio: false</code> sigue apareciendo el precio. ¿Has usado <code>||</code>? <code>false || true</code> vale <code>true</code>; con <code>??</code> solo se sustituyen <code>null</code> y <code>undefined</code>.";
    if(typeof o[0]==="string"&&/2027-08-14/.test(o[0]))return "La fecha aparece sin formato: reutiliza <code>formatearFecha()</code>.";
    if(typeof o[0]==="string"&&/ 35 ?€|35$/.test(nb(o[0])))return "El precio aparece sin formato: reutiliza <code>formatearPrecio()</code>.";
    if(l[0].ok&&!l[3].ok)return "El separador debe poder cambiarse con la opción <code>separador</code>; si no se indica, vale <code>\" · \"</code>.";
    if(l[0].ok&&!l[1].ok)return "La localidad va entre la fecha y el precio.";
    return "";
  }
};
const ALTA={nombre:"Feria de Cullera",categoria:"Música",localidad:"Cullera",fecha:fechaLocal(30),precio:"0",aforo:"100"};
const CASOS_TARJETA=[
  {desc:"Festival Mediterránea: 14/08/2027 · 35,00 € · 1800 entradas disponibles",hacer:()=>{},
   ver:()=>{const t=tarjetas()[0]; return {ok:txt(t,".evento__fecha")==="14/08/2027"&&txt(t,".evento__precio")==="35,00 €"&&txt(t,".evento__disponibilidad")==="1800 entradas disponibles",obt:resumenTarjeta(t)};}},
  {desc:"Medusa Festival: 49,90 € · ¡Últimas 30 entradas!",hacer:()=>{},
   ver:()=>{const t=tarjetas()[1]; return {ok:txt(t,".evento__precio")==="49,90 €"&&txt(t,".evento__disponibilidad")==="¡Últimas 30 entradas!",obt:resumenTarjeta(t)};}},
  {desc:"Nits al Castell: Gratuito · Agotado · tarjeta con la clase agotado",hacer:()=>{},
   ver:()=>{const t=tarjetas()[2]; return {ok:txt(t,".evento__precio")==="Gratuito"&&txt(t,".evento__disponibilidad")==="Agotado"&&t.classList.contains("agotado"),obt:resumenTarjeta(t)};}},
  {desc:"Solo la tarjeta de Nits al Castell tiene la clase agotado",hacer:()=>{},
   ver:()=>{const a=tarjetas().filter(t=>t.classList.contains("agotado")).map(t=>txt(t,".evento__titulo")); return {ok:a.length===1&&a[0]==="Nits al Castell",obt:a.length?"con .agotado: "+a.join(", "):"ninguna tarjeta tiene .agotado"};}},
  {desc:"Seleccionar el Festival Mediterránea: el mensaje muestra «Festival Mediterránea · 14/08/2027 · Gandia, Valencia · 35,00 €»",hacer:()=>pulsar(tarjetas()[0]),
   ver:()=>({ok:mensajeTxt()==="Festival Mediterránea · 14/08/2027 · Gandia, Valencia · 35,00 €",obt:"«"+mensajeTxt()+"»"})}
];
const CASO_ALTA={desc:"Alta de un evento gratuito con aforo 100: la tarjeta nueva muestra "+aDMA(ALTA.fecha)+" · Gratuito · 100 entradas disponibles",
  hacer:()=>{rellenar(ALTA); enviar();},
  ver:()=>{const ts=tarjetas(), t=ts[ts.length-1]; return {ok:ts.length===4&&txt(t,".evento__fecha")===aDMA(ALTA.fecha)&&txt(t,".evento__precio")==="Gratuito"&&txt(t,".evento__disponibilidad")==="100 entradas disponibles",obt:ts.length===4?resumenTarjeta(t):ts.length+" tarjetas"};}};

const BLOQUES=[
 {id:"fechas",titulo:"1. Fechas",intro:"Escribe el cuerpo de <code>formatearFecha()</code>. Se comprueba llamándola con varias fechas; después, las tarjetas se generan con tu función. (Paso 7.)"},
 {id:"precios",titulo:"2. Precios",intro:"Escribe el cuerpo de <code>formatearPrecio()</code>: dos decimales, coma decimal y el símbolo del euro, o «Gratuito». (Paso 8.)"},
 {id:"disponibilidad",titulo:"3. Disponibilidad",intro:"Escribe el cuerpo de <code>calcularDisponibles()</code> y de <code>textoDisponibilidad()</code>. La segunda debe utilizar la primera. (Paso 9.)"},
 {id:"etiqueta",titulo:"4. Etiqueta",intro:"Escribe el cuerpo de <code>generarEtiqueta()</code>. La etiqueta siempre empieza por el nombre y la fecha formateada. Las opciones que no se indiquen toman su valor predeterminado: <b>la localidad no se muestra, el precio sí</b> y el separador es <code>&quot; · &quot;</code>. Por eso <code>generarEtiqueta(evento)</code>, sin opciones, incluye el precio. Reutiliza las funciones de formato. (Paso 10.)"},
 {id:"integracion",titulo:"5. Integración",intro:"Utiliza las funciones en la tarjeta y en el mensaje de selección, y ejecuta las pruebas del paso 13 sobre <b>tu</b> código completo. (Pasos 11 a 13.)"}
];
const RETOS=[
 {id:"ff",req:["Convierte <code>\"AAAA-MM-DD\"</code> en <code>\"dd/mm/aaaa\"</code>, con los ceros: <code>\"2027-01-05\"</code> → <code>\"05/01/2027\"</code>.", "Si recibe una cadena vacía, devuelve <code>\"Fecha por confirmar\"</code>.", "Devuelve siempre un <code>string</code>."],b:"fechas",tipo:"editor",t:"formatearFecha()",esq:ESQ.ff,
  pista:"<code>fecha.split(\"-\")</code> devuelve <code>[\"2027\", \"08\", \"14\"]</code>. Los arrays tienen un método que invierte el orden de sus elementos y otro que los une en una cadena con el separador indicado.",
  chk:chkFuncion("ff")},
 {id:"fp",req:["Dos decimales, <b>coma</b> decimal, un espacio y el símbolo €: <code>35</code> → <code>\"35,00 €\"</code>.", "Si el precio es <code>0</code>, devuelve <code>\"Gratuito\"</code>.", "Devuelve siempre un <code>string</code>."],b:"precios",tipo:"editor",t:"formatearPrecio()",esq:ESQ.fp,
  pista:"<code>precio.toFixed(2)</code> devuelve <code>\"35.00\"</code>. Cambia el punto por una coma con <code>replace()</code> y añade <code>\" €\"</code> con una plantilla de texto.",
  chk:chkFuncion("fp")},
 {id:"cd",req:["Devuelve <code>aforoTotal − entradasVendidas</code>.", "Nunca devuelve un número negativo: si hay más vendidas que aforo, devuelve <code>0</code>.", "Devuelve un <code>number</code>."],b:"disponibilidad",tipo:"editor",t:"calcularDisponibles()",esq:ESQ.cd,
  pista:"Resta <code>evento.entradasVendidas</code> a <code>evento.aforoTotal</code>. <code>Math.max(0, resultado)</code> evita los valores negativos.",
  chk:chkFuncion("cd")},
 {id:"td",req:["Obtén las entradas con <code>calcularDisponibles(evento)</code>.", "0 → <code>\"Agotado\"</code>.", "De 1 a 49 → <code>\"¡Últimas N entradas!\"</code>, con los dos signos de exclamación.", "50 o más → <code>\"N entradas disponibles\"</code>."],b:"disponibilidad",tipo:"editor",t:"textoDisponibilidad()",esq:ESQ.td,
  pista:"Guarda en una constante el resultado de <code>calcularDisponibles(evento)</code>. Después, tres casos: <code>=== 0</code>, <code>&lt; 50</code> y el resto. Cada uno termina con su propio <code>return</code>.",
  chk:chkFuncion("td")},
 {id:"ge",req:["Siempre empieza por el nombre y la fecha formateada con <code>formatearFecha()</code>.", "Valores por defecto: <code>mostrarLocalidad</code> <code>false</code>, <code>mostrarPrecio</code> <code>true</code> y <code>separador</code> <code>\" · \"</code>.", "Orden de las partes: nombre, fecha, localidad y precio (con <code>formatearPrecio()</code>).", "Usa <code>??</code> para los valores por defecto: con <code>||</code>, <code>mostrarPrecio: false</code> no funcionaría."],b:"etiqueta",tipo:"editor",t:"generarEtiqueta()",esq:ESQ.ge,
  antes:["export interface OpcionesEtiqueta {","  mostrarLocalidad?: boolean;   // si no se indica: false","  mostrarPrecio?: boolean;      // si no se indica: true","  separador?: string;           // si no se indica: \" · \"","}"],
  pista:"Crea un array <code>partes</code> con el nombre y <code>formatearFecha(evento.fecha)</code>. Añade con <code>push()</code> la localidad y el precio formateado si corresponde, y termina con <code>partes.join(separador)</code>. Para los valores predeterminados: <code>opciones.mostrarPrecio ?? true</code>.",
  chk:chkFuncion("ge")},
 {id:"tar",req:["La fecha se muestra con <code>formatearFecha(evento.fecha)</code>.", "El precio, con <code>formatearPrecio(evento.precioEntrada)</code>.", "La disponibilidad, con <code>textoDisponibilidad(evento)</code>.", "La tarjeta recibe la clase <code>agotado</code> solo cuando no quedan entradas.", "Al seleccionar una tarjeta, el mensaje es su etiqueta <b>con la localidad</b>."],b:"integracion",tipo:"huecos",t:"Utilizar las funciones en la tarjeta",lineas:LINEAS_TAR,anchos:[1,1,1,1,1],ref:REF_TAR,
  pista:"Cada hueco es una llamada a una de las funciones de <code>formato.ts</code> con el dato adecuado: <code>evento.fecha</code>, <code>evento.precioEntrada</code> o el propio <code>evento</code>. La tarjeta está agotada cuando <code>calcularDisponibles(evento)</code> vale 0.",
  casos:()=>CASOS_TARJETA,
  extra(lista,v){
    if(!lista[0].ok&&/^\s*evento\.fecha\s*$/.test(v[0]))return "La fecha se muestra tal y como está guardada (<code>AAAA-MM-DD</code>): pásala por <code>formatearFecha()</code>.";
    if(!lista[3].ok&&lista[2].ok)return "Hay más tarjetas marcadas como agotadas: revisa la condición del <code>if</code>.";
    if(!lista[4].ok&&/mostrarLocalidad\s*:\s*false|^\s*generarEtiqueta\(\s*eventoSeleccionado\s*\)\s*$/.test(v[4]))return "El mensaje debe incluir la localidad: pasa la opción <code>{ mostrarLocalidad: true }</code>.";
    return "";
  }},
 {id:"fin",req:["Se ejecutan las pruebas del paso 13 sobre <b>tu</b> código de todos los retos, sin ninguna parte de referencia."],b:"integracion",tipo:"auto",t:"Pruebas del paso 13",
  pista:"Revisa qué prueba falla y vuelve al bloque correspondiente.",
  casos:()=>CASOS_TARJETA.concat([CASO_ALTA])}
];
const AYUDA_IEVENTO=["disponibilidad","etiqueta","integracion"];
const LINEAS_IEVENTO=[
 "export interface IEvento {",
 "  id: number;",
 "  nombre: string;",
 "  categoria: string;",
 "  localidad: string;",
 "  fecha: string;              // \"AAAA-MM-DD\"",
 "  imagen: string;",
 "  textoAlternativo: string;",
 "  destacado: boolean;",
 "  precioEntrada: number;",
 "  aforoTotal: number;",
 "  entradasVendidas: number;",
 "}"
];
function htmlIEvento(){
  return '<details class="ayuda"'+(pestana==="disponibilidad"?" open":"")+'><summary>📘 Recuerda: propiedades de la interfaz IEvento</summary>'+
    '<div class="codigo">'+LINEAS_IEVENTO.map(l=>'<span class="l'+(/precioEntrada|aforoTotal|entradasVendidas/.test(l)?"":" atenuada")+'">'+colorTS(l)+'</span>').join("")+'</div>'+
    '<p>Las tres últimas son las que has añadido en el paso 3. Accede a ellas con el punto: <code>evento.aforoTotal</code>.</p></details>';
}
function programa(o,sobre){
  const t=huecos(o,"tar",sobre).map(sinTipos);
  return DATOS+libreria(o,sobre)+APP.replace(/@(\d)@/g,(m,k)=>t[+k]);
}
function ayudaBloque(p){return AYUDA_IEVENTO.includes(p)?htmlIEvento():"";}
