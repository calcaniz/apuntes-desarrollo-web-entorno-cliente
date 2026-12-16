/* Variantes de la UP06: cada una es [reto, debe superar el reto, código, texto que debe contener la respuesta] */
(async function(){
const V={
"A06.01":[
 ["cuenta",false,'let segundos = 3;\nconsole.log(`La venta empieza en ${segundos}`);\nsetInterval(() => { segundos--; console.log(segundos === 0 ? "¡Entradas a la venta!" : `La venta empieza en ${segundos}`); }, 1000);',"clearInterval"],
 ["cuenta",true,'console.log("La venta empieza en 3");\nlet s = 2;\nconst t = setInterval(() => { if (s > 0) { console.log(`La venta empieza en ${s}`); s--; } else { console.log("¡Entradas a la venta!"); clearInterval(t); } }, 1000);',""],
 ["call",false,'function consultarEntradas(eventoId) {\n  let entradas;\n  setTimeout(() => { entradas = 1800; }, 500);\n  return entradas;\n}\nconst entradas = consultarEntradas(1);\nconsole.log("Consulta enviada");\nconsole.log(`Quedan ${entradas} entradas`);',"return"],
 ["call",true,'const consultarEntradas = (eventoId, cb) => { setTimeout(() => cb(1800), 500); };\nconsultarEntradas(1, (n) => console.log(`Quedan ${n} entradas`));\nconsole.log("Consulta enviada");',""],
 ["mm",false,'mensaje.value = texto;\nsetTimeout(() => { mensaje.value = MENSAJE_INICIAL; }, DURACION_MENSAJE);',"clearTimeout"],
 ["mm",false,'clearTimeout(temporizadorMensaje);\nmensaje.value = texto;\nsetTimeout(() => { mensaje.value = MENSAJE_INICIAL; }, DURACION_MENSAJE);',"temporizadorMensaje"],
 ["mm",false,'mensaje = texto;',"mensaje.value"]],
"A06.02":[
 ["usar",false,'console.log("Consultando…");\nconsultarEntradas(eventoId).then((e) => { console.log(`Quedan ${e} entradas`); }).finally(() => { console.log("Consulta terminada"); });',"catch"],
 ["usar",false,'console.log("Consultando…");\nconsultarEntradas(eventoId).then((e) => { console.log(`Quedan ${e} entradas`); }).catch((e) => { console.log(`Error: ${e}`); }).finally(() => { console.log("Consulta terminada"); });',"error.message"],
 ["es",false,'return new Promise((resolve) => {\n  setTimeout(resolve(), ms);\n});',"sin paréntesis|con paréntesis"],
 ["es",false,'new Promise((resolve) => {\n  setTimeout(resolve, ms);\n});',"return"],
 ["es",false,'return new Promise((resolve) => {\n  setTimeout(() => {}, ms);\n});',"pendiente|resolve"],
 ["es",true,'return new Promise<void>((resolve) => setTimeout(() => resolve(), ms));',""],
 ["sp",false,'return esperar(ms).then(() => datos);',"navigator.onLine"],
 ["sp",false,'if (!navigator.onLine) {\n  throw new Error("No hay conexión con el servidor.");\n}\nreturn esperar(ms).then(() => datos);',"antes de devolver"],
 ["sp",true,'return new Promise((resolve, reject) => {\n  setTimeout(() => {\n    if (navigator.onLine) {\n      resolve(datos);\n    } else {\n      reject(new Error("No hay conexión con el servidor."));\n    }\n  }, ms);\n});',""],
 ["ce",false,'return simularPeticion(eventosIniciales, 1500);',"copia"],
 ["ic0",false,'cargando.value = true;\nerrorCarga.value = "";\neventos.value = cargarEventos();\ncargando.value = false;',"promesa"],
 ["ic0",false,'cargando.value = true;\nerrorCarga.value = "";\ncargarEventos().then((d) => { eventos.value = recuperarEventos(d); }).catch((e) => { errorCarga.value = e.message; });\ncargando.value = false;',"finally"],
 ["ic0",false,'cargando.value = true;\nerrorCarga.value = "";\ncargarEventos().then((d) => { eventos.value = recuperarEventos(d); cargando.value = false; });',"catch"],
 ["ic0",false,'cargando.value = true;\ncargarEventos().then((d) => { eventos.value = recuperarEventos(d); }).catch((e: unknown) => { errorCarga.value = e instanceof Error ? e.message : "x"; }).finally(() => { cargando.value = false; });',"anterior"],
 ["ic0",false,'cargando.value = true;\nerrorCarga.value = "";\ncargarEventos().then((d) => { eventos.value = d; }).catch((e) => { errorCarga.value = e.message; }).finally(() => { cargando.value = false; });',"recuperarEventos"]],
"A06.03":[
 ["conv",false,'async function mostrarEntradas(eventoId) {\n  console.log("Consultando…");\n  try {\n    const entradas = consultarEntradas(eventoId);\n    console.log(`Quedan ${entradas} entradas`);\n    await 0;\n  } catch (error) {\n    console.log(`Error: ${error.message}`);\n  } finally {\n    console.log("Consulta terminada");\n  }\n}',"await"],
 ["me",false,'return error.message;',"instanceof"],
 ["me",true,'return error instanceof Error ? error.message : "Se ha producido un error desconocido.";',""],
 ["cc",false,'const eventos = await cargarEventos();\nconst resenas = await cargarResenas().catch(() => []);\nreturn { eventos, resenas };',"Promise.all"],
 ["cc",false,'const [eventos, resenas] = await Promise.all([cargarEventos(), cargarResenas()]);\nreturn { eventos, resenas };',"prescindibles"],
 ["cc",false,'const eventos = cargarEventos();\nconst resenas = cargarResenas();\nreturn { eventos, resenas };',"await"],
 ["cc",true,'const pEventos = cargarEventos();\nconst pResenas = cargarResenas().catch((): IResena[] => []);\nconst eventos = await pEventos;\nconst resenas = await pResenas;\nreturn { eventos, resenas };',""],
 ["cc",true,'const [ev, re] = await Promise.allSettled([cargarEventos(), cargarResenas()]);\nif (ev.status === "rejected") {\n  throw ev.reason;\n}\nreturn { eventos: ev.value, resenas: re.status === "fulfilled" ? re.value : [] };',""],
 ["ic1",false,'estadoCarga.value = "cargando";\nmensajeCarga.value = "";\ntry {\n  const catalogo = cargarCatalogo();\n  eventos.value = recuperarEventos(catalogo.eventos);\n  resenas.value = catalogo.resenas;\n  estadoCarga.value = "listo";\n} catch (error) {\n  mensajeCarga.value = mensajeDeError(error);\n  estadoCarga.value = "error";\n}',"await"],
 ["ic1",false,'const catalogo = await cargarCatalogo();\ntry {\n  eventos.value = recuperarEventos(catalogo.eventos);\n  resenas.value = catalogo.resenas;\n  estadoCarga.value = "listo";\n} catch (error) {\n  mensajeCarga.value = mensajeDeError(error);\n  estadoCarga.value = "error";\n}',"try"],
 ["ic1",false,'try {\n  const catalogo = await cargarCatalogo();\n  eventos.value = recuperarEventos(catalogo.eventos);\n  resenas.value = catalogo.resenas;\n  estadoCarga.value = "listo";\n} catch (error) {\n  mensajeCarga.value = mensajeDeError(error);\n  estadoCarga.value = "error";\n}',"reintentar"]],
"A06.04":[
 ["lj",false,'const respuesta = await fetch(url, { headers: { Accept: "application/json" }, signal });\nreturn respuesta;',"json()"],
 ["lj",false,'const respuesta = fetch(url, { headers: { Accept: "application/json" }, signal });\nreturn respuesta.json();',"await"],
 ["lj",false,'const respuesta = await fetch(url, { headers: { Accept: "application/json" }, signal });\nreturn respuesta.json();',"respuesta.ok"],
 ["lj",false,'const respuesta = await fetch(url, { signal });\nif (!respuesta.ok) {\n  throw new Error(`El servidor ha respondido con el código ${respuesta.status}.`);\n}\nreturn respuesta.json();',"index.html"],
 ["lj",false,'const respuesta = await fetch(url, { headers: { Accept: "application/json" } });\nif (!respuesta.ok) {\n  throw new Error(`El servidor ha respondido con el código ${respuesta.status}.`);\n}\nreturn respuesta.json();',"señal"],
 ["lj",true,'const respuesta = await fetch(url, { headers: new Headers({ Accept: "application/json" }), signal });\nif (respuesta.ok) {\n  const datos: unknown = await respuesta.json();\n  return datos;\n}\nthrow new Error("El servidor ha respondido con el código " + respuesta.status + ".");',""],
 ["ce2",false,'const datos = await leerJson("/datos/eventos.json", signal);\nreturn datos.filter(esEventoValido);',"Array.isArray"],
 ["ce2",false,'const datos = await leerJson("/datos/eventos.json");\nif (!Array.isArray(datos)) {\n  throw new Error("Los eventos recibidos no tienen el formato esperado.");\n}\nreturn datos.filter(esEventoValido);',"signal"],
 ["me2",false,'if (error instanceof Error) {\n  if (error.name === "AbortError") {\n    return "La carga se ha cancelado.";\n  }\n  return error.message;\n}\nreturn "Se ha producido un error desconocido.";',"TypeError"],
 ["ic2",false,'estadoCarga.value = "cargando";\nmensajeCarga.value = "";\ntry {\n  const catalogo = await cargarCatalogo();\n  eventos.value = recuperarEventos(catalogo.eventos);\n  resenas.value = catalogo.resenas;\n  estadoCarga.value = "listo";\n} catch (error) {\n  mensajeCarga.value = mensajeDeError(error);\n  estadoCarga.value = "error";\n}',"AbortController"],
 ["ic2",false,'const control = new AbortController();\ncontrolCarga = control;\nestadoCarga.value = "cargando";\nmensajeCarga.value = "";\ntry {\n  const catalogo = await cargarCatalogo(control.signal);\n  eventos.value = recuperarEventos(catalogo.eventos);\n  resenas.value = catalogo.resenas;\n  estadoCarga.value = "listo";\n} catch (error) {\n  mensajeCarga.value = mensajeDeError(error);\n  estadoCarga.value = "error";\n}',"límite"],
 ["ic2",false,'const control = new AbortController();\ncontrolCarga = control;\nsetTimeout(() => control.abort(new Error("La carga ha tardado demasiado.")), LIMITE_CARGA);\nestadoCarga.value = "cargando";\nmensajeCarga.value = "";\ntry {\n  const catalogo = await cargarCatalogo(control.signal);\n  eventos.value = recuperarEventos(catalogo.eventos);\n  resenas.value = catalogo.resenas;\n  estadoCarga.value = "listo";\n} catch (error) {\n  mensajeCarga.value = mensajeDeError(error);\n  estadoCarga.value = "error";\n}',"clearTimeout"]]
};
const out=[], S=ms=>new Promise(r=>setTimeout(r,ms)), q=s=>document.querySelector(s); let mal=0;
try{
 await S(600); const L=window.__lab, b=q('[data-act="p-defecto"]'); if(b){b.click(); await S(200);}
 const id=document.title.match(/A06\.0\d/)[0];
 for(const [r,esp,cod,con] of V[id]){
  L.upd(o=>{o.retos={};}); L.irA(L.porId[r].b); await S(60);
  q('textarea[data-reto="'+r+'"]').value=cod; L.probar(r); await S(60);
  for(let k=0;k<200&&/Ejecutando las pruebas/.test(q("#fb-"+r).textContent);k++)await S(30);
  const ok=L.estado(L.cargar(),r).ok, t=q("#fb-"+r).innerText, pista=(q("#fb-"+r+" p")||{}).innerText||"";
  const bien=ok===esp&&(esp||new RegExp(con).test(pista)); if(!bien)mal++;
  out.push((bien?"ok  ":"REVISAR ")+r+" · "+(ok?"supera":"falla: "+pista.slice(0,150))+(bien?"":"\n     "+t.slice(0,700)));
 }
 out.push(mal+" por revisar");
}catch(e){out.push("EXC "+e.stack);}
const p=document.createElement("pre"); p.id="RESULT"; p.textContent=out.join("\n"); document.body.appendChild(p);
})();
