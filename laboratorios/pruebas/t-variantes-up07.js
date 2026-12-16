/* Variantes de la UP07: cada una es [reto, debe superar el reto, código, texto que debe contener la respuesta] */
(async function(){
const ALTA_INI='intentoEnvio.value = true;\nif (!formularioValido.value) {\n  return;\n}\n';
const V={
"A07.01":[
 ["ea",false,'const datos = await respuesta.json();\nreturn new ErrorApi(datos.error, respuesta.status, datos.campos);',"captura"],
 ["ea",false,'try {\n  const datos = await respuesta.json();\n  throw new ErrorApi(datos.error, respuesta.status, datos.campos);\n} catch (e) {\n  throw e;\n}',"return"],
 ["ea",false,'const mensaje = `El servidor ha respondido con el código ${respuesta.status}.`;\nconst datos = await respuesta.json().catch(() => ({}));\nreturn new ErrorApi(datos.error ?? mensaje, respuesta.status);',"campos"],
 ["ea",true,'const datos: any = await respuesta.json().catch(() => ({}));\nreturn new ErrorApi(datos.error ?? `El servidor ha respondido con el código ${respuesta.status}.`, respuesta.status, datos.campos);',""],
 ["pe",false,'const respuesta = await fetch(ruta, opciones);\nif (!respuesta.ok) {\n  throw await crearErrorApi(respuesta);\n}\nreturn respuesta;',"URL_API"],
 ["pe",false,'const respuesta = await fetch(`${URL_API}${ruta}`, opciones);\nif (!respuesta.ok) {\n  throw crearErrorApi(respuesta);\n}\nreturn respuesta;',"asíncrona"],
 ["pe",false,'return fetch(`${URL_API}${ruta}`, opciones);',"respuesta.ok"],
 ["pe",false,'const respuesta = await fetch(`${URL_API}${ruta}`);\nif (!respuesta.ok) {\n  throw await crearErrorApi(respuesta);\n}\nreturn respuesta;',"opciones"],
 ["pe",false,'const respuesta = await fetch(`${URL_API}${ruta}`, opciones);\nif (!respuesta.ok) {\n  throw await crearErrorApi(respuesta);\n}\nreturn respuesta.json();',"tal como llega"],
 ["pe",true,'const respuesta: Response = await fetch(URL_API + ruta, opciones);\nif (respuesta.ok) {\n  return respuesta;\n}\nconst error = await crearErrorApi(respuesta);\nthrow error;',""],
 ["lj7",false,'const respuesta = await fetch(`${URL_API}${ruta}`, { headers: { Accept: "application/json" }, signal });\nreturn respuesta.json();',"pedir"],
 ["lj7",false,'const respuesta = await pedir(ruta, { headers: { Accept: "application/json" } });\nreturn respuesta.json();',"signal"],
 ["rc",false,'estadoCarga.value = "cargando";\ntry {\n  eventos.value = await cargarEventos();\n  estadoCarga.value = "listo";\n  actualizacion.value = `Actualizado a las ${new Date().toLocaleTimeString("es-ES")}.`;\n} catch {\n  actualizacion.value = "No";\n}',"desaparece"],
 ["rc",false,'eventos.value = cargarEventos();',"await"],
 ["rc",false,'eventos.value = await cargarEventos();\nactualizacion.value = `Actualizado a las ${new Date().toLocaleTimeString("es-ES")}.`;',"try...catch"],
 ["rc",false,'eventos.value = [];\ntry {\n  eventos.value = await cargarEventos();\n} catch {\n  actualizacion.value = "x";\n}',"vacíes"]],
"A07.02":[
 ["ej",false,'const respuesta = await pedir(ruta, { method: metodo, headers: { "Content-Type": "application/json" }, body: datos });\nreturn respuesta.json();',"stringify"],
 ["ej",false,'const respuesta = await pedir(ruta, { method: metodo, headers: { Accept: "application/json" }, body: JSON.stringify(datos) });\nreturn respuesta.json();',"415"],
 ["ej",false,'const respuesta = await pedir(ruta, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) });\nreturn respuesta.json();',"metodo"],
 ["ej",false,'return pedir(ruta, { method: metodo, headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) });',"Devuelve los datos"],
 ["ne",false,'await enviarJson("POST", "/eventos", datos);\nreturn { id: 9, ...datos };',"servidor"],
 ["ne",false,'return enviarJson("POST", "/eventos", datos) as Promise<IEvento>;',"esEventoValido"],
 ["ga",false,ALTA_INI+'const creado = await crearEvento(obtenerDatosEvento());\neventos.value = [...eventos.value, creado];',"enviando"],
 ["ga",false,ALTA_INI+'enviando.value = true;\nerroresServidor.value = {};\ntry {\n  const creado = await crearEvento(obtenerDatosEvento());\n  eventos.value = [...eventos.value, creado];\n  resultadoFormulario.value = `El evento "${creado.nombre}" se ha añadido correctamente.`;\n  datosFormulario.value = crearFormularioVacio();\n  intentoEnvio.value = false;\n} catch (error) {\n  erroresServidor.value = error instanceof ErrorApi ? error.campos : {};\n  resultadoFormulario.value = mensajeDeError(error);\n} finally {\n  enviando.value = false;\n}',"doble clic"],
 ["ga",false,ALTA_INI+'if (enviando.value) {\n  return;\n}\nenviando.value = true;\ntry {\n  const creado = await crearEvento(obtenerDatosEvento());\n  eventos.value = [...eventos.value, creado];\n  resultadoFormulario.value = `El evento "${creado.nombre}" se ha añadido correctamente.`;\n  datosFormulario.value = crearFormularioVacio();\n  enviando.value = false;\n} catch (error) {\n  resultadoFormulario.value = mensajeDeError(error);\n}',"finally"],
 ["ga",false,ALTA_INI+'if (enviando.value) {\n  return;\n}\nenviando.value = true;\ntry {\n  const creado = await crearEvento(obtenerDatosEvento());\n  eventos.value = [...eventos.value, creado];\n  resultadoFormulario.value = `El evento "${creado.nombre}" se ha añadido correctamente.`;\n  datosFormulario.value = crearFormularioVacio();\n} catch (error) {\n  resultadoFormulario.value = mensajeDeError(error);\n} finally {\n  enviando.value = false;\n}',"error.campos"],
 ["br",false,'await eliminarResena(resenaId);\nresenas.value = resenas.value.filter((r) => r.id !== resenaId);',"espera al servidor"],
 ["br",false,'resenas.value = resenas.value.filter((r) => r.id !== resenaId);\nawait eliminarResena(resenaId);',"deshaz"],
 ["br",false,'resenas.value = resenas.value.filter((r) => r.id !== resenaId);',"no se entera"]],
"A07.03":[
 ["cr",false,'const partes = Object.entries(parametros).filter(([, v]) => v.trim() !== "").map(([n, v]) => `${n}=${v}`);\nreturn partes.length === 0 ? ruta : `${ruta}?${partes.join("&")}`;',"codifica"],
 ["cr",false,'return `${ruta}?${new URLSearchParams(parametros)}`;',"vacíos"],
 ["cr",false,'const consulta = new URLSearchParams();\nfor (const [n, v] of Object.entries(parametros)) {\n  if (v.trim()) consulta.set(n, v.trim());\n}\nreturn `${ruta}?${consulta}`;',"interrogación"],
 ["cr",true,'const consulta = new URLSearchParams(Object.entries(parametros).filter(([, valor]) => valor.trim() !== ""));\nreturn consulta.size > 0 ? `${ruta}?${consulta}` : ruta;',""],
 ["sc",false,'const formulario = new FormData();\nformulario.append("cartel", archivo);\nconst r = await pedir(`/eventos/${eventoId}/cartel`, { method: "POST", headers: { "Content-Type": "multipart/form-data" }, body: formulario });\nreturn r.json();',"No escribas"],
 ["sc",false,'const r = await pedir(`/eventos/${eventoId}/cartel`, { method: "POST", body: JSON.stringify({ cartel: archivo }) });\nreturn r.json();',"JSON"],
 ["sc",false,'const formulario = new FormData();\nformulario.append("archivo", archivo);\nconst r = await pedir(`/eventos/${eventoId}/cartel`, { method: "POST", body: formulario });\nreturn r.json();',"cartel"],
 ["lp",false,'const documento = new DOMParser().parseFromString(xml, "application/xml");\nreturn [...documento.querySelectorAll("actuacion")].map((e) => ({ hora: e.getAttribute("hora"), escenario: e.getAttribute("escenario"), titulo: e.textContent }));',"parsererror"],
 ["lp",false,'const documento = new DOMParser().parseFromString(xml, "application/xml");\nif (documento.querySelector("parsererror")) {\n  throw new Error("El programa recibido no es un XML válido.");\n}\nreturn documento.querySelectorAll("actuacion").map((e) => ({ hora: e.getAttribute("hora"), escenario: e.getAttribute("escenario"), titulo: e.textContent }));',"array"],
 ["lp",false,'const documento = new DOMParser().parseFromString(xml, "application/xml");\nreturn Array.from(documento.querySelectorAll("actuacion")).map((e: any) => ({ hora: e.hora, escenario: e.escenario, titulo: e.textContent }));',"atributos"],
 ["de",false,'const enlace = document.createElement("a");\nenlace.href = URL.createObjectURL(contenido);\nenlace.download = nombre;\nenlace.click();',"revokeObjectURL"],
 ["de",false,'const url = URL.createObjectURL(contenido);\nconst enlace = document.createElement("a");\nenlace.href = url;\nenlace.download = nombre;\nURL.revokeObjectURL(url);',"click"],
 ["de",false,'const enlace = document.createElement("a");\nenlace.href = URL.createObjectURL(contenido);\nenlace.click();',"download"]],
"A07.04":[
 ["pr",false,'for (let i = 1; ; i++) {\n  try {\n    return pedir(ruta, opciones);\n  } catch (error) {\n    if (i === intentos) throw error;\n    await esperar(500);\n  }\n}',"return await"],
 ["pr",false,'for (let i = 1; ; i++) {\n  try {\n    return await pedir(ruta, opciones);\n  } catch (error) {\n    if (i === intentos) throw error;\n    await esperar(500);\n  }\n}',"duplica"],
 ["pr",false,'for (let i = 1; ; i++) {\n  try {\n    return await pedir(ruta, opciones);\n  } catch (error) {\n    if (i === intentos) throw error;\n    await esperar(500 * 2 ** (i - 1));\n  }\n}',"404"],
 ["pr",false,'for (let i = 1; ; i++) {\n  try {\n    return await pedir(ruta, opciones);\n  } catch (error) {\n    if (i === intentos || (error instanceof ErrorApi && error.codigo < 500)) throw error;\n    await esperar(500 * 2 ** (i - 1));\n  }\n}',"cancelado"],
 ["pr",true,'try {\n  return await pedir(ruta, opciones);\n} catch (error) {\n  const temporal = error instanceof TypeError || (error instanceof ErrorApi && error.codigo >= 500);\n  if (!temporal || intentos <= 1) {\n    throw error;\n  }\n}\nlet ms = 500;\nfor (let quedan = intentos - 1; quedan > 0; quedan--) {\n  await esperar(ms);\n  ms *= 2;\n  try {\n    return await pedir(ruta, opciones);\n  } catch (error) {\n    if (quedan === 1) throw error;\n  }\n}\nthrow new Error("x");',""],
 ["me7",false,'if (!(error instanceof Error)) {\n  return "Se ha producido un error desconocido.";\n}\nif (error.name === "AbortError") {\n  return "La operación se ha cancelado.";\n}\nif (error.message === "Failed to fetch") {\n  return "No se ha podido conectar con el servidor.";\n}\nreturn error.message;',"tipo"],
 ["me7",false,'if (!(error instanceof Error)) {\n  return "Se ha producido un error desconocido.";\n}\nif (error.name === "AbortError") {\n  return "La operación se ha cancelado.";\n}\nif (error instanceof TypeError) {\n  return "No se ha podido conectar con el servidor.";\n}\nreturn error.message;',"onLine"],
 ["co",false,'const texto = generarEtiqueta(evento);\nawait navigator.share({ title: evento.nombre, text: texto, url });\nreturn "Evento compartido.";',"no existe en todos"],
 ["co",false,'const texto = generarEtiqueta(evento);\nif (navigator.share) {\n  await navigator.share({ title: evento.nombre, text: texto, url });\n  return "Evento compartido.";\n}\nawait navigator.clipboard.writeText(`${texto} ${url}`);\nreturn "Enlace copiado.";',"contextos seguros"],
 ["co",false,'if (navigator.userAgent.includes("Safari")) {\n  return "Evento compartido.";\n}\nreturn "Enlace copiado.";',"navegador"],
 ["co",true,'const texto = generarEtiqueta(evento);\nif ("share" in navigator) {\n  await navigator.share({ title: evento.nombre, text: texto, url });\n  return "Evento compartido.";\n} else if ("clipboard" in navigator) {\n  await navigator.clipboard.writeText(texto + " " + url);\n  return "Enlace copiado.";\n}\nreturn "Copia este enlace: " + url;',""]]
};
const out=[], S=ms=>new Promise(r=>setTimeout(r,ms)), q=s=>document.querySelector(s); let mal=0;
try{
 await S(600); const L=window.__lab, b=q('[data-act="p-defecto"]'); if(b){b.click(); await S(200);}
 const id=document.title.match(/A07\.0\d/)[0];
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
