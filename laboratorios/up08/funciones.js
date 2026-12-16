/* ================= Archivos y funciones de la UP08 =================
   sfc: archivo .vue completo · tpl: texto (CSS) · fin: bloque que no se cierra con «};» */
const sfc=(lab,carpeta,nombre,fuente)=>({lab,modulo:carpeta+"/"+nombre+".vue",nombre,sfc:true,cab:"// "+(carpeta?carpeta+"/":"")+nombre+".vue",cierre:"",js:"",ref:FUENTES[(fuente||nombre)+".vue"]});
Object.assign(FN,{
 be:sfc("a0801","components","BuscadorEventos"),
 pc:sfc("a0801","components","PanelContenido"),
 up:{lab:"a0801",modulo:"composables/usePeticion.ts",nombre:"usePeticion",cierre:"}",
  cab:"export function usePeticion<T>(pedirDatos: (signal: AbortSignal) => Promise<T>, limite = 8000) {",js:"const usePeticion = (pedirDatos, limite = 8000) => {",
  ref:'const datos = shallowRef<T | null>(null);\nconst estado = ref<EstadoPeticion>("cargando");\nconst mensaje = ref("");\nlet control: AbortController | null = null;\n\nasync function cargar(): Promise<void> {\n  control?.abort();\n\n  const actual = new AbortController();\n  control = actual;\n  const temporizador = setTimeout(() => {\n    actual.abort(new Error("La petición ha tardado demasiado."));\n  }, limite);\n\n  estado.value = "cargando";\n  mensaje.value = "";\n\n  try {\n    const recibidos = await pedirDatos(actual.signal);\n\n    if (actual === control) {\n      datos.value = recibidos;\n      estado.value = "listo";\n    }\n  } catch (error) {\n    if (actual === control) {\n      mensaje.value = mensajeDeError(error);\n      estado.value = "error";\n    }\n  } finally {\n    clearTimeout(temporizador);\n  }\n}\n\nfunction cancelar(): void {\n  control?.abort();\n}\n\nonScopeDispose(cancelar);\n\nreturn { datos, estado, mensaje, cargar, cancelar };'},
 pp:sfc("a0801","components","PanelPrograma"),

 ru:{lab:"a0802",modulo:"router/index.ts",nombre:"rutas",cierre:"];",fin:"];",
  cab:"export const rutas: RouteRecordRaw[] = [",js:"const rutas = () => [",
  ref:'  { path: "/", name: "catalogo", component: CatalogoView, meta: { titulo: "Próximos eventos" } },\n  {\n    path: "/eventos/:id(\\\\d+)",\n    name: "evento",\n    component: () => import("../views/EventoView.vue"),\n    props: (ruta) => ({ id: Number(ruta.params.id) }),\n    meta: { titulo: "Evento" },\n  },\n  { path: "/alta", name: "alta", component: () => import("../views/AltaView.vue"), meta: { titulo: "Añadir un evento" } },\n  { path: "/:ruta(.*)*", name: "no-encontrada", component: () => import("../views/NoEncontradaView.vue"), meta: { titulo: "Página no encontrada" } },'},
 ti:{lab:"a0802",modulo:"router/index.ts",nombre:"ponerTitulo",cierre:"});",
  cab:"router.afterEach((destino) => {",js:"const ponerTitulo = (destino) => {",
  ref:'document.title = `${destino.meta.titulo ?? "Inicio"} · FestWeb`;'},
 ca:sfc("a0802","components","EventoCard"),
 ev:sfc("a0802","views","EventoView","EventoView2"),
 al:sfc("a0802","views","AltaView","AltaView2"),

 fa:{lab:"a0803",modulo:"stores/favoritos.ts",nombre:"useFavoritosStore",cierre:"});",fin:"});",
  cab:'export const useFavoritosStore = defineStore("favoritos", () => {',js:'const useFavoritosStore = defineStore("favoritos", () => {',
  ref:'const ids = ref<number[]>(recuperarFavoritos());\nconst total = computed(() => ids.value.length);\n\nconst esFavorito = (id: number): boolean => ids.value.includes(id);\n\nfunction alternar(id: number): void {\n  ids.value = alternarFavorito(ids.value, id);\n}\n\nwatch(ids, guardarFavoritos);\n\nreturn { ids, total, esFavorito, alternar };'},
 cs:{lab:"a0803",modulo:"stores/catalogo.ts",nombre:"useCatalogoStore",cierre:"});",fin:"});",
  cab:'export const useCatalogoStore = defineStore("catalogo", () => {',js:'const useCatalogoStore = defineStore("catalogo", () => {',
  ref:'const eventos = ref<IEvento[]>([]);\nconst resenas = ref<IResena[]>([]);\nlet iniciado = false;\n\nconst { estado, mensaje, cargar, cancelar } = usePeticion(async (signal) => {\n  const catalogo = await cargarCatalogo(signal);\n  eventos.value = catalogo.eventos;\n  resenas.value = catalogo.resenas;\n});\n\nfunction iniciar(): void {\n  if (!iniciado) {\n    iniciado = true;\n    cargar();\n  }\n}\n\nconst buscarEvento = (id: number): IEvento | undefined =>\n  eventos.value.find((evento) => evento.id === id);\n\nconst resenasDe = (eventoId: number): IResena[] =>\n  resenas.value.filter((resena) => resena.eventoId === eventoId);\n\nfunction agregar(evento: IEvento): void {\n  eventos.value = [...eventos.value, evento];\n}\n\nasync function borrarResena(id: number): Promise<void> {\n  const anteriores = resenas.value;\n  resenas.value = anteriores.filter((resena) => resena.id !== id);\n\n  try {\n    await eliminarResena(id);\n  } catch (error) {\n    resenas.value = anteriores;\n    throw error;\n  }\n}\n\nreturn {\n  eventos, resenas, estado, mensaje,\n  iniciar, cargar, cancelar, buscarEvento, resenasDe, agregar, borrarResena,\n};'},
 ap:sfc("a0803","","App","App3"),
 cv:sfc("a0803","views","CatalogoView","CatalogoView3"),

 tk:{lab:"a0804",modulo:"assets/main.css",nombre:"estilos",cierre:"",tpl:true,cab:"// assets/main.css",js:"",
  ref:':root {\n  color-scheme: light dark;\n  --color-texto: #2d241d;\n  --color-superficie: #ffffff;\n  --color-acento: #b5490f;\n  --color-sobre-acento: #ffffff;\n}\n\n@media (prefers-color-scheme: dark) {\n  :root {\n    --color-texto: #f5ebe2;\n    --color-superficie: #2a211b;\n    --color-acento: #f4a261;\n    --color-sobre-acento: #2d1606;\n  }\n}\n\n.evento {\n  background-color: var(--color-superficie);\n  color: var(--color-texto);\n}\n\n.boton-consulta {\n  background-color: var(--color-acento);\n  color: var(--color-sobre-acento);\n}'},
 tr:{lab:"a0804",modulo:"utils/transiciones.ts",nombre:"conTransicion",
  cab:"export const conTransicion = (cambio: () => void): void => {",js:"const conTransicion = (cambio) => {",
  ref:'const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;\n\nif (typeof document.startViewTransition !== "function" || reducir) {\n  cambio();\n  return;\n}\n\ndocument.startViewTransition(async () => {\n  cambio();\n  await nextTick();\n});'},
 di:{lab:"a0804",modulo:"utils/dialogos.ts",nombre:"activarCierreExterno",
  cab:"export const activarCierreExterno = (dialogo: HTMLDialogElement): void => {",js:"const activarCierreExterno = (dialogo) => {",
  ref:'if ("closedBy" in HTMLDialogElement.prototype) {\n  dialogo.closedBy = "any";\n  return;\n}\n\ndialogo.addEventListener("click", (evento) => {\n  const caja = dialogo.getBoundingClientRect();\n  const fuera =\n    evento.clientX < caja.left ||\n    evento.clientX > caja.right ||\n    evento.clientY < caja.top ||\n    evento.clientY > caja.bottom;\n\n  if (evento.target === dialogo && fuera) {\n    dialogo.close();\n  }\n});'}
});
const CTE=INICIO_VUE+BASE8;
/* archivos que el laboratorio da hechos: {Nombre: archivo de festweb/} */
const fijas=l=>Object.entries(l).map(([n,f])=>componente(n,FUENTES[f+".vue"],false)).join("");
const componentesDe=(fijos)=>Object.keys(fijos).concat(todasLasFunciones().filter(id=>FN[id].sfc).map(id=>FN[id].nombre));
const ROUTER='const router = createRouter({ history: createWebHistory(), routes: rutas(), scrollBehavior: () => false });\nrouter.afterEach((destino) => { ponerTitulo(destino); });\n';
/* o: {fijos, raiz, usar, antes} */
const montar8=m=>(o,sobre)=>CTE+fijas(m.fijos)+libreria(o||O_VACIO,sobre)+(m.antes||"")+montarApp(m.raiz||"App",componentesDe(m.fijos),m.usar);
/* programa con una aplicación de prueba, escrita como archivo .vue */
const montarPrueba=m=>(o,sobre,app)=>CTE+fijas(m.fijos)+libreria(o||O_VACIO,sobre)+componente("AppPrueba",app,false)+montarApp("AppPrueba",componentesDe(m.fijos).concat("AppPrueba"),m.usarPrueba||[]);
