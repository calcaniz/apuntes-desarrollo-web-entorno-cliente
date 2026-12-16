/* ================= Catálogo de funciones de la UP06 (A06.02 a A06.04) ================= */
Object.assign(FN,{
 es:{lab:"a0602",modulo:"utils/tiempo.ts",nombre:"esperar",
  cab:"export const esperar = (ms: number): Promise<void> => {",js:"const esperar = (ms) => {",
  ref:'return new Promise((resolve) => {\n  setTimeout(resolve, ms);\n});'},
 sp:{lab:"a0602",modulo:"services/catalogo.ts",nombre:"simularPeticion",
  cab:"const simularPeticion = <T>(datos: T, ms: number): Promise<T> => {",js:"const simularPeticion = (datos, ms) => {",
  ref:'return esperar(ms).then(() => {\n  if (!navigator.onLine) {\n    throw new Error("No hay conexión con el servidor.");\n  }\n\n  return datos;\n});'},
 ce:{lab:"a0602",modulo:"services/catalogo.ts",nombre:"cargarEventos",
  cab:"export const cargarEventos = (): Promise<IEvento[]> => {",js:"const cargarEventos = () => {",
  ref:'return simularPeticion([...eventosIniciales], 1500);'},
 ic0:{lab:"a0602",modulo:"App.vue",nombre:"iniciarCatalogo",
  cab:"function iniciarCatalogo(): void {",js:"function iniciarCatalogo() {",
  ref:'cargando.value = true;\nerrorCarga.value = "";\n\ncargarEventos()\n  .then((datos) => {\n    eventos.value = recuperarEventos(datos);\n  })\n  .catch((error: unknown) => {\n    errorCarga.value =\n      error instanceof Error ? error.message : "Se ha producido un error desconocido.";\n  })\n  .finally(() => {\n    cargando.value = false;\n  });'},

 me:{lab:"a0603",modulo:"utils/errores.ts",nombre:"mensajeDeError",
  cab:"export const mensajeDeError = (error: unknown): string => {",js:"const mensajeDeError = (error) => {",
  ref:'if (error instanceof Error) {\n  return error.message;\n}\n\nreturn "Se ha producido un error desconocido.";'},
 cc:{lab:"a0603",modulo:"services/catalogo.ts",nombre:"cargarCatalogo",
  cab:"export const cargarCatalogo = async (): Promise<DatosCatalogo> => {",js:"const cargarCatalogo = async () => {",
  ref:'const [eventos, resenas] = await Promise.all([\n  cargarEventos(),\n  cargarResenas().catch(() => []),\n]);\n\nreturn { eventos, resenas };'},
 ic1:{lab:"a0603",modulo:"App.vue",nombre:"iniciarCatalogo",
  cab:"async function iniciarCatalogo(): Promise<void> {",js:"async function iniciarCatalogo() {",
  ref:'estadoCarga.value = "cargando";\nmensajeCarga.value = "";\n\ntry {\n  const catalogo = await cargarCatalogo();\n  eventos.value = recuperarEventos(catalogo.eventos);\n  resenas.value = catalogo.resenas;\n  estadoCarga.value = "listo";\n} catch (error) {\n  mensajeCarga.value = mensajeDeError(error);\n  estadoCarga.value = "error";\n}'},

 lj:{lab:"a0604",modulo:"services/peticiones.ts",nombre:"leerJson",
  cab:"export const leerJson = async (url: string, signal?: AbortSignal): Promise<unknown> => {",js:"const leerJson = async (url, signal) => {",
  ref:'const respuesta = await fetch(url, {\n  headers: { Accept: "application/json" },\n  signal,\n});\n\nif (!respuesta.ok) {\n  throw new Error(`El servidor ha respondido con el código ${respuesta.status}.`);\n}\n\nreturn respuesta.json();'},
 ce2:{lab:"a0604",modulo:"services/catalogo.ts",nombre:"cargarEventos",
  cab:"export const cargarEventos = async (signal?: AbortSignal): Promise<IEvento[]> => {",js:"const cargarEventos = async (signal) => {",
  ref:'const datos = await leerJson("/datos/eventos.json", signal);\n\nif (!Array.isArray(datos)) {\n  throw new Error("Los eventos recibidos no tienen el formato esperado.");\n}\n\nreturn datos.filter(esEventoValido);'},
 cc2:{lab:"a0604",modulo:"services/catalogo.ts",nombre:"cargarCatalogo",
  cab:"export const cargarCatalogo = async (signal?: AbortSignal): Promise<DatosCatalogo> => {",js:"const cargarCatalogo = async (signal) => {",
  ref:'const [eventos, resenas] = await Promise.all([\n  cargarEventos(signal),\n  cargarResenas(signal).catch(() => []),\n]);\n\nreturn { eventos, resenas };'},
 me2:{lab:"a0604",modulo:"utils/errores.ts",nombre:"mensajeDeError",
  cab:"export const mensajeDeError = (error: unknown): string => {",js:"const mensajeDeError = (error) => {",
  ref:'if (!(error instanceof Error)) {\n  return "Se ha producido un error desconocido.";\n}\n\nif (error.name === "AbortError") {\n  return "La carga se ha cancelado.";\n}\n\nif (error instanceof TypeError) {\n  return "No se ha podido conectar con el servidor.";\n}\n\nreturn error.message;'},
 ic2:{lab:"a0604",modulo:"App.vue",nombre:"iniciarCatalogo",
  cab:"async function iniciarCatalogo(): Promise<void> {",js:"async function iniciarCatalogo() {",
  ref:'const control = new AbortController();\ncontrolCarga = control;\nconst temporizador = setTimeout(() => {\n  control.abort(new Error("La carga ha tardado demasiado."));\n}, LIMITE_CARGA);\n\nestadoCarga.value = "cargando";\nmensajeCarga.value = "";\n\ntry {\n  const catalogo = await cargarCatalogo(control.signal);\n  eventos.value = recuperarEventos(catalogo.eventos);\n  resenas.value = catalogo.resenas;\n  estadoCarga.value = "listo";\n} catch (error) {\n  mensajeCarga.value = mensajeDeError(error);\n  estadoCarga.value = "error";\n} finally {\n  clearTimeout(temporizador);\n}'}
});
const ESTADO_CARGA='const eventos = ref([]), resenas = ref([]), estadoCarga = ref("cargando"), mensajeCarga = ref("");';
const VISTA_CARGA='{ estado: estadoCarga.value, mensaje: mensajeCarga.value }';
/* errores habituales al escribir código asíncrono */
const usaThen=c=>/\.\s*then\s*\(/.test(c);
