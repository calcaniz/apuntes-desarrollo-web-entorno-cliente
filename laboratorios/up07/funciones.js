/* ================= Catálogo de funciones de la UP07 ================= */
Object.assign(FN,{
 ea:{lab:"a0701",modulo:"services/peticiones.ts",nombre:"crearErrorApi",
  cab:"export const crearErrorApi = async (respuesta: Response): Promise<ErrorApi> => {",js:"const crearErrorApi = async (respuesta) => {",
  ref:'const mensaje = `El servidor ha respondido con el código ${respuesta.status}.`;\n\ntry {\n  const datos = await respuesta.json();\n  return new ErrorApi(datos.error ?? mensaje, respuesta.status, datos.campos);\n} catch {\n  return new ErrorApi(mensaje, respuesta.status);\n}'},
 pe:{lab:"a0701",modulo:"services/peticiones.ts",nombre:"pedir",
  cab:"export const pedir = async (ruta: string, opciones: RequestInit = {}): Promise<Response> => {",js:"const pedir = async (ruta, opciones = {}) => {",
  ref:'const respuesta = await fetch(`${URL_API}${ruta}`, opciones);\n\nif (!respuesta.ok) {\n  throw await crearErrorApi(respuesta);\n}\n\nreturn respuesta;'},
 lj7:{lab:"a0701",modulo:"services/peticiones.ts",nombre:"leerJson",
  cab:"export const leerJson = async (ruta: string, signal?: AbortSignal): Promise<unknown> => {",js:"const leerJson = async (ruta, signal) => {",
  ref:'const respuesta = await pedir(ruta, {\n  headers: { Accept: "application/json" },\n  signal,\n});\n\nreturn respuesta.json();'},
 rc:{lab:"a0701",modulo:"App.vue",nombre:"refrescarCatalogo",
  cab:"async function refrescarCatalogo(): Promise<void> {",js:"async function refrescarCatalogo() {",
  ref:'if (estadoCarga.value !== "listo") {\n  return;\n}\n\ntry {\n  eventos.value = await cargarEventos();\n  actualizacion.value = `Actualizado a las ${new Date().toLocaleTimeString("es-ES")}.`;\n} catch {\n  actualizacion.value = "No se han podido actualizar los datos. Se muestran los últimos recibidos.";\n}'},

 ej:{lab:"a0702",modulo:"services/peticiones.ts",nombre:"enviarJson",
  cab:'export const enviarJson = async (metodo: "POST" | "PUT" | "PATCH", ruta: string, datos: unknown): Promise<unknown> => {',js:"const enviarJson = async (metodo, ruta, datos) => {",
  ref:'const respuesta = await pedir(ruta, {\n  method: metodo,\n  headers: { "Content-Type": "application/json", Accept: "application/json" },\n  body: JSON.stringify(datos),\n});\n\nreturn respuesta.json();'},
 ne:{lab:"a0702",modulo:"services/catalogo.ts",nombre:"crearEvento",
  cab:"export const crearEvento = async (datos: DatosEvento): Promise<IEvento> => {",js:"const crearEvento = async (datos) => {",
  ref:'const creado = await enviarJson("POST", "/eventos", datos);\n\nif (!esEventoValido(creado)) {\n  throw new Error("El evento recibido no tiene el formato esperado.");\n}\n\nreturn creado;'},
 ga:{lab:"a0702",modulo:"App.vue",nombre:"gestionarAltaEvento",
  cab:"async function gestionarAltaEvento(): Promise<void> {",js:"async function gestionarAltaEvento() {",
  ref:'intentoEnvio.value = true;\n\nif (!formularioValido.value || enviando.value) {\n  return;\n}\n\nenviando.value = true;\nerroresServidor.value = {};\nresultadoFormulario.value = "";\n\ntry {\n  const creado = await crearEvento(obtenerDatosEvento());\n  eventos.value = [...eventos.value, creado];\n  resultadoFormulario.value = `El evento "${creado.nombre}" se ha añadido correctamente.`;\n  datosFormulario.value = crearFormularioVacio();\n  intentoEnvio.value = false;\n} catch (error) {\n  erroresServidor.value = error instanceof ErrorApi ? error.campos : {};\n  resultadoFormulario.value = mensajeDeError(error);\n} finally {\n  enviando.value = false;\n}'},
 br:{lab:"a0702",modulo:"App.vue",nombre:"borrarResena",
  cab:"async function borrarResena(resenaId: number): Promise<void> {",js:"async function borrarResena(resenaId) {",
  ref:'const anteriores = resenas.value;\nresenas.value = anteriores.filter((resena) => resena.id !== resenaId);\n\ntry {\n  await eliminarResena(resenaId);\n} catch (error) {\n  resenas.value = anteriores;\n  mensaje.value = `No se ha podido borrar la reseña. ${mensajeDeError(error)}`;\n}'},

 cr:{lab:"a0703",modulo:"services/peticiones.ts",nombre:"construirRuta",
  cab:"export const construirRuta = (ruta: string, parametros: Record<string, string>): string => {",js:"const construirRuta = (ruta, parametros) => {",
  ref:'const consulta = new URLSearchParams();\n\nfor (const [nombre, valor] of Object.entries(parametros)) {\n  if (valor.trim() !== "") {\n    consulta.set(nombre, valor.trim());\n  }\n}\n\nconst texto = consulta.toString();\n\nreturn texto === "" ? ruta : `${ruta}?${texto}`;'},
 sc:{lab:"a0703",modulo:"services/catalogo.ts",nombre:"subirCartel",
  cab:"export const subirCartel = async (eventoId: number, archivo: File): Promise<IEvento> => {",js:"const subirCartel = async (eventoId, archivo) => {",
  ref:'const formulario = new FormData();\nformulario.append("cartel", archivo);\n\nconst respuesta = await pedir(`/eventos/${eventoId}/cartel`, {\n  method: "POST",\n  body: formulario,\n});\nconst evento: unknown = await respuesta.json();\n\nif (!esEventoValido(evento)) {\n  throw new Error("El evento recibido no tiene el formato esperado.");\n}\n\nreturn evento;'},
 lp:{lab:"a0703",modulo:"services/catalogo.ts",nombre:"leerPrograma",
  cab:"export const leerPrograma = (xml: string): IActuacion[] => {",js:"const leerPrograma = (xml) => {",
  ref:'const documento = new DOMParser().parseFromString(xml, "application/xml");\n\nif (documento.querySelector("parsererror") !== null) {\n  throw new Error("El programa recibido no es un XML válido.");\n}\n\nreturn [...documento.querySelectorAll("actuacion")].map((elemento) => ({\n  hora: elemento.getAttribute("hora") ?? "",\n  escenario: elemento.getAttribute("escenario") ?? "",\n  titulo: elemento.textContent?.trim() ?? "",\n}));'},
 de:{lab:"a0703",modulo:"utils/descargas.ts",nombre:"descargar",
  cab:"export const descargar = (contenido: Blob, nombre: string): void => {",js:"const descargar = (contenido, nombre) => {",
  ref:'const url = URL.createObjectURL(contenido);\nconst enlace = document.createElement("a");\n\nenlace.href = url;\nenlace.download = nombre;\nenlace.click();\n\nURL.revokeObjectURL(url);'},

 pr:{lab:"a0704",modulo:"services/peticiones.ts",nombre:"pedirConReintentos",
  cab:"export const pedirConReintentos = async (ruta: string, opciones: RequestInit = {}, intentos = 3): Promise<Response> => {",js:"const pedirConReintentos = async (ruta, opciones = {}, intentos = 3) => {",
  ref:'for (let intento = 1; ; intento++) {\n  try {\n    return await pedir(ruta, opciones);\n  } catch (error) {\n    const esTemporal =\n      error instanceof TypeError || (error instanceof ErrorApi && error.codigo >= 500);\n\n    if (!esTemporal || intento === intentos) {\n      throw error;\n    }\n\n    await esperar(500 * 2 ** (intento - 1));\n  }\n}'},
 me7:{lab:"a0704",modulo:"utils/errores.ts",nombre:"mensajeDeError",
  cab:"export const mensajeDeError = (error: unknown): string => {",js:"const mensajeDeError = (error) => {",
  ref:'if (!(error instanceof Error)) {\n  return "Se ha producido un error desconocido.";\n}\n\nif (error.name === "AbortError") {\n  return "La operación se ha cancelado.";\n}\n\nif (error instanceof TypeError) {\n  return navigator.onLine\n    ? "No se ha podido conectar con el servidor."\n    : "No tienes conexión a Internet.";\n}\n\nreturn error.message;'},
 co:{lab:"a0704",modulo:"utils/compartir.ts",nombre:"compartirEvento",
  cab:"export const compartirEvento = async (evento: IEvento, url: string): Promise<string> => {",js:"const compartirEvento = async (evento, url) => {",
  ref:'const texto = generarEtiqueta(evento);\n\nif (typeof navigator.share === "function") {\n  await navigator.share({ title: evento.nombre, text: texto, url });\n  return "Evento compartido.";\n}\n\nif (navigator.clipboard !== undefined) {\n  await navigator.clipboard.writeText(`${texto} ${url}`);\n  return "Enlace copiado.";\n}\n\nreturn `Copia este enlace: ${url}`;'}
});

/* ----- código que ya existe en el proyecto ----- */
const CTE_API=CTE_VALIDAR.split("\n").slice(0,2).join("\n")+"\n"+[
 'const URL_API = "'+URL_BASE+'";',
 'class ErrorApi extends Error { constructor(mensaje, codigo, campos = {}) { super(mensaje); this.name = "ErrorApi"; this.codigo = codigo; this.campos = campos; } }',
 'const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));',
 'const generarEtiqueta = (e) => `${e.nombre} · ${e.fecha.split("-").reverse().join("/")} · ${e.precioEntrada === 0 ? "Gratuito" : e.precioEntrada.toFixed(2).replace(".", ",") + " €"}`;',
 'const lista = async (ruta, valido, signal, error) => { const d = await leerJson(ruta, signal); if (!Array.isArray(d)) { throw new Error(error); } return d.filter(valido); };',
 'const cargarEventos = (signal) => lista("/eventos", esEventoValido, signal, "Los eventos recibidos no tienen el formato esperado.");',
 'const cargarResenas = (signal) => lista("/resenas", esResenaValida, signal, "Las reseñas recibidas no tienen el formato esperado.");',
 'const cargarCatalogo = async (signal) => { const [eventos, resenas] = await Promise.all([cargarEventos(signal), cargarResenas(signal).catch(() => [])]); return { eventos, resenas }; };',''].join("\n");
const CTE_MENSAJE='const mensajeDeError = (error) => !(error instanceof Error) ? "Se ha producido un error desconocido." : error.name === "AbortError" ? "La operación se ha cancelado." : error instanceof TypeError ? "No se ha podido conectar con el servidor." : error.message;\n';
const CTE_LEER='const leerJson = async (ruta, signal) => { const r = await pedir(ruta, { headers: { Accept: "application/json" }, signal }); return r.json(); };\n';

const CSS7=`
.barra-datos{display:flex;gap:1rem;align-items:center;min-height:2.4rem;margin:.5rem 0;color:#7a3d10}
.barra-datos p{margin:0}
.lista-resenas{display:grid;gap:.5rem;padding:0;list-style:none}
.lista-resenas li{display:flex;justify-content:space-between;gap:1rem;padding:.5rem .8rem;border:1px solid #ead9cb;border-radius:.6rem;background:#fff}
.boton-accion{margin:.4rem .3rem 0 0;padding:.35rem .7rem;border:1px solid #d9c3ad;border-radius:999px;background:#fff;color:#7a3d10;font:inherit;font-size:.85rem;cursor:pointer}
.error-campo{margin:.25rem 0 0;font-size:.85rem;color:#a52a2a}
.boton-formulario:disabled{opacity:.5}
`;
/* o: {alta, resenas, barra:[[accion,texto]], botones:[[accion,texto]]} */
let OPC={};
function paginaFestWeb(html){
  let h=html.replace('<div id="catalogo"','<style>'+CSS7+'</style><div id="barra" class="barra-datos"></div><div id="estado-carga" class="estado-carga"></div>\n<div id="catalogo"');
  if(!OPC.alta)return h.replace(/<section\s+class="seccion-formulario"[\s\S]*?<\/section>/,"").replace('</main>',(OPC.resenas||OPC.panel?PANEL():"")+'</main>');
  /* con el formulario de alta: primero los eventos, para verlos cambiar */
  const s=h.match(/<section\s+class="seccion-formulario"[\s\S]*?<\/section>/)[0];
  return h.replace(s,"").replace('</main>',s.replace(/minlength="3"|required/g,"")+PANEL()+'</main>');
}
const PANEL=()=>OPC.resenas?'<section class="seccion-formulario"><h2>Últimas reseñas</h2><ul id="lista-resenas" class="lista-resenas"></ul></section>':OPC.panel?'<section class="seccion-formulario"><h2 id="titulo-panel">'+OPC.panel+'</h2><ul id="panel" class="lista-resenas"></ul></section>':"";

/* App.vue, sin Vue. codigo: funciones propias de la actividad, que ya están hechas */
function app7(codigo){
  const A=simularApp({
   estado:ESTADO_CARGA+'\nconst actualizacion = ref(""), panel = ref([]), enviando = ref(false), erroresServidor = ref({}), resultadoFormulario = ref(""), intentoEnvio = ref(false);\nlet controlCarga = null;\nfunction cancelarCarga() { controlCarga?.abort(); }\n'+
    'async function iniciarCatalogo() { const control = new AbortController(); controlCarga = control; const t = setTimeout(() => control.abort(new Error("La carga ha tardado demasiado.")), 8000); estadoCarga.value = "cargando"; mensajeCarga.value = ""; try { const c = await cargarCatalogo(control.signal); eventos.value = c.eventos; resenas.value = c.resenas; estadoCarga.value = "listo"; } catch (error) { mensajeCarga.value = mensajeDeError(error); estadoCarga.value = "error"; } finally { clearTimeout(t); } }\n'+(codigo||""),
   vista:VISTA_CARGA,cancelar:true,
   arranque:'iniciarCatalogo();'});
  const pinta=[
   'const barra = document.querySelector("#barra"); barra.replaceChildren(...BARRA.map(([a, t]) => { const b = crear("button", "boton-carga", t); b.type = "button"; b.dataset.accion = a; b.addEventListener("click", () => accion(a)); return b; }), crear("p", "", actualizacion.value)); barra.lastChild.id = "actualizacion"; barra.hidden = estadoCarga.value !== "listo";',
   'if (estadoCarga.value === "listo") { document.querySelectorAll("#catalogo .evento").forEach((t) => { const c = t.querySelector(".evento__contenido"); BOTONES.forEach(([a, texto]) => { if (a === "cartel") { const l = crear("label", "boton-accion", texto + " "), i = document.createElement("input"); i.type = "file"; i.accept = "image/png,image/jpeg,image/webp"; i.hidden = true; i.addEventListener("change", () => { if (i.files[0]) { accion(a, Number(t.dataset.eventoId), i.files[0]); } }); l.append(i); c.append(l); return; } const b = crear("button", "boton-accion", texto); b.type = "button"; b.dataset.accion = a; b.addEventListener("click", () => accion(a, Number(t.dataset.eventoId))); c.append(b); }); }); }',
   'const lr = document.querySelector("#lista-resenas"); if (lr) { lr.replaceChildren(...resenas.value.map((r) => { const li = crear("li", "", r.autor + ": " + r.comentario), b = crear("button", "boton-accion", "Borrar"); li.dataset.resenaId = String(r.id); b.type = "button"; b.addEventListener("click", () => borrarResena(r.id)); li.append(b); return li; })); }',
   'const pn = document.querySelector("#panel"); if (pn) { pn.replaceChildren(...panel.value.map((x) => crear("li", "", x))); }',
   'const fo = document.querySelector("#formulario-evento"); if (fo) { const b = fo.querySelector(".boton-formulario"); b.disabled = enviando.value; b.textContent = enviando.value ? "Guardando…" : "Añadir evento"; document.querySelector("#resultado-formulario").textContent = resultadoFormulario.value; Object.entries(CAMPOS_FORM).forEach(([id, k]) => { const c = document.querySelector("#" + id).parentElement; let p = c.querySelector(".error-campo"); if (!p) { p = crear("p", "error-campo", ""); c.append(p); } p.textContent = erroresServidor.value[k] ?? ""; }); }'].join("\n");
  return 'const BARRA = '+JSON.stringify(OPC.barra||[])+', BOTONES = '+JSON.stringify(OPC.botones||[])+', CAMPOS_FORM = { nombre: "nombre", localidad: "localidad", fecha: "fecha", precio: "precioEntrada", aforo: "aforoTotal" };\n'+
   A.replace("montado = true; pintar();",()=>(OPC.alta?FORMULARIO_JS:"")+"montado = true; pintar();").replace("  catalogo.replaceChildren(",()=>"  catalogo.replaceChildren(").replace(/(catalogo\.replaceChildren\([^\n]*\);)\n/,(m,a)=>a+"\n"+pinta+"\n");
}
const FORMULARIO_JS=[
 'const campoF = (id) => document.querySelector("#" + id);',
 'const crearFormularioVacio = () => ({ nombre: "", categoria: "", localidad: "", fecha: "", precio: 0, aforo: 0, destacado: false });',
 'const datosFormulario = { get value() { return { nombre: campoF("nombre").value, categoria: campoF("categoria").value, localidad: campoF("localidad").value, fecha: campoF("fecha").value, precio: campoF("precio").valueAsNumber, aforo: campoF("aforo").valueAsNumber, destacado: campoF("destacado").checked }; }, set value(d) { ["nombre", "categoria", "localidad", "fecha", "precio"].forEach((k) => { campoF(k).value = d[k]; }); campoF("aforo").value = d.aforo || ""; campoF("destacado").checked = d.destacado; } };',
 'const formularioValido = { get value() { const d = datosFormulario.value; return d.nombre.trim().length >= 3 && d.categoria !== "" && d.localidad.trim().length >= 3 && d.fecha !== "" && d.precio >= 0 && Number.isInteger(d.aforo) && d.aforo > 0; } };',
 'const obtenerDatosEvento = () => { const d = datosFormulario.value; return { nombre: d.nombre.trim(), categoria: d.categoria, localidad: d.localidad.trim(), fecha: d.fecha, precioEntrada: d.precio, aforoTotal: d.aforo, destacado: d.destacado }; };',
 'document.querySelector("#formulario-evento").addEventListener("submit", (ev) => { ev.preventDefault(); gestionarAltaEvento(); });',''].join("\n");
const montar7=(cte,codigo)=>{const app=app7(codigo); return (o,sobre)=>cte+app.replace("montado = true;",()=>libreria(o||O_VACIO,sobre)+"montado = true;");};

/* ----- ayudas para las pruebas ----- */
const U=r=>URL_BASE+r;
const tarjetaDe=n=>tarjetas().find(x=>txt(x,".evento__titulo")===n);
const disponDe=n=>{const t=tarjetaDe(n); return t?txt(t,".evento__disponibilidad"):"(sin tarjeta)";};
const accionar=a=>()=>{const b=doc().querySelector('#barra [data-accion="'+a+'"]'); if(!b)return {ok:false,obt:"no aparece el botón"}; b.click();};
const esErrorApi=(m,c,campos)=>r=>({ok:r.estado==="rechazada"&&!!r.error&&r.error.name==="ErrorApi"&&r.error.message===m&&r.error.codigo===c&&(campos===undefined||JSON.stringify(r.error.campos)===JSON.stringify(campos)),obt:describirRes(r)+(r.error&&r.error.name==="ErrorApi"?" (código "+r.error.codigo+(r.error.campos&&Object.keys(r.error.campos).length?", campos "+JSON.stringify(r.error.campos):"")+")":"")});
const ver1=(f,d)=>(r,env)=>{const p=env.peticiones[0]; if(!p)return {ok:false,obt:"no se ha hecho ninguna petición"}; return {ok:!!f(p,r,env),obt:d(p,r,env)};};
const M503="El servidor está ocupado. Inténtalo más tarde.", M500A="El servidor ha tenido un problema.";
