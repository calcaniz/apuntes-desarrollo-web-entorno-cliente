/* ================= A06.03 · El catálogo que carga ================= */
const LAB={id:"A06.03",parte:"a0603",unidad:"UP06",titulo:"Laboratorio de async y await",subtitulo:"El catálogo que carga",KEY:"dwec-a0603-lab-v1",
  necesita:["a0602"],cadena:["es","sp","ce"],propias:["me","cc","ic1"],bloqueFinal:"integracion",siguiente:"A06.04",ejemploLibre:'cargarCatalogo()'};
const CTE=CTE_EVENTOS+CTE_VALIDAR+'const cargarResenas = () => simularPeticion([...resenasIniciales], 900);\n';
const SIN_RESENAS=CTE.replace(/const cargarResenas[^\n]*/,'const cargarResenas = () => esperar(900).then(() => { throw new Error("Las reseñas no están disponibles."); });');
const APP=simularApp({estado:ESTADO_CARGA,vista:VISTA_CARGA,arranque:'iniciarCatalogo();'});
programa=(o,sobre)=>CTE+APP.replace("montado = true;",()=>libreria(o||O_VACIO,sobre)+"montado = true;");

const L_ORD=['async function cargar() {','  console.log("pidiendo");          // '+H+'.ª','  await esperar(100);','  console.log("recibido");          // '+H+'.ª','}','',
 'console.log("inicio");              // '+H+'.ª','cargar();','console.log("fin");                 // '+H+'.ª'];
const L_TIEMPO=['// pedirA() tarda 800 ms y pedirB(), 600 ms.','const a = await pedirA();','const b = await pedirB();','// Tiempo total: '+H+' ms','','const [c, d] = await Promise.all([pedirA(), pedirB()]);','// Tiempo total: '+H+' ms','','// Y si pedirB() falla a los 600 ms, Promise.all() se rechaza a los '+H+' ms'];
const posic=(n,d)=>({desc:d,acepta:[String(n),n+".ª",n+"ª"]}), msec=(n,d)=>({desc:d,acepta:[String(n),n+" ms"]});

const ANTES='const consultarEntradas = (eventoId) => new Promise((res, rej) => setTimeout(() => eventoId === 1 ? res(1800) : rej(new Error("el evento no existe")), 800));\n';
const FINAL='\n\nmostrarEntradas(@);\nconsole.log("La página sigue respondiendo");\n';
const sal=m=>[[0,"Consultando…"],[0,"La página sigue respondiendo"],[800,m],[800,"Consulta terminada"]];
const SAL_OK=sal("Quedan 1800 entradas"), SAL_KO=sal("Error: el evento no existe");
const ESQ_CONV='function mostrarEntradas(eventoId: number): void {\n  console.log("Consultando…");\n\n  consultarEntradas(eventoId)\n    .then((entradas) => {\n      console.log(`Quedan ${entradas} entradas`);\n    })\n    .catch((error) => {\n      console.log(`Error: ${error.message}`);\n    })\n    .finally(() => {\n      console.log("Consulta terminada");\n    });\n}\n';
const REF_CONV='async function mostrarEntradas(eventoId: number): Promise<void> {\n  console.log("Consultando…");\n\n  try {\n    const entradas = await consultarEntradas(eventoId);\n    console.log(`Quedan ${entradas} entradas`);\n  } catch (error) {\n    if (error instanceof Error) {\n      console.log(`Error: ${error.message}`);\n    }\n  } finally {\n    console.log("Consulta terminada");\n  }\n}\n';

const SIN_RED="No hay conexión con el servidor.", DESC="Se ha producido un error desconocido.";
CASOS_AS.me=[
 {desc:"mensajeDeError(new Error(\"Sin red\")) → \"Sin red\"",llamar:F=>F.mensajeDeError(new (win().Error)("Sin red")),ver:r=>({ok:r.valor==="Sin red",obt:descV(r)})},
 {desc:"mensajeDeError(\"algo raro\") → \""+DESC+"\"",llamar:F=>F.mensajeDeError("algo raro"),ver:r=>({ok:r.valor===DESC,obt:descV(r)})},
 {desc:"mensajeDeError(undefined) → \""+DESC+"\"",llamar:F=>F.mensajeDeError(undefined),ver:r=>({ok:r.valor===DESC,obt:descV(r)})}
];
const descV=r=>r.estado==="lanza"?describirRes(r):r.estado==="valor"?describir(r.valor):"devuelve una promesa: esta función no es asíncrona";
AYUDA_AS.me=(l,v)=>!l[2].ok&&/TypeError/.test(l[2].obt)?"Con <code>undefined</code> no se puede leer <code>.message</code>: antes comprueba <code>error instanceof Error</code>.":!l[1].ok&&l[1].res.valor===undefined?"Con valores que no son un <code>Error</code> devuelve <code>undefined</code>: falta el texto por defecto.":"";
const datosCat=r=>r.valor&&Array.isArray(r.valor.eventos)&&Array.isArray(r.valor.resenas);
const descC=r=>r.estado==="cumplida"&&datosCat(r)?"se cumple a los "+tiempoTxt(r.t)+" con "+r.valor.eventos.length+" eventos y "+r.valor.resenas.length+" reseñas":describirRes(r);
CASOS_AS.cc=[
 {desc:"Devuelve { eventos, resenas } con 8 eventos y 3 reseñas",llamar:F=>F.cargarCatalogo(),ver:r=>({ok:r.estado==="cumplida"&&datosCat(r)&&r.valor.eventos.length===8&&r.valor.resenas.length===3,obt:descC(r)})},
 {desc:"Tarda 1500 ms: los eventos (1500 ms) y las reseñas (900 ms) se piden a la vez",llamar:F=>F.cargarCatalogo(),ver:r=>({ok:r.estado==="cumplida"&&r.t===1500,obt:descC(r)})},
 {desc:"Si solo fallan las reseñas, se cumple con los 8 eventos y una lista de reseñas vacía",cte:SIN_RESENAS,llamar:F=>F.cargarCatalogo(),ver:r=>({ok:r.estado==="cumplida"&&datosCat(r)&&r.valor.eventos.length===8&&r.valor.resenas.length===0,obt:descC(r)})},
 {desc:"Si fallan los eventos (sin conexión), se rechaza con «"+SIN_RED+"»",enLinea:false,llamar:F=>F.cargarCatalogo(),ver:r=>({ok:r.estado==="rechazada"&&r.error&&r.error.message===SIN_RED,obt:descC(r)})}
];
AYUDA_AS.cc=(l,v)=>{
 const a=l[0].res, b=l[1].res;
 if(b.estado==="cumplida"&&b.t===2400)return "Tarda 1500 + 900 ms: con dos <code>await</code> seguidos, la segunda petición no empieza hasta que termina la primera. Inicia las dos y espera con <code>Promise.all([…])</code>.";
 if(a.estado==="cumplida"&&a.valor&&typeof a.valor.eventos==="object"&&typeof a.valor.eventos.then==="function")return "En el objeto has guardado promesas, no datos: falta <code>await</code>.";
 if(l[0].ok&&l[1].ok&&!l[2].ok)return "Las reseñas son prescindibles: si fallan, el catálogo debe cargarse igual. Gestiona su error por separado: <code>cargarResenas().catch(() =&gt; [])</code>.";
 if(l[0].ok&&!l[3].ok)return "Sin eventos no hay catálogo: ese error debe llegar a quien llama. No lo captures aquí.";
 return "";
};

const CASOS_IC=[
 {desc:"Nada más abrir la página se ve «Cargando los eventos…»",pasos:[[0,seVe("cargando")],[1400,seVe("cargando")]]},
 {desc:"A los 1500 ms se ven las 8 tarjetas, y Festival Mediterránea tiene «★ 4,5 · 2 reseñas»",pasos:[[1600,seVe("listo",8)],[1610,()=>({ok:valoracionDe("Festival Mediterránea")==="★ 4,5 · 2 reseñas",obt:"su valoración es «"+valoracionDe("Festival Mediterránea")+"»"})]]},
 {desc:"Sin conexión se ve el mensaje «"+SIN_RED+"»",enLinea:false,pasos:[[1600,seVe("error",SIN_RED)]]},
 {desc:"Al pulsar «Reintentar» vuelve el aviso de carga y, si ya hay conexión, se ven las 8 tarjetas",enLinea:false,pasos:[[1600,seVe("error",SIN_RED)],[2000,c=>{c.enLinea=true;}],[2010,pulsarCarga("reintentar")],[2100,seVe("cargando")],[3600,seVe("listo",8)]]},
 {desc:"Si solo fallan las reseñas, se ven las 8 tarjetas con «Sin reseñas»",cte:SIN_RESENAS,pasos:[[1600,seVe("listo",8)],[1610,()=>({ok:valoracionDe("Festival Mediterránea")==="Sin reseñas",obt:"la valoración de Festival Mediterránea es «"+valoracionDe("Festival Mediterránea")+"»"})]]},
 {desc:"Si hay eventos guardados en el navegador, se muestran esos",preparar:a=>a.local.setItem("festweb-eventos",JSON.stringify(EVENTOS.slice(0,3))),pasos:[[1600,seVe("listo",3)]]}
];
const AYUDA_IC=(l,v)=>{
 if(/=\s*cargarCatalogo\s*\(/.test(v))return "Falta <code>await</code> delante de <code>cargarCatalogo()</code>: sin él guardas la promesa, no el catálogo.";
 if(!l[2].ok&&/en la consola/.test(l[2].obt))return "El error llega a la consola sin gestionar. El <code>await</code> debe estar dentro del bloque <code>try</code>.";
 if(!l[0].ok)return "El estado inicial se asigna antes del <code>await</code>; <code>\"listo\"</code>, después.";
 if(l[0].ok&&!l[1].ok&&/Cargando/.test(l[1].obt))return "Falta pasar al estado <code>\"listo\"</code> cuando llegan los datos.";
 if(!l[2].ok&&/Cargando/.test(l[2].obt))return "En <code>catch</code>, guarda el mensaje y cambia el estado a <code>\"error\"</code>.";
 if(l[2].ok&&!l[3].ok)return "Al reintentar, la función debe volver primero al estado <code>\"cargando\"</code>.";
 if(l[1].ok&&!l[5].ok)return "Los eventos recibidos son los predeterminados: pásalos por <code>recuperarEventos()</code>.";
 return "";
};

const BLOQUES=[
 {id:"partida",titulo:"0. Punto de partida",partida:true,intro:"Este laboratorio continúa el proyecto de la A06.02: usa tus funciones <code>esperar()</code>, <code>simularPeticion()</code> y <code>cargarEventos()</code>. (Paso 2.)"},
 {id:"leer",titulo:"1. Leer y convertir",intro:"Qué espera <code>await</code> y qué no, y cómo se convierte una cadena de <code>then()</code>. (Apartado 6.)",nota:false},
 {id:"servicio",titulo:"2. Errores y tareas a la vez",intro:"Escribe <code>mensajeDeError()</code> y <code>cargarCatalogo()</code>, que pide los eventos y las reseñas al mismo tiempo. <code>cargarResenas()</code> ya está escrita: tarda 900 ms. (Pasos 3 y 4, apartado 8.)"},
 {id:"integracion",titulo:"3. Integración",intro:"Escribe la carga de <code>App.vue</code> con <code>async</code> y <code>await</code>. Pruébala después en la página de la izquierda, con conexión y sin ella. (Pasos 5 a 7.)"}
];
const RETOS=[
 {id:"ord",b:"leer",tipo:"huecos",sinPagina:true,t:"Qué espera y qué no",lineas:L_ORD,ref:["2","4","1","3"],
  req:["Escribe la posición (de 1 a 4) en la que se muestra cada mensaje."],
  pista:"<code>await</code> detiene solo la función <code>async</code> en la que está. Quien la ha llamado sin <code>await</code> continúa con la línea siguiente.",
  chk:chkHuecos([posic(2,"pidiendo"),posic(4,"recibido"),posic(1,"inicio"),posic(3,"fin")],(l,v)=>/^4/.test(v[3])?"<code>cargar()</code> se ha llamado sin <code>await</code>: en cuanto llega a su primer <code>await</code>, el programa sigue con «fin».":"")},
 {id:"err",b:"leer",tipo:"test",t:"Errores habituales con async y await",
  req:["Responde a las cinco preguntas (apartados 6.2 a 6.6)."],
  preguntas:[
   ["¿Qué devuelve <code>async function contar() { return 8; }</code>?",["Una promesa que se cumple con 8.","El número 8.","<code>undefined</code>."],0,"Una función <code>async</code> devuelve siempre una promesa, aunque dentro no haya ningún <code>await</code>."],
   ["<code>const datos = cargarEventos(); console.log(datos.length);</code> muestra <code>undefined</code>. ¿Por qué?",["Falta <code>await</code>: <code>datos</code> es una promesa y no tiene <code>length</code>.","El servidor no ha enviado eventos.","<code>length</code> solo existe en los textos."],0,"TypeScript también lo avisa: «Property 'length' does not exist on type 'Promise&lt;IEvento[]&gt;'»."],
   ["<code>try { cargarEventos(); } catch { … }</code>: la carga falla y el <code>catch</code> no se ejecuta. ¿Por qué?",["Sin <code>await</code>, el bloque <code>try</code> termina antes de que la promesa se rechace.","<code>catch</code> necesita un parámetro.","Las promesas no se pueden capturar."],0,"<code>try...catch</code> solo captura lo que ocurre mientras se ejecuta el bloque. <code>await</code> hace que el rechazo se produzca ahí."],
   ["¿Dónde se puede escribir <code>await</code>?",["Dentro de una función <code>async</code> o en el nivel superior de un módulo.","En cualquier función.","Solo dentro de <code>try</code>."],0,"En una función normal es un error de sintaxis."],
   ["Se usa <code>eventos.forEach(async (e) =&gt; { await enviar(e); }); console.log(\"Enviados\");</code>. ¿Qué ocurre?",["«Enviados» aparece antes de que termine ningún envío.","Se envían de uno en uno y después aparece «Enviados».","Es un error de sintaxis."],0,"<code>forEach()</code> no espera a sus callbacks. Para ir en orden se usa <code>for...of</code> con <code>await</code>; para hacerlos a la vez, <code>Promise.all()</code>."]
  ],pista:"Pregúntate siempre qué función está esperando y cuál no."},
 {id:"conv",b:"leer",tipo:"texto",sinPagina:true,t:"De then() a await",alto:330,esq:ESQ_CONV,ref:REF_CONV,
  texto:"Convierte <code>mostrarEntradas()</code> en una función <code>async</code> con <code>try</code>, <code>catch</code> y <code>finally</code>. Debe hacer lo mismo que ahora. Escribe solo la función: el laboratorio la llama y muestra después otro mensaje. Con el evento 1:"+salidaConTiempos(SAL_OK),
  req:["Funciona con el evento 1 y con el 99, que no existe.","Usa <code>await</code> dentro de <code>try</code>.","No usa <code>then()</code>, <code>.catch()</code> ni <code>.finally()</code>."],
  pista:"<code>async function mostrarEntradas(…)</code>; dentro de <code>try</code>, <code>const entradas = await consultarEntradas(eventoId);</code>. El contenido de cada callback pasa a su bloque.",
  chk:async v=>{
   const base=v.replace(/\s+$/,""), ej=id=>({nombre:"Con eventoId = "+id,antes:ANTES,espera:id===1?SAL_OK:SAL_KO});
   const f=[]; let html="", ok=true;
   for(const id of [1,99]){const r=await chkProgAsync({casos:[ej(id)],montar:x=>base+FINAL.replace("@",id),
     reglas:id===1?[R.usa(/\basync\b/,"La función es async"),R.usa(/\bawait\b/,"Usa await"),R.usa(/\btry\b[\s\S]*\bcatch\b[\s\S]*\bfinally\b/,"Usa try, catch y finally"),{desc:"No usa then(), .catch() ni .finally()",test:c=>!/\.\s*(then|catch|finally)\s*\(/.test(c),obt:"todavía queda alguno"}]:[],
     ayuda:(c,fl,e)=>{const t=e[0].r.salida.map(x=>x.txt).join("|"); return /Promise/.test(t)?"Se muestra una promesa: falta <code>await</code> delante de <code>consultarEntradas()</code>.":/Uncaught/.test(t)?"El error no se captura: el <code>await</code> debe estar dentro de <code>try</code>.":"";}})(v); if(!r.ok||id===1&&ok)html=r.html; if(!r.ok){ok=false; break;}}
   return {ok,html};}},
 {id:"me",b:"servicio",tipo:"editor",t:"mensajeDeError()",
  esq:'// Si es un Error, devuelve su mensaje.\n\n// Si es cualquier otra cosa, un texto por defecto.\n',
  req:["Con un <code>Error</code>, devuelve su <code>message</code>.","Con cualquier otro valor, devuelve <code>Se ha producido un error desconocido.</code>"],
  pista:"<code>error</code> es <code>unknown</code>: comprueba primero <code>error instanceof Error</code> (apartado 6.3).",
  casos:()=>CASOS_AS.me,chk:chkAsync("me")},
 {id:"tiempo",b:"servicio",tipo:"huecos",sinPagina:true,t:"Una detrás de otra o a la vez",lineas:L_TIEMPO,ref:["1400","800","600"],
  req:["Escribe los tres tiempos en milisegundos."],
  pista:"En serie, los tiempos se suman. A la vez, cuenta el más lento. Con un fallo, <code>Promise.all()</code> no espera a los demás.",
  chk:chkHuecos([msec(1400,"Dos await seguidos"),msec(800,"Promise.all()"),msec(600,"Promise.all() con un fallo")])},
 {id:"comb",b:"servicio",tipo:"test",t:"Elegir cómo esperar a varias",
  req:["Responde a las cuatro preguntas (apartados 8.1 a 8.5)."],
  preguntas:[
   ["Necesitas los eventos <b>y</b> los precios: sin una de las dos cosas no puedes mostrar nada.",["<code>Promise.all()</code>","<code>Promise.allSettled()</code>","<code>Promise.race()</code>"],0,"Si falla una, se rechaza en el acto: no tiene sentido continuar."],
   ["Cargas cinco imágenes promocionales y quieres mostrar las que lleguen bien e indicar cuáles han fallado.",["<code>Promise.allSettled()</code>","<code>Promise.all()</code>","<code>Promise.any()</code>"],0,"Nunca se rechaza: devuelve el resultado de cada una, con <code>status</code> y <code>value</code> o <code>reason</code>."],
   ["Hay tres servidores con los mismos datos. Te vale el primero que responda <b>correctamente</b>.",["<code>Promise.any()</code>","<code>Promise.all()</code>","<code>Promise.race()</code>"],0,"<code>any()</code> ignora los rechazos salvo que fallen todas. <code>race()</code> se quedaría con la primera en terminar, aunque fuera un fallo."],
   ["La segunda petición necesita el <code>id</code> que devuelve la primera.",["Dos <code>await</code> seguidos.","<code>Promise.all()</code>","<code>Promise.allSettled()</code>"],0,"Si una depende de la otra, no se pueden hacer a la vez."]
  ],pista:"Pregúntate si las necesitas todas, si puedes seguir sin alguna y si una depende de otra."},
 {id:"cc",b:"servicio",tipo:"editor",t:"cargarCatalogo()",
  antes:["export interface DatosCatalogo {","  eventos: IEvento[];","  resenas: IResena[];","}"],
  esq:'// Pide los eventos y las reseñas a la vez.\n// Si fallan las reseñas, continúa con una lista vacía.\n\n// Devuelve un objeto con las dos listas.\n',
  req:["Devuelve <code>{ eventos, resenas }</code>.","Las dos peticiones se hacen <b>a la vez</b>: tarda lo que la más lenta, no la suma.","Si fallan las reseñas, se cumple con <code>resenas: []</code>. Si fallan los eventos, se rechaza."],
  pista:"<code>const [eventos, resenas] = await Promise.all([ … ]);</code>. A la promesa de las reseñas añádele su propio <code>.catch(() =&gt; [])</code>.",
  casos:()=>CASOS_AS.cc,chk:chkAsync("cc")},
 {id:"ic1",b:"integracion",tipo:"editor",t:"iniciarCatalogo()",alto:380,
  antes:["const estadoCarga = ref<\"cargando\" | \"listo\" | \"error\">(\"cargando\");","const mensajeCarga = ref(\"\");"],
  esq:'// 1. Estado inicial: "cargando" y sin mensaje.\n\n// 2. try: espera el catálogo y guarda los eventos (con recuperarEventos())\n//    y las reseñas. El estado pasa a "listo".\n\n// 3. catch: guarda el mensaje del error. El estado pasa a "error".\n',
  req:["Usa <code>await</code> y <code>try...catch</code>.","Guarda los eventos, las reseñas y el estado <code>\"listo\"</code> cuando llegan los datos.","Si falla, guarda <code>mensajeDeError(error)</code> y el estado <code>\"error\"</code>.","Se puede llamar otra vez para reintentar."],
  pista:"<code>const catalogo = await cargarCatalogo();</code> dentro de <code>try</code>, y debajo las tres asignaciones con <code>.value</code>.",
  casos:()=>CASOS_IC,
  chk:async v=>{const r=await chkPagina("ic1",CASOS_IC,AYUDA_IC)(v); if(r.ok&&usaThen(sinComentarios(v)))return {ok:false,html:"Funciona, pero todavía usa <code>then()</code>. Escríbela con <code>await</code> y <code>try...catch</code>."}; return r;}},
 {id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 7",
  req:["Se ejecutan las pruebas sobre <b>tus</b> funciones de esta actividad y las de la A06.02 de tu punto de partida."],pista:"Revisa qué prueba falla y vuelve al reto correspondiente.",
  casos:()=>CASOS_IC,chk:chkPagina(null,CASOS_IC)}
];
