/* ================= A06.02 · Una carga con promesas ================= */
const LAB={id:"A06.02",parte:"a0602",unidad:"UP06",titulo:"Laboratorio de promesas",subtitulo:"Una carga con promesas",KEY:"dwec-a0602-lab-v1",
  propias:["es","sp","ce","ic0"],cadena:[],bloqueFinal:"integracion",siguiente:"A06.03",ejemploLibre:'esperar(1000).then(() => "ya")'};
const CTE=CTE_EVENTOS+CTE_VALIDAR;
const APP=simularApp({estado:'const eventos = ref([]), resenas = ref(resenasIniciales), cargando = ref(true), errorCarga = ref("");',
  vista:'{ estado: cargando.value ? "cargando" : errorCarga.value !== "" ? "error" : "listo", mensaje: errorCarga.value }',arranque:'iniciarCatalogo();'});
programa=(o,sobre)=>CTE+APP.replace("montado = true;",()=>libreria(o||O_VACIO,sobre)+"montado = true;");

const L_ORD=['console.log("A");                                  // '+H+'.ª','setTimeout(() => console.log("B"), 0);             // '+H+'.ª','Promise.resolve().then(() => console.log("C"));    // '+H+'.ª','console.log("D");                                  // '+H+'.ª'];
const L_CAD=['// ¿Qué muestra la consola en cada caso?','Promise.resolve(10)','  .then((n) => n + 5)','  .then((n) => console.log(n));      // '+H,'','Promise.resolve(10)','  .then((n) => { n + 5; })','  .then((n) => console.log(n));      // '+H,'','Promise.reject(new Error("Sin red"))','  .then(() => 10)','  .catch(() => 0)','  .then((n) => console.log(n));      // '+H];
const posic=(n,d)=>({desc:d,acepta:[String(n),n+".ª",n+"ª"]});

const ANTES_USAR='const consultarEntradas = (eventoId) => new Promise((res, rej) => setTimeout(() => eventoId === 1 ? res(1800) : rej(new Error("el evento no existe")), 800));\nconst eventoId = @;\n';
const caso=(id,l)=>({nombre:"Con eventoId = "+id,antes:ANTES_USAR.replace("@",id),espera:l});
const SAL_OK=[[0,"Consultando…"],[800,"Quedan 1800 entradas"],[800,"Consulta terminada"]], SAL_KO=[[0,"Consultando…"],[800,"Error: el evento no existe"],[800,"Consulta terminada"]];
const ESQ_USAR='console.log("Consultando…");\n\nconsultarEntradas(eventoId)\n  // Si se cumple: muestra «Quedan 1800 entradas».\n\n  // Si se rechaza: muestra «Error: » y el mensaje del error.\n\n  // En los dos casos, al final: muestra «Consulta terminada».\n';
const REF_USAR='console.log("Consultando…");\n\nconsultarEntradas(eventoId)\n  .then((entradas) => {\n    console.log(`Quedan ${entradas} entradas`);\n  })\n  .catch((error) => {\n    console.log(`Error: ${error.message}`);\n  })\n  .finally(() => {\n    console.log("Consulta terminada");\n  });\n';

const SIN_RED="No hay conexión con el servidor.";
CASOS_AS.es=[
 {desc:"esperar(1000) devuelve una promesa que se cumple a los 1000 ms",llamar:F=>F.esperar(1000),ver:r=>({ok:r.estado==="cumplida"&&r.t===1000,obt:describirRes(r)})},
 {desc:"esperar(250) se cumple a los 250 ms",llamar:F=>F.esperar(250),ver:r=>({ok:r.estado==="cumplida"&&r.t===250,obt:describirRes(r)})},
 {desc:"esperar(300).then(() => \"listo\") se cumple con \"listo\"",llamar:F=>F.esperar(300).then(()=>"listo"),ver:cumple("listo",300)}
];
AYUDA_AS.es=(l,v)=>/setTimeout\s*\(\s*resolve\s*\(\s*\)/.test(v)||l[0].res.t===0?"La promesa se cumple en el acto: <code>resolve()</code>, con paréntesis, se ejecuta ya. Envía la función a <code>setTimeout()</code>: <code>setTimeout(resolve, ms)</code>.":"";
CASOS_AS.sp=[
 {desc:"Con conexión, simularPeticion([1, 2], 900) se cumple con [1, 2] a los 900 ms",llamar:F=>F.simularPeticion([1,2],900),ver:cumple([1,2],900)},
 {desc:"Con conexión, simularPeticion(\"hola\", 100) se cumple con \"hola\"",llamar:F=>F.simularPeticion("hola",100),ver:cumple("hola",100)},
 {desc:"Sin conexión, se rechaza a los 900 ms con el error «"+SIN_RED+"»",enLinea:false,llamar:F=>F.simularPeticion([1,2],900),ver:rechaza(SIN_RED,900)}
];
AYUDA_AS.sp=(l,v)=>{
 const s=l[2].res;
 if(l[0].ok&&s.estado==="cumplida")return "Sin conexión también se cumple: comprueba <code>navigator.onLine</code> después de la espera y, si es <code>false</code>, lanza un error con <code>throw</code> (dentro de <code>then()</code>) o llama a <code>reject()</code>.";
 if(s.estado==="rechazada"&&!(s.error&&s.error.message))return "Rechaza la promesa con un objeto <code>Error</code>, no con un texto: <code>new Error(\"…\")</code>.";
 if(s.estado==="lanza")return "El error se lanza antes de devolver la promesa. Debe producirse dentro del callback de <code>then()</code>, cuando ha pasado el tiempo.";
 if(l[0].res.estado==="cumplida"&&l[0].res.valor===undefined)return "La promesa se cumple sin valor: devuelve <code>datos</code> dentro del callback de <code>then()</code>.";
 return "";
};
CASOS_AS.ce=[
 {desc:"cargarEventos() se cumple a los 1500 ms con los ocho eventos iniciales",llamar:F=>F.cargarEventos(),ver:r=>({ok:r.estado==="cumplida"&&r.t===1500&&Array.isArray(r.valor)&&r.valor.length===8,obt:describirRes(r)})},
 {desc:"Entrega una copia: vaciar el resultado no cambia la siguiente carga",llamar:F=>F.cargarEventos().then(l=>{l.length=0; return F.cargarEventos();}),ver:r=>({ok:r.estado==="cumplida"&&r.valor.length===8,obt:describirRes(r)})},
 {desc:"Sin conexión, se rechaza con «"+SIN_RED+"»",enLinea:false,llamar:F=>F.cargarEventos(),ver:rechaza(SIN_RED)}
];
AYUDA_AS.ce=(l,v)=>l[0].ok&&!l[1].ok?"Estás entregando el propio array <code>eventosIniciales</code>. Entrega una copia: <code>[...eventosIniciales]</code>.":"";

const CASOS_IC=[
 {desc:"Nada más abrir la página se ve «Cargando los eventos…»",pasos:[[0,seVe("cargando")],[1400,seVe("cargando")]]},
 {desc:"Al cumplirse la promesa (1500 ms) desaparece el aviso y se ven las 8 tarjetas",pasos:[[1600,seVe("listo",8)]]},
 {desc:"Sin conexión se ve el mensaje «"+SIN_RED+"»",enLinea:false,pasos:[[1600,seVe("error",SIN_RED)]]},
 {desc:"Con el error a la vista, al pulsar «Reintentar» vuelve el aviso de carga",enLinea:false,pasos:[[1600,seVe("error",SIN_RED)],[2000,pulsarCarga("reintentar")],[2100,seVe("cargando")]]},
 {desc:"Si al reintentar ya hay conexión, se ven las 8 tarjetas",enLinea:false,pasos:[[1600,seVe("error",SIN_RED)],[2000,c=>{c.enLinea=true;}],[2010,pulsarCarga("reintentar")],[3600,seVe("listo",8)]]},
 {desc:"Si hay eventos guardados en el navegador, se muestran esos",preparar:a=>a.local.setItem("festweb-eventos",JSON.stringify(EVENTOS.slice(0,3))),pasos:[[1600,seVe("listo",3)]]}
];
const PREVIA_IC=v=>/eventos\.value\s*=\s*cargarEventos/.test(v)?"<code>cargarEventos()</code> devuelve una <b>promesa</b>, no los eventos. Los eventos se reciben en el callback de <code>then()</code>.":"";
const AYUDA_IC=(l,v)=>{
 if(!l[0].ok&&/cargando\.value\s*=\s*false/.test(v)&&!/finally\s*\(/.test(v))return "El aviso desaparece demasiado pronto: <code>cargando.value = false</code> debe ejecutarse cuando la promesa termina, dentro de <code>finally()</code>.";
 if(!l[2].ok&&/en la consola/.test(l[2].obt))return "La promesa se rechaza y nadie lo gestiona. Añade <code>.catch()</code> y guarda el mensaje en <code>errorCarga.value</code>.";
 if(l[1].ok&&!l[2].ok&&/Cargando/.test(l[2].obt))return "Cuando falla, el aviso de carga no se retira. Con <code>finally()</code> se ejecuta tanto si va bien como si va mal.";
 if(l[2].ok&&!l[3].ok)return "Al reintentar, la función tiene que volver al estado inicial: <code>cargando.value = true</code> y <code>errorCarga.value = \"\"</code>.";
 if(l[2].ok&&l[3].ok&&!l[4].ok)return "El error anterior sigue guardado: vacía <code>errorCarga.value</code> al empezar cada carga.";
 if(l[1].ok&&!l[5].ok)return "Los eventos recibidos son los <b>predeterminados</b>: pásalos por <code>recuperarEventos(datos)</code>, como antes hacías con <code>eventosIniciales</code>.";
 return "";
};

const BLOQUES=[
 {id:"estados",titulo:"1. Entender las promesas",intro:"Los estados de una promesa, el orden en que se ejecutan sus callbacks y el valor que pasa de un <code>then()</code> al siguiente. (Apartados 4.1 a 4.4 y 5.4.)"},
 {id:"usar",titulo:"2. Usar una promesa",intro:"Recibe el resultado de una función que ya devuelve una promesa, también cuando falla. (Apartados 4.2 y 4.3.)"},
 {id:"crear",titulo:"3. Crear promesas",intro:"Escribe <code>esperar()</code> y las dos funciones de <code>services/catalogo.ts</code> que simulan un servidor. Las pruebas usan un reloj simulado: no hay que esperar. (Pasos 3 y 4.)"},
 {id:"integracion",titulo:"4. Integración",intro:"Carga el catálogo en <code>App.vue</code> con tus funciones. Con el reto resuelto, prueba en la página de la izquierda: elige <b>Sin conexión</b>, pulsa <b>Recargar la página</b> y, después, recupera la conexión y pulsa <b>Reintentar</b>. (Pasos 5 y 6.)"}
];
const RETOS=[
 {id:"est",b:"estados",tipo:"test",t:"La vida de una promesa",
  req:["Responde a las cinco preguntas (apartados 4.1 a 4.3)."],
  preguntas:[
   ["¿Cuáles son los tres estados de una promesa?",["Pendiente, cumplida y rechazada.","Abierta, enviada y cerrada.","Cargando, lista y vacía."],0,"Empieza pendiente y termina cumplida, con un valor, o rechazada, con un motivo."],
   ["Una promesa ya se ha cumplido. ¿Puede rechazarse después?",["No: su estado cambia una sola vez.","Sí, si se llama a <code>reject()</code>.","Sí, si falla la red."],0,"Una vez resuelta, las llamadas posteriores a <code>resolve()</code> o <code>reject()</code> no tienen efecto."],
   ["<code>const datos = cargarEventos();</code> y <code>cargarEventos()</code> devuelve una promesa. ¿Qué contiene <code>datos</code>?",["La promesa, aún pendiente.","El array de eventos.","<code>undefined</code>."],0,"Los eventos solo se reciben en el callback de <code>then()</code> (o con <code>await</code>, en la sesión siguiente)."],
   ["En <code>pedir().then(a).catch(b).finally(c)</code>, la promesa de <code>pedir()</code> se rechaza. ¿Qué se ejecuta?",["<code>b</code> y después <code>c</code>.","Solo <code>b</code>.","<code>a</code>, <code>b</code> y <code>c</code>."],0,"El rechazo salta los <code>then()</code> hasta el primer <code>catch()</code>. <code>finally()</code> se ejecuta siempre."],
   ["Dentro del callback de <code>then()</code> se produce un error. ¿Qué ocurre?",["La promesa que devuelve <code>then()</code> se rechaza y lo recibe el <code>catch()</code> siguiente.","La aplicación se detiene.","Se ignora."],0,"Por eso basta un <code>catch()</code> al final de la cadena para todos los pasos."]
  ],pista:"Piensa en un pedido a domicilio: está en camino, llega o no llega, y una vez que ha llegado ya no puede perderse."},
 {id:"ordp",b:"estados",tipo:"huecos",sinPagina:true,t:"Promesas y temporizadores",lineas:L_ORD,ref:["1","4","3","2"],
  req:["Escribe la posición (de 1 a 4) en la que se muestra cada mensaje."],
  pista:"Primero, el código síncrono. Después, las microtareas (callbacks de promesas). Al final, los temporizadores (apartado 5.4).",
  chk:chkHuecos([posic(1,"Mensaje A"),posic(4,"Mensaje B"),posic(3,"Mensaje C"),posic(2,"Mensaje D")],(l,v)=>/^3/.test(v[1])?"Aunque el temporizador se ha creado antes, los callbacks de las promesas tienen prioridad.":/^2/.test(v[2])?"La promesa ya está cumplida, pero su callback nunca se ejecuta en el momento: espera a que termine el código síncrono.":"")},
 {id:"cad",b:"estados",tipo:"huecos",sinPagina:true,t:"El valor que pasa al siguiente",lineas:L_CAD,ref:["15","undefined","0"],
  req:["Escribe lo que muestra cada <code>console.log()</code>."],
  pista:"Cada <code>then()</code> recibe lo que ha <b>devuelto</b> el anterior. Con llaves, sin <code>return</code> no se devuelve nada.",
  chk:chkHuecos([{desc:"Retorno implícito",acepta:["15"]},{desc:"Con llaves y sin return",acepta:["undefined"]},{desc:"Tras un catch()",acepta:["0"]}],(l,v)=>v[1]==="15"||v[1]==="10"?"La flecha <code>(n) =&gt; { n + 5; }</code> tiene llaves y no tiene <code>return</code>: devuelve <code>undefined</code>.":!l[2].ok?"<code>catch()</code> también devuelve un valor, y la cadena continúa con él.":"")},
 {id:"usar",b:"usar",tipo:"texto",sinPagina:true,t:"¿Cuántas entradas quedan?",alto:300,esq:ESQ_USAR,ref:REF_USAR,
  texto:"<code>consultarEntradas(eventoId)</code> ya existe: devuelve una promesa que se cumple con un número o se rechaza con un <code>Error</code>. Con el evento 1 debe mostrarse lo primero; con el evento 99, lo segundo:"+salidaConTiempos(SAL_OK)+salidaConTiempos(SAL_KO),
  req:["Funciona con los dos eventos.","Usa <code>then()</code>, <code>catch()</code> y <code>finally()</code>."],
  pista:"Encadena los tres métodos sobre la llamada: <code>.then((entradas) =&gt; { … })</code>, <code>.catch((error) =&gt; { … })</code> y <code>.finally(() =&gt; { … })</code>. El mensaje está en <code>error.message</code>.",
  chk:chkProgAsync({casos:[caso(1,SAL_OK),caso(99,SAL_KO)],reglas:[R.usa(/\.\s*then\s*\(/,"Usa then()"),R.usa(/\.\s*catch\s*\(/,"Usa catch()"),R.usa(/\.\s*finally\s*\(/,"Usa finally()")],
   ayuda:(c,f,e)=>{const t=e.map(x=>x.r.salida.map(y=>y.txt).join("|")).join("|"); if(/Uncaught \(in promise\)/.test(t))return "Con el evento 99 la promesa se rechaza y nadie lo gestiona: añade <code>.catch()</code>."; if(/Error: Error:/.test(t))return "Muestra solo el mensaje: <code>error.message</code>."; return "";}})},
 {id:"es",b:"crear",tipo:"editor",t:"esperar()",
  esq:'// Devuelve una promesa que se cumple cuando han pasado «ms» milisegundos.\n',
  req:["Devuelve una promesa.","Se cumple, sin valor, cuando han pasado <code>ms</code> milisegundos."],
  pista:"<code>return new Promise((resolve) =&gt; { … });</code> y, dentro, un <code>setTimeout()</code> que llame a <code>resolve</code> (apartado 5.1).",
  casos:()=>CASOS_AS.es,chk:chkAsync("es")},
 {id:"sp",b:"crear",tipo:"editor",t:"simularPeticion()",
  esq:'// 1. Espera «ms» milisegundos con tu función esperar().\n\n// 2. Cuando termine la espera:\n//    - si no hay conexión (navigator.onLine es false), lanza un error;\n//    - si la hay, entrega los datos.\n',
  req:["Se cumple con <code>datos</code> cuando han pasado <code>ms</code> milisegundos.","Si al terminar la espera no hay conexión, se rechaza con un <code>Error</code> cuyo mensaje es <code>No hay conexión con el servidor.</code>"],
  pista:"<code>return esperar(ms).then(() =&gt; { … });</code>. Dentro del callback, <code>throw new Error(…)</code> rechaza la promesa y <code>return datos</code> la cumple (apartado 4.4).",
  casos:()=>CASOS_AS.sp,chk:chkAsync("sp")},
 {id:"ce",b:"crear",tipo:"editor",t:"cargarEventos()",
  esq:'// Simula una petición de 1500 ms que entrega una copia de eventosIniciales.\n',
  req:["Se cumple a los 1500 ms con una <b>copia</b> de <code>eventosIniciales</code>.","Sin conexión, se rechaza con el error de <code>simularPeticion()</code>."],
  pista:"Una línea: devuelve la promesa de <code>simularPeticion()</code>, con <code>[...eventosIniciales]</code> y el tiempo.",
  casos:()=>CASOS_AS.ce,chk:chkAsync("ce")},
 {id:"ic0",b:"integracion",tipo:"editor",t:"iniciarCatalogo()",alto:380,
  antes:["const eventos = ref<IEvento[]>([]);","const cargando = ref(true);","const errorCarga = ref(\"\");"],
  esq:'// 1. Estado inicial: cargando y sin error.\n\n// 2. Pide los eventos.\n//    - Si llegan: guárdalos en «eventos», pasándolos antes por recuperarEventos().\n//    - Si falla: guarda el mensaje del error en «errorCarga».\n//    - En los dos casos: deja de cargar.\n',
  req:["Mientras se espera, <code>cargando</code> vale <code>true</code> y no hay error.","Los eventos recibidos se guardan con <code>recuperarEventos(datos)</code>.","Si falla, <code>errorCarga</code> contiene el mensaje del error.","Se puede llamar otra vez para reintentar."],
  pista:"Primero las dos asignaciones síncronas. Después, <code>cargarEventos().then(…).catch(…).finally(…)</code>.",
  casos:()=>CASOS_IC,chk:chkPagina("ic0",CASOS_IC,AYUDA_IC,PREVIA_IC)},
 {id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 6",
  req:["Se ejecutan las pruebas sobre <b>tus</b> cuatro funciones juntas."],pista:"Revisa qué prueba falla y vuelve al reto correspondiente.",
  casos:()=>CASOS_IC,chk:chkPagina(null,CASOS_IC)}
];
