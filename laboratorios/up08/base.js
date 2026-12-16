// Código que FestWeb ya tiene al empezar la UP08, sin tipos. build.py lo incluye como texto en cada laboratorio.
const URL_API = "http://localhost:3000/api";
class ErrorApi extends Error { constructor(mensaje, codigo, campos = {}) { super(mensaje); this.name = "ErrorApi"; this.codigo = codigo; this.campos = campos; } }
const crearErrorApi = async (r) => { const m = `El servidor ha respondido con el código ${r.status}.`; try { const d = await r.json(); return new ErrorApi(d.error ?? m, r.status, d.campos); } catch { return new ErrorApi(m, r.status); } };
const pedir = async (ruta, opciones = {}) => { const r = await fetch(`${URL_API}${ruta}`, opciones); if (!r.ok) { throw await crearErrorApi(r); } return r; };
const leerJson = async (ruta, signal) => (await pedir(ruta, { headers: { Accept: "application/json" }, signal })).json();
const enviarJson = async (method, ruta, datos) => (await pedir(ruta, { method, headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(datos) })).json();
const mensajeDeError = (error) => !(error instanceof Error) ? "Se ha producido un error desconocido." : error.name === "AbortError" ? "La operación se ha cancelado." : error instanceof TypeError ? (navigator.onLine ? "No se ha podido conectar con el servidor." : "No tienes conexión a Internet.") : error.message;
const cargarEventos = (signal) => leerJson("/eventos", signal);
const cargarEvento = (id, signal) => leerJson(`/eventos/${id}`, signal);
const cargarResenas = (signal) => leerJson("/resenas", signal);
const cargarCatalogo = async (signal) => { const [eventos, resenas] = await Promise.all([cargarEventos(signal), cargarResenas(signal).catch(() => [])]); return { eventos, resenas }; };
const cargarPrograma = async (id, signal) => { const t = await (await pedir(`/eventos/${id}/programa`, { headers: { Accept: "application/xml" }, signal })).text(); return [...new DOMParser().parseFromString(t, "application/xml").querySelectorAll("actuacion")].map((a) => ({ hora: a.getAttribute("hora") ?? "", escenario: a.getAttribute("escenario") ?? "", titulo: a.textContent.trim() })); };
const crearEvento = (datos) => enviarJson("POST", "/eventos", datos);
const eliminarResena = async (id) => { await pedir(`/resenas/${id}`, { method: "DELETE" }); };
const formatearFecha = (f) => f.split("-").reverse().join("/");
const formatearPrecio = (p) => p === 0 ? "Gratuito" : `${p.toFixed(2).replace(".", ",")} €`;
const calcularDisponibles = (e) => Math.max(0, e.aforoTotal - e.entradasVendidas);
const textoDisponibilidad = (e) => { const n = calcularDisponibles(e); return n === 0 ? "Agotado" : n < 50 ? `¡Últimas ${n} entradas!` : `${n} entradas disponibles`; };
const textoValoracion = (l) => l.length === 0 ? "Sin reseñas" : `★ ${(l.reduce((t, r) => t + r.puntuacion, 0) / l.length).toFixed(1).replace(".", ",")} · ${l.length} ${l.length === 1 ? "reseña" : "reseñas"}`;
const obtenerCategorias = (l) => [...new Set(l.map((e) => e.categoria))].sort((a, b) => a.localeCompare(b, "es"));
const filtrarEventos = (l, f) => { const t = f.texto.trim().toLowerCase(); return l.filter((e) => (e.nombre.toLowerCase().includes(t) || e.localidad.toLowerCase().includes(t)) && (f.categoria === "" || e.categoria === f.categoria) && (!f.soloDisponibles || calcularDisponibles(e) > 0)); };
const ordenarEventos = (l, c) => [...l].sort((a, b) => c === "precio-asc" ? a.precioEntrada - b.precioEntrada : c === "precio-desc" ? b.precioEntrada - a.precioEntrada : c === "nombre" ? a.nombre.localeCompare(b.nombre, "es") : a.fecha.localeCompare(b.fecha));
const alternarFavorito = (l, id) => l.includes(id) ? l.filter((x) => x !== id) : [...l, id];
const guardarFavoritos = (ids) => { localStorage.setItem("festweb-favoritos", JSON.stringify(ids)); };
const recuperarFavoritos = () => { try { const d = JSON.parse(localStorage.getItem("festweb-favoritos") ?? "[]"); return Array.isArray(d) ? d.filter((x) => typeof x === "number") : []; } catch { return []; } };
