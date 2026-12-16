/* ================= A06.04 · Pedir, esperar y cancelar ================= */
const LAB={id:"A06.04",parte:"a0604",unidad:"UP06",titulo:"Laboratorio de peticiones",subtitulo:"Pedir, esperar y cancelar",KEY:"dwec-a0604-lab-v1",
  necesita:["a0603"],cadena:[],propias:["lj","ce2","cc2","me2","ic2"],bloqueFinal:"integracion",siguiente:"",ejemploLibre:'leerJson("/datos/eventos.json")',
  textoCadena:"En este laboratorio modificarás tres funciones de la A06.03. Los editores empiezan con esta versión:"};
const CTE=CTE_VALIDAR+[
 'const cargarResenas = async (signal) => { const datos = await leerJson("/datos/resenas.json", signal); if (!Array.isArray(datos)) { throw new Error("Las reseñas recibidas no tienen el formato esperado."); } return datos.filter(esResenaValida); };',
 'const LIMITE_CARGA = 8000;',''].join("\n");
const APP=simularApp({estado:ESTADO_CARGA+'\nlet controlCarga = null;\nfunction cancelarCarga() { controlCarga?.abort(); }',vista:VISTA_CARGA,cancelar:true,arranque:'iniciarCatalogo();'});
programa=(o,sobre)=>CTE+APP.replace("montado = true;",()=>libreria(o||O_VACIO,sobre)+"montado = true;");

/* versión de la actividad anterior con la que empieza cada editor */
const anterior=id=>o=>{const p=o.proyecto&&o.proyecto.a0603; return (p&&p.codigo&&p.codigo[id])||FN[id].ref;};
const CADENA_0603=[["me","mensajeDeError()"],["cc","cargarCatalogo()"],["ic1","iniciarCatalogo()"]];
const origen3=(o,id)=>{const p=o&&o.proyecto&&o.proyecto.a0603; return p&&p.codigo&&p.codigo[id]?"tuya (A06.03)":"de referencia";};
function resumenCadenaLab(o){return '<table class="res"><tr><th>Función</th><th>Versión de partida</th></tr>'+CADENA_0603.map(([id,n])=>'<tr><td><code>'+n+'</code></td><td>'+origen3(o,id)+'</td></tr>').join("")+'</table>';}
const informeCadenaLab=o=>CADENA_0603.map(([id,n])=>n+": "+origen3(o,id));

/* situaciones de la red */
const U_EV="/datos/eventos.json", U_RE="/datos/resenas.json";
const RED=()=>({[U_EV]:{ms:600,json:EVENTOS},[U_RE]:{ms:400,json:RESENAS}});
const conRed=x=>Object.assign(RED(),x);
const RED_500=conRed({[U_EV]:{ms:600,status:500,texto:"Error interno"}}), RED_SIN_RES=conRed({[U_RE]:{ms:400,status:503,texto:""}}), RED_LENTA=conRed({[U_EV]:{ms:12000,json:EVENTOS}});
const redDelModo=m=>m==="500"?RED_500:m==="resenas"?RED_SIN_RES:m==="lenta"?RED_LENTA:RED();

const M404="El servidor ha respondido con el código 404.", M500="El servidor ha respondido con el código 500.", M_RED="No se ha podido conectar con el servidor.", M_CAN="La carga se ha cancelado.", M_LIM="La carga ha tardado demasiado.", M_FOR="Los eventos recibidos no tienen el formato esperado.";

/* ----- XMLHttpRequest ----- */
const L_XHR=['const peticion = new '+H+'();','',
 'peticion.'+H+'("GET", url);','peticion.responseType = "'+H+'";','',
 'peticion.addEventListener("'+H+'", () => {','  if (peticion.'+H+' === 200) {','    console.log(`${peticion.'+H+'.length} eventos recibidos`);','  } else {','    console.log(`Error ${peticion.status}`);','  }','});','',
 'peticion.addEventListener("'+H+'", () => console.log("Sin conexión"));','','peticion.'+H+'();','console.log("Petición enviada");'];
const REF_XHR=["XMLHttpRequest","open","json","load","status","response","error","send"];
const montarXHR=v=>{let k=0; return L_XHR.join("\n").replace(new RegExp(H,"g"),()=>v[k++]);};
const casoXHR=(nombre,url,ex,l)=>Object.assign({nombre,antes:'const url = "'+url+'";\n',espera:l,red:RED()},ex);

/* ----- funciones del servicio ----- */
const abortarA=(F,env,f,ms)=>{const c=new (win().AbortController)(); env.poner(()=>c.abort(),ms,[],false); return f(c.signal);};
CASOS_AS.lj=[
 {desc:"leerJson(\""+U_EV+"\") se cumple con los 8 eventos",red:RED(),llamar:F=>F.leerJson(U_EV),ver:r=>({ok:r.estado==="cumplida"&&Array.isArray(r.valor)&&r.valor.length===8,obt:describirRes(r)})},
 {desc:"La petición lleva la cabecera Accept: application/json",red:RED(),llamar:F=>F.leerJson(U_EV),ver:(r,env)=>{const p=env.peticiones[0]; return {ok:!!p&&p.cab.accept==="application/json",obt:!p?"no se ha hecho ninguna petición":p.cab.accept?"Accept: "+p.cab.accept:"la petición no lleva Accept"};}},
 {desc:"Con un archivo que no existe, se rechaza con «"+M404+"»",red:RED(),llamar:F=>F.leerJson("/datos/nada.json"),ver:rechaza(M404)},
 {desc:"Si el servidor falla, se rechaza con «"+M500+"»",red:RED_500,llamar:F=>F.leerJson(U_EV),ver:rechaza(M500)},
 {desc:"Sin conexión, deja pasar el TypeError de fetch()",red:RED(),enLinea:false,llamar:F=>F.leerJson(U_EV),ver:r=>({ok:r.estado==="rechazada"&&r.error&&r.error.name==="TypeError",obt:describirRes(r)})},
 {desc:"Si se aborta la señal a los 100 ms, la petición se cancela y la promesa se rechaza con AbortError",red:RED(),llamar:(F,env)=>abortarA(F,env,s=>F.leerJson(U_EV,s),100),ver:(r,env)=>({ok:r.estado==="rechazada"&&r.error&&r.error.name==="AbortError"&&env.peticiones[0].estado==="cancelada",obt:describirRes(r)})}
];
AYUDA_AS.lj=(l,v)=>{
 const a=l[0].res;
 if(a.estado==="cumplida"&&a.valor&&a.valor.status===200)return "Estás devolviendo la respuesta completa (<code>Response</code>). Los datos se leen con <code>respuesta.json()</code>.";
 if(a.estado==="lanza"||a.estado==="rechazada"&&/json is not a function/.test(a.error.message))return "Falta <code>await</code> delante de <code>fetch()</code>: estás usando la promesa como si fuera la respuesta.";
 if(l[0].ok&&!l[3].ok)return "Con un 404 o un 500, <code>fetch()</code> <b>no</b> rechaza la promesa: hay respuesta, aunque no sea la que quieres. Comprueba <code>respuesta.ok</code> y lanza un error con el código.";
 if(l[3].ok&&!l[2].ok&&!l[1].ok)return "Sin <code>Accept: application/json</code>, el servidor de Vite responde a un archivo que no existe con la página <code>index.html</code> y un código 200 (apartado 10.5). Añade la cabecera.";
 if(l[4].ok&&!l[5].ok)return "La señal no llega a <code>fetch()</code>: inclúyela en las opciones, <code>fetch(url, { headers: …, signal })</code>.";
 return "";
};
CASOS_AS.ce2=[
 {desc:"Pide /datos/eventos.json y se cumple con los 8 eventos",red:RED(),llamar:F=>F.cargarEventos(),ver:(r,env)=>({ok:r.estado==="cumplida"&&Array.isArray(r.valor)&&r.valor.length===8&&env.peticiones.length===1&&env.peticiones[0].url===U_EV,obt:describirRes(r)+(env.peticiones[0]?" · petición: "+env.peticiones[0].url:" · sin peticiones")})},
 {desc:"Si el servidor envía un objeto en lugar de un array, se rechaza con «"+M_FOR+"»",red:conRed({[U_EV]:{ms:600,json:{mensaje:"en obras"}}}),llamar:F=>F.cargarEventos(),ver:rechaza(M_FOR)},
 {desc:"Descarta los elementos que no son eventos válidos",red:conRed({[U_EV]:{ms:600,json:[EVENTOS[0],{id:"x"},EVENTOS[3]]}}),llamar:F=>F.cargarEventos(),ver:cumple([EVENTOS[0],EVENTOS[3]])},
 {desc:"Si leerJson() falla, el error llega a quien llama",red:RED_500,llamar:F=>F.cargarEventos(),ver:rechaza(M500)},
 {desc:"La señal llega hasta la petición: se puede cancelar",red:RED(),llamar:(F,env)=>abortarA(F,env,s=>F.cargarEventos(s),100),ver:r=>({ok:r.estado==="rechazada"&&r.error&&r.error.name==="AbortError",obt:describirRes(r)})}
];
AYUDA_AS.ce2=(l,v)=>{
 if(/eventosIniciales|simularPeticion/.test(v))return "Esta es la versión simulada. Ahora los datos salen de <code>leerJson(\"/datos/eventos.json\", signal)</code>.";
 if(!l[1].ok&&l[0].ok)return "<code>leerJson()</code> devuelve <code>unknown</code>: comprueba con <code>Array.isArray()</code> antes de filtrar.";
 if(l[0].ok&&!l[2].ok)return "Filtra con <code>esEventoValido</code>, como al leer del almacenamiento.";
 if(l[0].ok&&!l[4].ok)return "Pasa <code>signal</code> como segundo argumento de <code>leerJson()</code>.";
 return "";
};
const datosCat=r=>r.valor&&Array.isArray(r.valor.eventos)&&Array.isArray(r.valor.resenas);
const descC=r=>r.estado==="cumplida"&&datosCat(r)?"se cumple a los "+tiempoTxt(r.t)+" con "+r.valor.eventos.length+" eventos y "+r.valor.resenas.length+" reseñas":describirRes(r);
CASOS_AS.cc2=[
 {desc:"Se cumple a los 600 ms con 8 eventos y 3 reseñas",red:RED(),llamar:F=>F.cargarCatalogo(),ver:r=>({ok:r.estado==="cumplida"&&datosCat(r)&&r.t===600&&r.valor.eventos.length===8&&r.valor.resenas.length===3,obt:descC(r)})},
 {desc:"Si fallan las reseñas (503), se cumple con los 8 eventos y ninguna reseña",red:RED_SIN_RES,llamar:F=>F.cargarCatalogo(),ver:r=>({ok:r.estado==="cumplida"&&datosCat(r)&&r.valor.eventos.length===8&&r.valor.resenas.length===0,obt:descC(r)})},
 {desc:"Al abortar la señal se cancelan las dos peticiones",red:RED(),llamar:(F,env)=>abortarA(F,env,s=>F.cargarCatalogo(s),100),ver:(r,env)=>{const n=env.peticiones.filter(p=>p.estado==="cancelada").length; return {ok:r.estado==="rechazada"&&n===2,obt:n+" de "+env.peticiones.length+" peticiones canceladas · "+descC(r)};}}
];
AYUDA_AS.cc2=(l,v)=>l[0].ok&&!l[2].ok?"Pasa <code>signal</code> a las dos funciones: <code>cargarEventos(signal)</code> y <code>cargarResenas(signal)</code>.":l[0].ok&&!l[1].ok?"Las reseñas siguen siendo prescindibles: conserva su <code>.catch(() =&gt; [])</code>.":"";
const errW=(T,m,n)=>{const E=new (win()[T])(m,n); return E;};
const V=(d,f,e)=>({desc:d+" → \""+e+"\"",llamar:F=>F.mensajeDeError(f()),ver:r=>({ok:r.valor===e,obt:r.estado==="valor"?describir(r.valor):describirRes(r)})});
CASOS_AS.me2=[
 V("Petición cancelada (DOMException con name \"AbortError\")",()=>errW("DOMException","signal is aborted without reason","AbortError"),M_CAN),
 V("Sin conexión (TypeError \"Failed to fetch\")",()=>errW("TypeError","Failed to fetch"),M_RED),
 V("new Error(\""+M500+"\")",()=>errW("Error",M500),M500),
 V("Un valor que no es un Error",()=>"algo raro","Se ha producido un error desconocido.")
];
AYUDA_AS.me2=(l,v)=>l[2].ok&&l[3].ok&&!l[0].ok?"El mensaje del navegador está en inglés y no ayuda a quien usa FestWeb. Distingue la cancelación por su nombre: <code>error.name === \"AbortError\"</code>.":l[0].ok&&!l[1].ok?"<code>fetch()</code> se rechaza con un <code>TypeError</code> cuando no hay conexión: compruébalo con <code>error instanceof TypeError</code>, <b>antes</b> de devolver <code>error.message</code>.":"";

const CASOS_IC=[
 {desc:"Se ve el aviso de carga y, a los 600 ms, las 8 tarjetas con sus reseñas",red:RED(),pasos:[[0,seVe("cargando")],[500,seVe("cargando")],[700,seVe("listo",8)],[710,()=>({ok:valoracionDe("Festival Mediterránea")==="★ 4,5 · 2 reseñas",obt:"su valoración es «"+valoracionDe("Festival Mediterránea")+"»"})]]},
 {desc:"Al pulsar «Cancelar» durante la carga: «"+M_CAN+"» y la petición se cancela",red:RED(),pasos:[[200,pulsarCarga("cancelar")],[300,seVe("error",M_CAN)],[1000,(c,env)=>({ok:env.peticiones.some(p=>p.url===U_EV&&p.estado==="cancelada"),obt:"la petición de los eventos termina con el estado "+env.peticiones[0].estado})]]},
 {desc:"Después de cancelar, «Reintentar» carga las 8 tarjetas",red:RED(),pasos:[[200,pulsarCarga("cancelar")],[400,pulsarCarga("reintentar")],[500,seVe("cargando")],[1200,seVe("listo",8)]]},
 {desc:"Si la respuesta tarda 12 segundos, a los 8 se abandona: «"+M_LIM+"»",red:RED_LENTA,pasos:[[7900,seVe("cargando")],[8100,seVe("error",M_LIM)]]},
 {desc:"Cuando la carga termina, no queda ningún temporizador pendiente",red:RED(),pasos:[[1000,(c,env)=>({ok:env.reloj.activos()===0,obt:"queda un temporizador activo"})]]},
 {desc:"Error 500 en los eventos: «"+M500+"»",red:RED_500,pasos:[[700,seVe("error",M500)]]},
 {desc:"Sin conexión: «"+M_RED+"»",red:RED(),enLinea:false,pasos:[[700,seVe("error",M_RED)]]},
 {desc:"Si fallan las reseñas, se ven las 8 tarjetas con «Sin reseñas»",red:RED_SIN_RES,pasos:[[700,seVe("listo",8)],[710,()=>({ok:valoracionDe("Festival Mediterránea")==="Sin reseñas",obt:"valoración: «"+valoracionDe("Festival Mediterránea")+"»"})]]}
];
const AYUDA_IC=(l,v)=>{
 if(!/AbortController/.test(v))return "Crea un <code>AbortController</code> en cada carga y guárdalo en <code>controlCarga</code>: es el que usa el botón <b>Cancelar</b>.";
 if(l[0].ok&&!l[1].ok)return /cargarCatalogo\(\s*\)/.test(v)?"Pasa la señal a la carga: <code>cargarCatalogo(control.signal)</code>.":"El botón llama a <code>controlCarga?.abort()</code>: comprueba que guardas el controlador en <code>controlCarga</code> antes de pedir los datos.";
 if(l[1].ok&&!l[2].ok)return "Un controlador abortado no se puede reutilizar: crea uno nuevo en cada llamada, dentro de la función.";
 if(l[2].ok&&!l[3].ok)return /setTimeout/.test(v)?"Al abortar por tiempo, indica el motivo: <code>control.abort(new Error(\"La carga ha tardado demasiado.\"))</code>.":"Falta el límite de tiempo: un <code>setTimeout()</code> que aborte al cabo de <code>LIMITE_CARGA</code> milisegundos.";
 if(!l[4].ok)return "El temporizador sigue activo después de cargar. Anúlalo con <code>clearTimeout()</code> en un bloque <code>finally</code>.";
 return "";
};

const BLOQUES=[
 {id:"partida",titulo:"0. Punto de partida",partida:true,intro:"Este laboratorio continúa el proyecto de la A06.03. (Paso 2.)"},
 {id:"objetos",titulo:"1. Objetos y mecanismos",intro:"Qué objeto interviene en cada parte de una petición y qué mecanismo conviene en cada caso. (Apartados 9 y 10.)",nota:false},
 {id:"xhr",titulo:"2. XMLHttpRequest",intro:"Una petición completa con el objeto clásico, para reconocerlo cuando lo encuentres y compararlo con <code>fetch()</code>. (Apartado 9.3.)",nota:false},
 {id:"fetch",titulo:"3. fetch",intro:"Escribe <code>leerJson()</code>, la función que usarán todas las peticiones de FestWeb, y la nueva versión de <code>cargarEventos()</code>. El servidor simulado se comporta como el de Vite. (Pasos 4 y 5.)",nota:false},
 {id:"cancelar",titulo:"4. Cancelar",intro:"La señal tiene que llegar desde <code>App.vue</code> hasta <code>fetch()</code>, y cada fallo necesita un mensaje comprensible. Los editores empiezan con tu versión de la A06.03. (Pasos 6 y 7.)"},
 {id:"integracion",titulo:"5. Integración",intro:"Completa la carga de <code>App.vue</code> con el botón <b>Cancelar</b> y un límite de tiempo. Después, cambia la situación en el panel <b>Red simulada</b>, pulsa <b>Recargar la página</b> y observa las peticiones. (Pasos 8 y 9.)"}
];
const RETOS=[
 {id:"obj",b:"objetos",tipo:"clasificar",t:"¿De qué objeto es?",opciones:["XMLHttpRequest","Response","AbortController"],
  req:["Indica a qué objeto pertenece cada propiedad o método."],
  items:[["<code>.ok</code>",1],["<code>.open(metodo, url)</code>",0],["<code>.json()</code>",1],["<code>.signal</code>",2],["<code>.responseText</code>",0],["<code>.headers.get(nombre)</code>",1],["<code>.send()</code>",0],["<code>.bodyUsed</code>",1]],
  pista:"<code>Response</code> es lo que entrega <code>fetch()</code>. <code>XMLHttpRequest</code> reúne en un solo objeto la petición y la respuesta."},
 {id:"mec",b:"objetos",tipo:"test",t:"Elegir el mecanismo",
  req:["Responde a las cinco preguntas (apartados 9.1, 9.2 y 10.4)."],
  preguntas:[
   ["FestWeb pide el catálogo una vez, al abrirse.",["<code>fetch()</code>","WebSocket","Server-Sent Events"],0,"Una petición y una respuesta: no hace falta mantener abierta la conexión."],
   ["Un chat entre asistentes: los mensajes van y vienen en cualquier momento.",["WebSocket","<code>fetch()</code>","<code>XMLHttpRequest</code>"],0,"La conexión queda abierta y los dos extremos pueden enviar cuando quieran."],
   ["El servidor avisa de las entradas que se van vendiendo. El navegador solo escucha.",["Server-Sent Events","<code>XMLHttpRequest</code>","<code>localStorage</code>"],0,"Es comunicación en un solo sentido, del servidor al navegador, con reconexión automática."],
   ["<code>fetch()</code> recibe una respuesta 404. ¿Qué hace su promesa?",["Se cumple, con <code>respuesta.ok</code> a <code>false</code>.","Se rechaza con un <code>TypeError</code>.","Se queda pendiente."],0,"Ha habido respuesta. Solo se rechaza si no se puede completar la petición: sin red, bloqueada o cancelada."],
   ["Se llama dos veces a <code>respuesta.json()</code>. ¿Qué ocurre?",["La segunda falla: el cuerpo solo se puede leer una vez.","Devuelve lo mismo las dos veces.","Se hace otra petición."],0,"Guarda el resultado en una constante. <code>bodyUsed</code> indica si ya se ha leído."]
  ],pista:"Fíjate en quién inicia la comunicación y cuántas veces."},
 {id:"xhr",b:"xhr",tipo:"huecos",sinPagina:true,t:"Una petición con XMLHttpRequest",lineas:L_XHR,ref:REF_XHR,
  req:["Completa los ocho huecos. El programa se ejecuta de verdad con tres situaciones: el archivo existe, no existe y no hay conexión.","Sin comillas: ya están escritas."],
  pista:"Orden: crear, <code>open()</code>, indicar el formato en <code>responseType</code>, registrar los eventos <code>load</code> y <code>error</code>, y <code>send()</code>. El resultado está en <code>status</code> y <code>response</code>.",
  chk:chkProgAsync({montar:montarXHR,casos:[
    casoXHR("El archivo existe",U_EV,{},[[0,"Petición enviada"],[600,"8 eventos recibidos"]]),
    casoXHR("El servidor falla (500)",U_EV,{red:RED_500},[[0,"Petición enviada"],[600,"Error 500"]]),
    casoXHR("Sin conexión",U_EV,{enLinea:false},[[0,"Petición enviada"],[20,"Sin conexión"]])],
   ayuda:(c,f,e)=>{const er=e[0].r.err; if(er&&/OPENED/.test(er.message||""))return "Antes de <code>send()</code> hay que preparar la petición con <code>open()</code>."; if(/responseText\.length/.test(c))return "<code>responseText</code> es el texto sin interpretar. Con <code>responseType = \"json\"</code>, los datos están en <code>response</code>."; return "";}})},
 {id:"lj",b:"fetch",tipo:"editor",t:"leerJson()",alto:300,
  esq:'// 1. Haz la petición con fetch(): cabecera Accept y la señal recibida.\n\n// 2. Si la respuesta no es correcta, lanza un Error con el código.\n\n// 3. Devuelve los datos de la respuesta.\n',
  req:["Envía la cabecera <code>Accept: application/json</code> y la señal.","Si <code>respuesta.ok</code> es <code>false</code>, lanza un <code>Error</code> con el mensaje <code>El servidor ha respondido con el código 404.</code> (con el código que corresponda).","Devuelve los datos interpretados con <code>json()</code>.","No captura los errores: los gestiona <code>App.vue</code>."],
  pista:"<code>const respuesta = await fetch(url, { headers: { Accept: \"application/json\" }, signal });</code>. El código está en <code>respuesta.status</code>.",
  casos:()=>CASOS_AS.lj,chk:chkAsync("lj")},
 {id:"ce2",b:"fetch",tipo:"editor",t:"cargarEventos()",
  esq:'// 1. Lee "/datos/eventos.json" con leerJson(), pasándole la señal.\n\n// 2. Si los datos no son un array, lanza un Error.\n\n// 3. Devuelve solo los eventos válidos.\n',
  req:["Pide <code>/datos/eventos.json</code> con <code>leerJson()</code> y le pasa la señal.","Si no recibe un array, lanza un <code>Error</code> con el mensaje <code>"+M_FOR+"</code>","Devuelve solo los elementos que superan <code>esEventoValido()</code>."],
  pista:"<code>const datos = await leerJson(\"/datos/eventos.json\", signal);</code>. Después, <code>Array.isArray(datos)</code> y <code>datos.filter(esEventoValido)</code>.",
  casos:()=>CASOS_AS.ce2,chk:chkAsync("ce2")},
 {id:"cc2",b:"cancelar",tipo:"editor",t:"cargarCatalogo(), con señal",esqDe:anterior("cc"),
  req:["Recibe una señal y la pasa a las dos peticiones.","Sigue haciéndolas a la vez y sigue admitiendo que fallen las reseñas."],
  pista:"Solo cambian los argumentos: <code>cargarEventos(signal)</code> y <code>cargarResenas(signal)</code>.",
  casos:()=>CASOS_AS.cc2,chk:chkAsync("cc2")},
 {id:"me2",b:"cancelar",tipo:"editor",t:"mensajeDeError(), ampliada",esqDe:anterior("me"),
  req:["Si el <code>name</code> del error es <code>AbortError</code>: <code>"+M_CAN+"</code>","Si es un <code>TypeError</code> (no hay conexión): <code>"+M_RED+"</code>","El resto, como en la A06.03."],
  pista:"Trata primero los casos particulares, con retorno anticipado. <code>TypeError</code> también es un <code>Error</code>: si compruebas antes <code>instanceof Error</code>, no llegarás a él.",
  casos:()=>CASOS_AS.me2,chk:chkAsync("me2")},
 {id:"ic2",b:"integracion",tipo:"editor",t:"iniciarCatalogo(), con cancelación y límite",alto:540,esqDe:anterior("ic1"),
  antes:["const LIMITE_CARGA = 8000;","let controlCarga: AbortController | null = null;","","function cancelarCarga(): void {","  controlCarga?.abort();","}"],
  req:["Crea un <code>AbortController</code> en cada carga, lo guarda en <code>controlCarga</code> y pasa su señal a <code>cargarCatalogo()</code>.","Si han pasado <code>LIMITE_CARGA</code> milisegundos, aborta con el motivo <code>new Error(\"La carga ha tardado demasiado.\")</code>.","Al terminar, bien o mal, anula el temporizador."],
  pista:"Al principio: crea <code>control</code>, guárdalo y crea el temporizador que llama a <code>control.abort(new Error(…))</code>. Al final: <code>finally { clearTimeout(temporizador); }</code>.",
  casos:()=>CASOS_IC,chk:chkPagina("ic2",CASOS_IC,AYUDA_IC)},
 {id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 9",
  req:["Se ejecutan las pruebas sobre <b>tus</b> cinco funciones juntas."],pista:"Revisa qué prueba falla y vuelve al reto correspondiente.",
  casos:()=>CASOS_IC,chk:chkPagina(null,CASOS_IC)}
];
