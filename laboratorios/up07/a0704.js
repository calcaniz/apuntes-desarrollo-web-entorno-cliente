/* ================= A07.04 · FestWeb en cualquier navegador ================= */
const LAB={id:"A07.04",parte:"a0704",unidad:"UP07",titulo:"Laboratorio de compatibilidad",subtitulo:"FestWeb en cualquier navegador",KEY:"dwec-a0704-lab-v1",
  necesita:["a0703"],cadena:["ea","pe"],propias:["pr","me7","co"],bloqueFinal:"integracion",siguiente:"",ejemploLibre:'pedirConReintentos("/eventos")'};
OPC={botones:[["compartir","Compartir"]]};
const CTE=CTE_API+'const leerJson = async (ruta, signal) => { const r = await pedirConReintentos(ruta, { headers: { Accept: "application/json" }, signal }); return r.json(); };\n';
programa=montar7(CTE,'async function accion(tipo, id) { const e = eventos.value.find((x) => x.id === id); try { mensaje.value = await compartirEvento(e, "https://festweb.example/eventos/" + id); } catch (error) { mensaje.value = mensajeDeError(error); } }');

const nPet=(r,env)=>env.peticiones.length+(env.peticiones.length===1?" petición":" peticiones")+" · "+(r.valor&&r.valor.status?"se cumple a los "+tiempoTxt(r.t)+" con un "+r.valor.status:describirRes(r));
CASOS_AS.pr=[
 {desc:"Si responde bien a la primera, hace una sola petición",red:api(),llamar:F=>F.pedirConReintentos("/eventos"),ver:(r,env)=>({ok:r.estado==="cumplida"&&r.valor&&r.valor.status===200&&env.peticiones.length===1,obt:nPet(r,env)})},
 {desc:"Dos fallos 503 y después bien: se cumple con 3 peticiones",red:api({fallos:2}),llamar:F=>F.pedirConReintentos("/eventos"),ver:(r,env)=>({ok:r.estado==="cumplida"&&r.valor&&r.valor.status===200&&env.peticiones.length===3,obt:nPet(r,env)})},
 {desc:"Espera 500 ms antes del segundo intento y 1000 ms antes del tercero",red:api({fallos:2}),llamar:F=>F.pedirConReintentos("/eventos"),ver:(r,env)=>{const e=env.peticiones.slice(1).map((p,i)=>p.t-env.peticiones[i].fin); return {ok:e[0]===500&&e[1]===1000,obt:"esperas: "+(e.map(x=>x+" ms").join(", ")||"ninguna")};}},
 {desc:"Si falla siempre, se rinde al tercer intento con el último error",red:api({fallo:500}),llamar:F=>F.pedirConReintentos("/eventos"),ver:(r,env)=>({ok:esErrorApi(M500A,500)(r).ok&&env.peticiones.length===3,obt:nPet(r,env)})},
 {desc:"Un 404 no se repite: volvería a fallar",red:api(),llamar:F=>F.pedirConReintentos("/eventos/99"),ver:(r,env)=>({ok:r.estado==="rechazada"&&r.error&&r.error.codigo===404&&env.peticiones.length===1,obt:nPet(r,env)})},
 {desc:"Si se cancela, no vuelve a intentarlo",red:api(),llamar:(F,env)=>{const c=new (win().AbortController)(); env.poner(()=>c.abort(),100,[],false); return F.pedirConReintentos("/eventos",{signal:c.signal});},ver:(r,env)=>({ok:r.estado==="rechazada"&&r.error&&r.error.name==="AbortError"&&env.peticiones.length===1,obt:nPet(r,env)})}
];
AYUDA_AS.pr=(l,v)=>{
 if(/return\s+pedir\(/.test(v))return "Dentro de un <code>try</code>, escribe <code>return await pedir(…)</code>. Sin <code>await</code>, la función devuelve la promesa antes de que falle y <code>catch</code> no se entera.";
 if(l[1].ok&&!l[2].ok)return "La espera se duplica en cada intento: <code>await esperar(500 * 2 ** (intento - 1))</code> da 500, 1000, 2000…";
 if(l[1].ok&&!l[4].ok)return "Un 404 dirá lo mismo cada vez. Repite solo los fallos temporales: <code>TypeError</code> (sin conexión) y <code>ErrorApi</code> con código 500 o superior.";
 if(l[4].ok&&!l[5].ok)return "Un <code>AbortError</code> significa que alguien ha cancelado: no es un fallo temporal.";
 if(l[1].ok&&!l[3].ok)return "En el último intento, vuelve a lanzar el error en lugar de esperar.";
 return "";
};
const errW=(T,m,n)=>new (win()[T])(m,n);
const VM=(d,f,e,x)=>Object.assign({desc:d+" → \""+e+"\"",llamar:F=>F.mensajeDeError(f()),ver:r=>({ok:r.valor===e,obt:r.estado==="valor"?describir(r.valor):describirRes(r)})},x);
const M_SRV="No se ha podido conectar con el servidor.", M_NET="No tienes conexión a Internet.";
CASOS_AS.me7=[
 VM("Chrome, con el servidor apagado: TypeError \"Failed to fetch\"",()=>errW("TypeError","Failed to fetch"),M_SRV),
 VM("Firefox: TypeError \"NetworkError when attempting to fetch resource.\"",()=>errW("TypeError","NetworkError when attempting to fetch resource."),M_SRV),
 VM("Safari: TypeError \"Load failed\"",()=>errW("TypeError","Load failed"),M_SRV),
 VM("Cualquiera, sin conexión (navigator.onLine es false)",()=>errW("TypeError","Load failed"),M_NET,{enLinea:false}),
 VM("Operación cancelada (AbortError)",()=>errW("DOMException","The operation was aborted.","AbortError"),"La operación se ha cancelado."),
 VM("Error con mensaje del servidor",()=>errW("Error","No existe el evento 99."),"No existe el evento 99."),
 VM("Un valor que no es un Error",()=>"algo raro","Se ha producido un error desconocido.")
];
AYUDA_AS.me7=(l,v)=>/Failed to fetch|Load failed|NetworkError/.test(v)?"El texto del error cambia en cada navegador, y puede cambiar en la próxima versión. El <b>tipo</b> es siempre el mismo: <code>error instanceof TypeError</code>.":l[0].ok&&!l[3].ok?"Dentro del caso <code>TypeError</code>, consulta <code>navigator.onLine</code> para saber si el problema es la conexión o el servidor.":l[5].ok&&!l[0].ok?"Comprueba <code>TypeError</code> antes de devolver <code>error.message</code>.":"";
const URL_EV="https://festweb.example/eventos/4", TX="Jazz al Port · 10/07/2027 · 22,00 €";
const navShare=f=>{const n={_l:[],share:async d=>{n._l.push(d); if(f)throw f();}}; return n;};
const navClip=()=>{const n={_l:[],clipboard:{writeText:async t=>{n._l.push(t);}}}; return n;};
const casoCo=(desc,nav,ver)=>({desc,get nav(){return (this._n=nav());},llamar:F=>F.compartirEvento(EVENTOS[3],URL_EV),ver(r){return ver(r,this._n._l||[]);}});
CASOS_AS.co=[
 casoCo("Con navigator.share (móviles, Safari, Edge): abre el menú de compartir → «Evento compartido.»",()=>navShare(),(r,l)=>({ok:r.valor==="Evento compartido."&&l.length===1&&l[0].url===URL_EV&&l[0].text===TX&&l[0].title==="Jazz al Port",obt:describirRes(r)+" · share() ha recibido "+(l.length?JSON.stringify(l[0]):"nada")})),
 casoCo("Sin share, pero con portapapeles (Firefox de escritorio): copia el texto y la dirección → «Enlace copiado.»",()=>navClip(),(r,l)=>({ok:r.valor==="Enlace copiado."&&l[0]===TX+" "+URL_EV,obt:describirRes(r)+" · copiado: "+(l[0]||"nada")})),
 casoCo("Sin ninguno de los dos (una página sin HTTPS): devuelve «Copia este enlace: …»",()=>({}),r=>({ok:r.valor==="Copia este enlace: "+URL_EV,obt:describirRes(r)})),
 casoCo("Si se cierra el menú sin compartir, el AbortError llega a quien llama",()=>navShare(()=>errW("DOMException","Share canceled","AbortError")),r=>({ok:r.estado==="rechazada"&&r.error&&r.error.name==="AbortError",obt:describirRes(r)}))
];
AYUDA_AS.co=(l,v)=>{
 if(/userAgent/.test(v))return "No preguntes qué navegador es: pregunta si <b>tiene</b> la función. <code>typeof navigator.share === \"function\"</code>.";
 if(l[0].ok&&!l[1].ok&&l[1].res.error&&/share/.test(l[1].res.error.message||""))return "<code>navigator.share</code> no existe en todos los navegadores: compruébalo antes de usarlo.";
 if(l[1].ok&&!l[2].ok)return "<code>navigator.clipboard</code> solo existe en contextos seguros (HTTPS o localhost). Compruébalo también.";
 if(l[0].res.estado==="cumplida"&&!l[3].ok)return "Espera a <code>navigator.share()</code> con <code>await</code> y no captures su error: lo gestiona <code>App.vue</code>.";
 return "";
};
const comp=n=>()=>{tarjetaDe(n).querySelector('[data-accion="compartir"]').click();};
const CASOS_FIN=[
 {desc:"La página carga las 8 tarjetas",red:api(),pasos:[[0,seVe("cargando")],[700,seVe("listo",8)]]},
 {desc:"Si los dos primeros intentos fallan, el catálogo acaba apareciendo sin que nadie pulse nada",red:api({fallos:2}),pasos:[[700,seVe("cargando")],[4000,seVe("listo",8)]]},
 {desc:"Si el servidor no se recupera, se ve su mensaje",red:api({fallo:500}),pasos:[[4000,seVe("error",M500A)]]},
 {desc:"Sin conexión: «"+M_NET+"»",red:api(),enLinea:false,pasos:[[4000,seVe("error",M_NET)]]},
 {desc:"En un navegador sin menú de compartir, el botón copia el enlace",red:api(),nav:{clipboard:{writeText:async()=>{}}},pasos:[[700,comp("Jazz al Port")],[800,()=>({ok:mensajeTxt()==="Enlace copiado.",obt:"se ve «"+mensajeTxt()+"»"})]]}
];
const BLOQUES=[
 {id:"partida",titulo:"0. Punto de partida",partida:true,intro:"Este laboratorio continúa el proyecto de la A07.03. (Paso 2.)"},
 {id:"nav",titulo:"1. Navegadores",intro:"Qué cambia de un navegador a otro y cómo se comprueba. (Apartado 8.)",nota:false},
 {id:"reint",titulo:"2. Reintentos",intro:"Muchos fallos de red duran un instante. Vuelve a intentarlo, pero con medida. (Apartado 9, paso 3.)",nota:false},
 {id:"compat",titulo:"3. Compatibilidad",intro:"Dos funciones que deben comportarse bien en todos los navegadores. El laboratorio simula cada uno. (Pasos 4 y 5.)",nota:false},
 {id:"integracion",titulo:"4. Integración",intro:"Elige <b>Dos fallos seguidos (503)</b> en <b>Red simulada</b>, pulsa <b>Recargar la página</b> y observa las peticiones. (Paso 7.)"}
];
const RETOS=[
 {id:"mot",b:"nav",tipo:"test",t:"Un código, varios navegadores",
  req:["Responde a las seis preguntas (apartado 8)."],
  preguntas:[
   ["¿Qué navegadores conviene probar para cubrir los tres motores?",["Chrome, Firefox y Safari.","Chrome, Edge y Opera.","Los tres últimos Chrome."],0,"Edge, Opera y Brave usan el mismo motor que Chrome: Chromium."],
   ["MDN indica que una función es «Baseline: ampliamente disponible». ¿Qué significa?",["Que funciona en los principales navegadores desde hace al menos dos años y medio.","Que solo funciona en Chrome.","Que está en fase de pruebas."],0,"Se puede usar sin alternativa en casi cualquier proyecto."],
   ["¿Cuál es la forma correcta de saber si se puede usar una función?",["Comprobar si existe, por ejemplo con <code>typeof navigator.share === \"function\"</code>.","Leer <code>navigator.userAgent</code>.","Preguntar a la persona usuaria."],0,"La identificación del navegador se puede falsear y no dice qué funciones tiene."],
   ["Vite convierte el código a una sintaxis más antigua. ¿Añade también las funciones que faltan en un navegador?",["No: para eso hace falta un <i>polyfill</i> o una alternativa propia.","Sí, siempre.","Solo las de CSS."],0,"La sintaxis se transforma; una API que no existe, como <code>navigator.share</code>, hay que sustituirla."],
   ["El código compara <code>error.message === \"Failed to fetch\"</code>. ¿Qué problema tiene?",["Solo funciona en los navegadores que usan ese texto.","Ninguno: el texto es parte del estándar.","Que tarda más."],0,"Firefox y Safari escriben otros mensajes. Comprueba el tipo del error."],
   ["¿Por qué no basta con probar en Chrome?",["Cada motor implementa los estándares por su cuenta, y hay diferencias.","Porque Chrome no admite JavaScript moderno.","Porque Vue solo funciona en Firefox."],0,"Además, en iPhone y iPad casi todos los navegadores usan el motor de Safari."]
  ],pista:"Pregunta por la función, no por la marca del navegador."},
 {id:"temp",b:"nav",tipo:"clasificar",t:"¿Se vuelve a intentar?",opciones:["Reintentar","No reintentar"],
  req:["Decide si conviene repetir automáticamente cada petición."],
  items:[["<code>GET /eventos</code> → 503",0],["<code>GET /eventos/99</code> → 404",1],["<code>POST /reservas</code> → sin respuesta",1],["<code>GET /resenas</code> → <code>TypeError</code>, la red falla",0],["<code>POST /eventos</code> → 400, datos no válidos",1],["<code>GET /eventos</code> → cancelada por la persona usuaria",1]],
  pista:"Dos condiciones: que el fallo pueda ser temporal y que repetir no cree nada dos veces."},
 {id:"pr",b:"reint",tipo:"editor",t:"pedirConReintentos()",alto:420,
  esq:'// Repite mientras queden intentos:\n//   1. Intenta la petición con pedir() y devuelve la respuesta.\n//   2. Si falla y no es un fallo temporal, o era el último intento, lanza el error.\n//   3. Si no, espera y vuelve a intentarlo.\n',
  req:["Hace como máximo <code>intentos</code> peticiones.","Solo repite los fallos temporales: un <code>TypeError</code> o un <code>ErrorApi</code> con código 500 o superior.","Espera 500 ms antes del segundo intento y el doble cada vez, con <code>esperar()</code>."],
  pista:"<code>for (let intento = 1; ; intento++) { try { return await pedir(ruta, opciones); } catch (error) { … } }</code>. En el <code>catch</code>: calcula <code>esTemporal</code>, lanza el error o espera <code>500 * 2 ** (intento - 1)</code>.",
  casos:()=>CASOS_AS.pr,chk:chkAsync("pr")},
 {id:"me7",b:"compat",tipo:"editor",t:"mensajeDeError(), en todos los navegadores",alto:320,
  esq:'// Mismo orden que en la A06.04. Cambia el caso de TypeError:\n// distingue si falta la conexión o no responde el servidor.\n',
  req:["No compara el texto del error: solo su tipo y su nombre.","<code>TypeError</code> sin conexión: <code>"+M_NET+"</code>. Con conexión: <code>"+M_SRV+"</code>","<code>AbortError</code>: <code>La operación se ha cancelado.</code>","El resto, como en la A06.04."],
  pista:"<code>if (error instanceof TypeError) { return navigator.onLine ? … : …; }</code>",
  casos:()=>CASOS_AS.me7,chk:chkAsync("me7")},
 {id:"co",b:"compat",tipo:"editor",t:"compartirEvento()",alto:340,
  antes:["// generarEtiqueta(evento) → \"Jazz al Port · 10/07/2027 · 22,00 €\""],
  esq:'const texto = generarEtiqueta(evento);\n\n// 1. Si el navegador puede compartir, abre su menú.\n\n// 2. Si no, y tiene portapapeles, copia el texto y la dirección.\n\n// 3. Si no tiene ninguno, devuelve el enlace para copiarlo a mano.\n',
  req:["Con <code>navigator.share()</code>: envía <code>{ title, text, url }</code> (el nombre, la etiqueta y la dirección) y devuelve <code>Evento compartido.</code>","Con <code>navigator.clipboard</code>: copia la etiqueta y la dirección, separadas por un espacio, y devuelve <code>Enlace copiado.</code>","Sin ninguno: devuelve <code>Copia este enlace: </code> y la dirección."],
  pista:"<code>if (typeof navigator.share === \"function\") { await navigator.share({ title: evento.nombre, text: texto, url }); return …; }</code>. Para el portapapeles: <code>navigator.clipboard !== undefined</code> y <code>writeText()</code>.",
  casos:()=>CASOS_AS.co,chk:chkAsync("co")},
 {id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 7",req:["Se ejecutan las pruebas sobre <b>tus</b> funciones juntas."],pista:"Revisa qué prueba falla y vuelve al reto correspondiente.",casos:()=>CASOS_FIN,chk:chkPagina(null,CASOS_FIN)}
];
