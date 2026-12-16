/* ================= A07.01 · El catálogo desde la API ================= */
const LAB={id:"A07.01",parte:"a0701",unidad:"UP07",titulo:"Laboratorio de la API",subtitulo:"El catálogo desde la API",KEY:"dwec-a0701-lab-v1",
  cadena:[],propias:["ea","pe","lj7","rc"],bloqueFinal:"integracion",siguiente:"A07.02",ejemploLibre:'leerJson("/resenas?eventoId=1")'};
OPC={barra:[["refrescar","Actualizar"]]};
const CTE=CTE_API+CTE_MENSAJE;
programa=montar7(CTE,'const accion = () => { refrescarCatalogo(); };');

const L_URL=['const respuesta = await fetch(`${URL_API}/'+H+'?'+H+'=1`);','',
 'if (!respuesta.'+H+') {','  console.log(`Error ${respuesta.'+H+'}`);','} else {','  const resenas = await respuesta.'+H+'();','  console.log(`${resenas.length} reseñas`);','}'];
const REF_URL=["resenas","eventoId","ok","status","json"];
const montarURL=v=>{let k=0; return "(async () => {\n"+L_URL.join("\n").replace(new RegExp(H,"g"),()=>v[k++])+"\n})().catch((e) => console.log(e.name));";};
const ANTES_URL='const URL_API = "'+URL_BASE+'";\n';

/* crearErrorApi() recibe una respuesta: se obtiene de la red simulada */
const conResp=(F,env,ruta,op)=>env.globales.fetch(U(ruta),op).then(x=>F.crearErrorApi(x));
const errorComo=(m,c,campos)=>r=>{const e=r.valor; return {ok:r.estado==="cumplida"&&!!e&&e.name==="ErrorApi"&&e.message===m&&e.codigo===c&&(campos===undefined||JSON.stringify(e.campos)===JSON.stringify(campos)),obt:r.estado==="cumplida"&&e&&e.name==="ErrorApi"?"ErrorApi «"+e.message+"», código "+e.codigo+", campos "+JSON.stringify(e.campos):describirRes(r)};};
const MALO={method:"POST",headers:{"Content-Type":"application/json"},body:'{"nombre":"x","localidad":"Xest","fecha":"2027-05-01","precioEntrada":0,"aforoTotal":10}'};
CASOS_AS.ea=[
 {desc:"404 de un evento: «No existe el evento 99.», con codigo 404",red:api(),llamar:(F,env)=>conResp(F,env,"/eventos/99"),ver:errorComo("No existe el evento 99.",404)},
 {desc:"400 con datos no válidos: conserva los errores de cada campo",red:api(),llamar:(F,env)=>conResp(F,env,"/eventos",MALO),ver:errorComo("Hay datos que no son correctos.",400,{nombre:"El nombre debe tener al menos 3 caracteres."})},
 {desc:"500 con una página HTML en lugar de JSON: «El servidor ha respondido con el código 500.»",red:api({fallo:500,sinCuerpo:true}),llamar:(F,env)=>conResp(F,env,"/eventos"),ver:errorComo("El servidor ha respondido con el código 500.",500)}
];
AYUDA_AS.ea=(l,v)=>{
 if(/\bthrow\b/.test(v)&&l.some(x=>x.res.estado==="rechazada"&&x.res.error&&x.res.error.name==="ErrorApi"))return "Esta función <b>crea</b> el error y lo devuelve con <code>return</code>. Quien lo lanza es <code>pedir()</code>.";
 if(l[0].ok&&l[1].ok&&!l[2].ok)return "No todas las respuestas de error traen JSON. Si <code>json()</code> falla, captura ese error y devuelve un <code>ErrorApi</code> con el mensaje general.";
 if(l[2].ok&&!l[0].ok)return "El servidor explica lo que ha pasado en la propiedad <code>error</code> del cuerpo: léelo con <code>await respuesta.json()</code>.";
 if(l[0].ok&&!l[1].ok)return "Falta el tercer argumento de <code>ErrorApi</code>: <code>datos.campos</code>.";
 return "";
};
CASOS_AS.pe=[
 {desc:"pedir(\"/eventos\") hace la petición a "+U("/eventos"),red:api(),llamar:F=>F.pedir("/eventos"),ver:ver1(p=>p.url===U("/eventos"),p=>"petición a "+p.url)},
 {desc:"Se cumple con la respuesta (Response), sin leer todavía el contenido",red:api(),llamar:F=>F.pedir("/eventos"),ver:r=>({ok:r.estado==="cumplida"&&r.valor&&r.valor.status===200&&r.valor.bodyUsed===false,obt:r.valor&&r.valor.status?"Response con bodyUsed "+r.valor.bodyUsed:describirRes(r)})},
 {desc:"Envía las opciones que recibe: method \"DELETE\"",red:api(),llamar:F=>F.pedir("/resenas/1",{method:"DELETE"}),ver:ver1(p=>p.metodo==="DELETE"&&p.estado===204,p=>p.metodo+" → "+p.estado)},
 {desc:"Con un 404, se rechaza con un ErrorApi: «No existe el evento 99.»",red:api(),llamar:F=>F.pedir("/eventos/99"),ver:esErrorApi("No existe el evento 99.",404)},
 {desc:"Sin conexión, deja pasar el TypeError de fetch()",red:api(),enLinea:false,llamar:F=>F.pedir("/eventos"),ver:r=>({ok:r.estado==="rechazada"&&r.error&&r.error.name==="TypeError",obt:describirRes(r)})}
];
AYUDA_AS.pe=(l,v)=>{
 const e=l[3].res.error;
 if(l[3].res.estado==="rechazada"&&e&&typeof e.then==="function")return "<code>crearErrorApi()</code> es asíncrona: devuelve una promesa. Espérala antes de lanzar: <code>throw await crearErrorApi(respuesta);</code>.";
 if(!l[0].ok&&/fetch\(\s*ruta/.test(v))return "La ruta es relativa a la API: antepón <code>URL_API</code>, con una plantilla de texto.";
 if(l[0].ok&&!l[1].ok)return "Devuelve la respuesta tal como llega. Quien llama decide si la lee como JSON, texto o archivo.";
 if(l[0].ok&&!l[2].ok)return "Pasa <code>opciones</code> como segundo argumento de <code>fetch()</code>.";
 if(l[2].ok&&!l[3].ok)return "Con un 404, <code>fetch()</code> cumple la promesa. Comprueba <code>respuesta.ok</code> y lanza lo que devuelve <code>crearErrorApi()</code>.";
 return "";
};
CASOS_AS.lj7=[
 {desc:"leerJson(\"/eventos\") se cumple con los 8 eventos",red:api(),llamar:F=>F.leerJson("/eventos"),ver:r=>({ok:r.estado==="cumplida"&&Array.isArray(r.valor)&&r.valor.length===8,obt:describirRes(r)})},
 {desc:"La petición lleva Accept: application/json",red:api(),llamar:F=>F.leerJson("/eventos"),ver:ver1(p=>p.cab.accept==="application/json",p=>p.cab.accept?"Accept: "+p.cab.accept:"la petición no lleva Accept")},
 {desc:"Con un fallo del servidor, se rechaza con su mensaje",red:api({fallo:500}),llamar:F=>F.leerJson("/eventos"),ver:esErrorApi(M500A,500)},
 {desc:"La señal sigue cancelando la petición",red:api(),llamar:(F,env)=>{const c=new (win().AbortController)(); env.poner(()=>c.abort(),100,[],false); return F.leerJson("/eventos",c.signal);},ver:(r,env)=>({ok:r.estado==="rechazada"&&r.error&&r.error.name==="AbortError",obt:describirRes(r)})}
];
AYUDA_AS.lj7=(l,v)=>{
 if(/\bfetch\s*\(/.test(v))return "Usa <code>pedir()</code>: ya añade la dirección de la API y comprueba la respuesta. <code>leerJson()</code> solo pone las opciones y lee el contenido.";
 if(l[0].ok&&!l[1].ok)return "Indica el formato que esperas: <code>headers: { Accept: \"application/json\" }</code>.";
 if(l[0].ok&&!l[3].ok)return "Incluye <code>signal</code> en las opciones de <code>pedir()</code>.";
 return "";
};
const NO_ACT="No se han podido actualizar los datos. Se muestran los últimos recibidos.";
const barraTxt=()=>nb(doc().querySelector("#actualizacion").textContent);
const CASOS_RC=[
 {desc:"La página carga las 8 tarjetas desde la API",red:api(),pasos:[[0,seVe("cargando")],[700,seVe("listo",8)]]},
 {desc:"Alguien compra entradas de Jazz al Port: al pulsar «Actualizar», su tarjeta pasa de 450 a 400",red:api(),pasos:[[700,()=>({ok:/^450/.test(disponDe("Jazz al Port")),obt:disponDe("Jazz al Port")})],[800,(c,env)=>{env.red.bd.eventos[3].entradasVendidas=400; return accionar("refrescar")();}],[1500,()=>({ok:/^400/.test(disponDe("Jazz al Port")),obt:"la tarjeta muestra «"+disponDe("Jazz al Port")+"»"})],[1510,()=>({ok:/^Actualizado a las \d/.test(barraTxt()),obt:"el aviso es «"+barraTxt()+"»"})]]},
 {desc:"Mientras se actualiza, las tarjetas siguen a la vista",red:api(),pasos:[[800,accionar("refrescar")],[1000,seVe("listo",8)]]},
 {desc:"Si la actualización falla, se conservan las 8 tarjetas y se avisa",red:api(),pasos:[[800,(c,env)=>{env.red.op.fallo=500; return accionar("refrescar")();}],[1500,seVe("listo",8)],[1510,()=>({ok:barraTxt()===NO_ACT,obt:"el aviso es «"+barraTxt()+"»"})]]}
];
const BLOQUES=[
 {id:"rest",titulo:"1. API REST",intro:"Qué método corresponde a cada acción y cómo se leen los códigos de la respuesta. (Apartado 2.)",nota:false},
 {id:"leer",titulo:"2. Leer",intro:"Una petición a la API con un parámetro en la dirección. (Apartado 3.)",nota:false},
 {id:"servicio",titulo:"3. El servicio",intro:"Tres funciones que comparten todas las peticiones de FestWeb. La clase <code>ErrorApi</code> y la constante <code>URL_API</code> ya están escritas. (Pasos 4 y 5.)",nota:false},
 {id:"integracion",titulo:"4. Integración",intro:"Actualiza los datos sin recargar la página ni perder lo que se ve. Después, cambia la situación en <b>Red simulada</b> y pulsa <b>Actualizar</b>. (Pasos 7 y 8.)"}
];
const RETOS=[
 {id:"met",b:"rest",tipo:"clasificar",t:"¿Qué método?",opciones:["GET","POST","PATCH","DELETE"],
  req:["Elige el método HTTP de cada acción."],
  items:[["Ver los eventos de teatro",0],["Publicar una reseña nueva",1],["Cambiar solo el precio de un evento",2],["Anular una reserva",3],["Dar de alta un evento",1],["Consultar las entradas que quedan",0],["Corregir la fecha de un evento",2],["Borrar una reseña",3]],
  pista:"GET solo lee. POST crea algo que todavía no existe. PATCH cambia una parte de lo que ya existe."},
 {id:"cod",b:"rest",tipo:"test",t:"Direcciones, códigos y CORS",
  req:["Responde a las cinco preguntas (apartados 2 y 3)."],
  preguntas:[
   ["¿Qué dirección sigue el estilo REST para borrar la reseña 7?",["<code>DELETE /api/resenas/7</code>","<code>GET /api/borrarResena?id=7</code>","<code>POST /api/resenas/borrar/7</code>"],0,"La dirección nombra el recurso; la acción la indica el método."],
   ["Se crea un evento y todo va bien. ¿Qué código se espera?",["201","204","404"],0,"201 significa «creado» y la respuesta suele incluir el recurso, con su identificador."],
   ["El servidor responde 409. ¿Qué ha pasado?",["La petición se entiende, pero choca con el estado actual de los datos.","El servidor está caído.","La dirección no existe."],0,"Por ejemplo, se piden tres entradas y solo queda una."],
   ["La consola muestra un error de CORS. ¿Quién ha impedido leer la respuesta?",["El navegador, porque el servidor no autoriza ese origen.","El servidor, que ha rechazado la conexión.","TypeScript, al compilar."],0,"El servidor puede haber respondido bien. Es el navegador quien no entrega la respuesta al código."],
   ["¿Dónde se arregla un error de CORS?",["En el servidor, que debe enviar la cabecera que autoriza el origen.","En el código del navegador, con una cabecera en <code>fetch()</code>.","En el HTML, con una etiqueta <code>meta</code>."],0,"La autorización viaja en la respuesta: <code>Access-Control-Allow-Origin</code>."]
  ],pista:"Los códigos 4xx señalan un problema en la petición; los 5xx, en el servidor."},
 {id:"url",b:"leer",tipo:"huecos",sinPagina:true,t:"Las reseñas de un evento",lineas:L_URL,ref:REF_URL,
  req:["Completa los cinco huecos para pedir las reseñas del evento 1 y mostrar cuántas hay.","El programa se ejecuta con dos situaciones: todo va bien y el servidor falla."],
  pista:"El recurso es <code>resenas</code> y el parámetro que filtra se llama <code>eventoId</code>. Después: ¿es correcta la respuesta?, ¿qué código tiene?, ¿cómo se leen los datos?",
  chk:chkProgAsync({montar:montarURL,casos:[
   {nombre:"El servidor responde",antes:ANTES_URL,red:api(),espera:[[600,"2 reseñas"]]},
   {nombre:"El servidor falla",antes:ANTES_URL,red:api({fallo:500}),espera:[[600,"Error 500"]]}],
   ayuda:(c,f,e)=>{const t=e[0].r.salida.map(x=>x.txt).join(" "); if(/3 reseñas/.test(t))return "Han llegado todas las reseñas: el parámetro del filtro no tiene el nombre que espera la API."; if(/Error 404/.test(t))return "La API no conoce esa dirección: revisa el nombre del recurso, en plural y sin acentos."; return "";}})},
 {id:"ea",b:"servicio",tipo:"editor",t:"crearErrorApi()",
  antes:["class ErrorApi extends Error {","  constructor(mensaje: string, codigo: number, campos: Record<string, string> = {}) { … }","}"],
  esq:'const mensaje = `El servidor ha respondido con el código ${respuesta.status}.`;\n\n// 1. Intenta leer el cuerpo como JSON: { error, campos }.\n\n// 2. Devuelve un ErrorApi con el mensaje del servidor, el código y los campos.\n\n// 3. Si el cuerpo no es JSON, devuelve un ErrorApi con el mensaje general.\n',
  req:["Devuelve (no lanza) un <code>ErrorApi</code> con el mensaje que envía el servidor en <code>error</code>, el código y los <code>campos</code>.","Si el cuerpo no es JSON o no trae mensaje, usa <code>mensaje</code>."],
  pista:"<code>try { const datos = await respuesta.json(); return new ErrorApi(datos.error ?? mensaje, respuesta.status, datos.campos); } catch { … }</code>",
  casos:()=>CASOS_AS.ea,chk:chkAsync("ea")},
 {id:"pe",b:"servicio",tipo:"editor",t:"pedir()",
  esq:'// 1. Haz la petición a URL_API seguida de la ruta, con las opciones.\n\n// 2. Si la respuesta no es correcta, lanza el error que crea crearErrorApi().\n\n// 3. Devuelve la respuesta.\n',
  req:["Une <code>URL_API</code> y <code>ruta</code>, y pasa <code>opciones</code> a <code>fetch()</code>.","Si <code>respuesta.ok</code> es <code>false</code>, lanza el <code>ErrorApi</code>.","Devuelve la respuesta sin leerla."],
  pista:"<code>crearErrorApi()</code> es asíncrona: <code>throw await crearErrorApi(respuesta);</code>",
  casos:()=>CASOS_AS.pe,chk:chkAsync("pe")},
 {id:"lj7",b:"servicio",tipo:"editor",t:"leerJson(), con pedir()",
  esq:'// 1. Pide la ruta con pedir(): cabecera Accept y señal.\n\n// 2. Devuelve los datos.\n',
  req:["Usa <code>pedir()</code>: no repite la dirección de la API ni la comprobación de errores.","Envía <code>Accept: application/json</code> y la señal."],
  pista:"Es la <code>leerJson()</code> de la A06.04, más corta: <code>pedir(ruta, { headers: …, signal })</code> y <code>respuesta.json()</code>.",
  casos:()=>CASOS_AS.lj7,chk:chkAsync("lj7")},
 {id:"rc",b:"integracion",tipo:"editor",t:"refrescarCatalogo()",alto:300,
  antes:["const actualizacion = ref(\"\");"],
  esq:'// 1. Si el catálogo todavía no está listo, no hagas nada.\n\n// 2. Pide los eventos y sustituye los que se ven. Indica la hora en «actualizacion».\n\n// 3. Si falla, conserva los eventos y avisa.\n',
  req:["Solo actúa si <code>estadoCarga</code> es <code>\"listo\"</code>, y <b>no</b> lo cambia: no debe verse el aviso de carga.","Si va bien, <code>actualizacion</code> muestra <code>Actualizado a las 10:30:00.</code>, con la hora de <code>toLocaleTimeString(\"es-ES\")</code>.","Si falla: <code>"+NO_ACT+"</code>"],
  pista:"<code>eventos.value = await cargarEventos();</code> dentro de <code>try</code>. Si la promesa se rechaza, la asignación no llega a hacerse: los eventos anteriores siguen ahí.",
  casos:()=>CASOS_RC,chk:chkPagina("rc",CASOS_RC,(l,v)=>{
   if(/estadoCarga\.value\s*=[^=]/.test(v))return "Al cambiar <code>estadoCarga</code>, el catálogo desaparece mientras llega la respuesta. En una actualización, los datos anteriores siguen siendo útiles: no toques ese estado.";
   if(l[2].ok&&l[1].ok&&!l[3].ok)return "El fallo no se gestiona: rodea la petición con <code>try...catch</code> y avisa en <code>actualizacion.value</code>.";
   return "";},v=>/eventos\.value\s*=\s*cargarEventos/.test(v)?"Falta <code>await</code>: estás guardando la promesa en lugar de los eventos.":/eventos\.value\s*=\s*\[\s*\]/.test(v)?"No vacíes la lista antes de pedir: si la petición falla, no quedaría nada que mostrar.":"")},
 {id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 8",req:["Se ejecutan las pruebas sobre <b>tus</b> cuatro funciones juntas."],pista:"Revisa qué prueba falla y vuelve al reto correspondiente.",
  casos:()=>CASOS_RC,chk:chkPagina(null,CASOS_RC)}
];
