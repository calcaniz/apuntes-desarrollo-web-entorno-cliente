/* ================= A06.01 · El orden de ejecución ================= */
const LAB={id:"A06.01",parte:"a0601",unidad:"UP06",titulo:"Laboratorio de asincronía",subtitulo:"El orden de ejecución",KEY:"dwec-a0601-lab-v1",
  propias:["mm"],cadena:[],bloqueFinal:"aviso",siguiente:"A06.02",ejemploLibre:'setTimeout(() => console.log("Ha pasado un segundo"), 1000)'};

Object.assign(FN,{mm:{lab:"a0601",modulo:"App.vue",nombre:"mostrarMensaje",
  cab:"function mostrarMensaje(texto: string): void {",js:"function mostrarMensaje(texto) {",
  ref:'clearTimeout(temporizadorMensaje);\nmensaje.value = texto;\ntemporizadorMensaje = setTimeout(() => {\n  mensaje.value = MENSAJE_INICIAL;\n}, DURACION_MENSAJE);'}});
const CTE=CTE_EVENTOS;
const APP=simularApp({estado:'const eventos = ref(eventosIniciales), resenas = ref(resenasIniciales);\nconst DURACION_MENSAJE = 5000;\nlet temporizadorMensaje;',vista:'{ estado: "listo" }',mensaje:'mostrarMensaje(texto);'});
programa=(o,sobre)=>CTE+APP.replace("montado = true;",()=>libreria(o||O_VACIO,sobre)+"montado = true;");

const L_ORD1=['console.log("A");                           // '+H+'.ª','setTimeout(() => console.log("B"), 1000);   // '+H+'.ª','setTimeout(() => console.log("C"), 0);      // '+H+'.ª','console.log("D");                           // '+H+'.ª'];
const L_ORD2=['function pedirAforo() {','  setTimeout(() => {','    console.log("aforo recibido");          // '+H+'.ª','  }, 500);','  console.log("aforo pedido");              // '+H+'.ª','}','',
 'console.log("inicio");                      // '+H+'.ª','pedirAforo();','setTimeout(() => console.log("aviso"), 200); // '+H+'.ª','console.log("fin");                         // '+H+'.ª'];
const L_BLOQ=['setTimeout(() => console.log("Aviso"), 1000);','calcularEstadisticas();   // Código síncrono: tarda 3 segundos.','console.log("Fin");','',
 '// Primera palabra que se muestra: '+H,'// «Aviso» aparece a los '+H+' segundos de empezar','// ¿Responde un botón mientras se calcula? (sí/no) '+H];
const posic=(n,d)=>({desc:d,acepta:[String(n),n+".ª",n+"ª"]});

const SAL_CUENTA=[[0,"La venta empieza en 3"],[1000,"La venta empieza en 2"],[2000,"La venta empieza en 1"],[3000,"¡Entradas a la venta!"]];
const ESQ_CUENTA='let segundos = 3;\nconsole.log(`La venta empieza en ${segundos}`);\n\n// Cada segundo, resta uno y muestra el mensaje que corresponda.\n// Al llegar a 0, detén el temporizador.\n';
const REF_CUENTA='let segundos = 3;\nconsole.log(`La venta empieza en ${segundos}`);\n\nconst temporizador = setInterval(() => {\n  segundos--;\n\n  if (segundos === 0) {\n    console.log("¡Entradas a la venta!");\n    clearInterval(temporizador);\n    return;\n  }\n\n  console.log(`La venta empieza en ${segundos}`);\n}, 1000);\n';

const SAL_CALL=[[0,"Consulta enviada"],[500,"Quedan 1800 entradas"]];
const ESQ_CALL='function consultarEntradas(eventoId) {\n  let entradas;\n\n  setTimeout(() => {\n    entradas = 1800;   // La respuesta tarda medio segundo.\n  }, 500);\n\n  return entradas;\n}\n\nconst entradas = consultarEntradas(1);\nconsole.log("Consulta enviada");\nconsole.log(`Quedan ${entradas} entradas`);\n';
const REF_CALL='function consultarEntradas(eventoId, alRecibir) {\n  setTimeout(() => {\n    alRecibir(1800);\n  }, 500);\n}\n\nconsultarEntradas(1, (entradas) => {\n  console.log(`Quedan ${entradas} entradas`);\n});\nconsole.log("Consulta enviada");\n';

const inscribir=n=>()=>{const t=tarjetas().find(x=>txt(x,".evento__titulo")===n); pulsar(t,".boton-inscripcion");};
const INI="Selecciona un evento para consultar sus datos.", M1="Inscripción solicitada: Jazz al Port · 22,00 €", M2="Inscripción solicitada: Nits al Castell · Gratuito";
const mens=e=>()=>{const m=mensajeTxt(); return {ok:m===e,obt:"se ve «"+m+"»"};};
const CASOS_MM=[
 {desc:"Al pulsar «Inscribirme» en Jazz al Port, el mensaje aparece al momento",pasos:[[0,inscribir("Jazz al Port")],[10,mens(M1)]]},
 {desc:"A los 4,9 segundos el mensaje sigue ahí",pasos:[[0,inscribir("Jazz al Port")],[4900,mens(M1)]]},
 {desc:"A los 5,1 segundos se ve otra vez el mensaje inicial",pasos:[[0,inscribir("Jazz al Port")],[5100,mens(INI)]]},
 {desc:"Dos inscripciones, a los 0 y a los 3 segundos: a los 5,1 se sigue viendo la segunda",pasos:[[0,inscribir("Jazz al Port")],[3000,inscribir("Nits al Castell")],[5100,mens(M2)]]},
 {desc:"Dos inscripciones, a los 0 y a los 3 segundos: la segunda desaparece a los 8 segundos",pasos:[[0,inscribir("Jazz al Port")],[3000,inscribir("Nits al Castell")],[7900,mens(M2)],[8100,mens(INI)]]}
];

const BLOQUES=[
 {id:"conceptos",titulo:"1. Conceptos",intro:"Distingue el código síncrono del asíncrono y valora qué se gana y qué se complica al no esperar. (Apartado 2.)",nota:false},
 {id:"orden",titulo:"2. Predecir el orden",intro:"Lee cada programa y escribe en qué orden se muestran los mensajes. Primero todo lo síncrono; después, los callbacks que esperan su turno. (Apartados 3.1 a 3.3.)",nota:false},
 {id:"tiempo",titulo:"3. Temporizadores",intro:"Escribe programas con <code>setTimeout()</code> y <code>setInterval()</code>. El laboratorio adelanta el reloj: verás el resultado al momento, con el instante en que aparecería cada línea. (Apartados 3.4 a 3.6.)",nota:false},
 {id:"aviso",titulo:"4. El aviso temporal",intro:"Escribe la función que muestra un mensaje en FestWeb y lo retira a los cinco segundos. Cuando la resuelvas, pulsa <b>Inscribirme</b> en la página de la izquierda: ahí el tiempo es real. (Paso 4.)"}
];
const RETOS=[
 {id:"clas",b:"conceptos",tipo:"clasificar",t:"¿Se espera o no se espera?",opciones:["Síncrono","Asíncrono"],
  req:["Indica si cada operación termina antes de pasar a la línea siguiente (síncrona) o si su resultado llega más tarde (asíncrona)."],
  items:[["<code>eventos.filter((e) =&gt; e.destacado)</code>",0],["El callback de <code>setTimeout()</code>",1],["<code>JSON.parse(texto)</code>",0],["Pedir el catálogo a un servidor",1],["<code>localStorage.getItem(\"festweb-favoritos\")</code>",0],["El manejador de <code>@click</code>",1],["El callback que recibe <code>sort()</code>",0],["Enviar una reseña al servidor",1]],
  pista:"Recibir un callback no hace asíncrona a una función: <code>filter()</code> y <code>sort()</code> lo ejecutan en el momento. Es asíncrono lo que depende del tiempo, de la red o de la persona usuaria."},
 {id:"vent",b:"conceptos",tipo:"test",t:"Ventajas e inconvenientes",
  req:["Responde a las cinco preguntas (apartados 2.3 y 2.4)."],
  preguntas:[
   ["Una petición síncrona tarda tres segundos. ¿Qué nota quien usa la página?",["La página se queda congelada: no responde ni a los clics ni al teclado.","Nada: el navegador sigue respondiendo.","Que la petición llega antes."],0,"El hilo principal está ocupado esperando y no puede atender nada más."],
   ["¿Qué permite la comunicación asíncrona en una aplicación como FestWeb?",["Pedir solo los datos que faltan y actualizar una parte de la página.","Que el servidor responda más deprisa.","Que la aplicación funcione sin conexión."],0,"El servidor tarda lo mismo. Lo que mejora es que la página no se recarga ni se bloquea mientras tanto."],
   ["¿Cuál de estos es un inconveniente real de la comunicación asíncrona?",["Hay que decidir qué se muestra mientras se espera y qué se hace si falla.","No se puede usar con TypeScript.","Bloquea el hilo principal."],0,"Cada operación asíncrona añade estados: cargando, terminada o fallida."],
   ["Se hacen dos peticiones seguidas, A y B. ¿En qué orden llegan las respuestas?",["No se sabe: puede llegar antes la de B.","Siempre primero la de A.","Las dos a la vez."],0,"Cada respuesta depende de la red y del servidor. El código no puede suponer un orden."],
   ["¿En qué caso <b>no</b> aporta nada hacerlo asíncrono?",["Sumar los precios de ocho eventos que ya están en memoria.","Descargar el catálogo.","Esperar cinco segundos para ocultar un aviso."],0,"Un cálculo corto con datos que ya tenemos termina en menos de un milisegundo."]
  ],pista:"La asincronía no acelera la red: evita que la página se quede parada mientras espera."},
 {id:"ord1",b:"orden",tipo:"huecos",sinPagina:true,t:"Un temporizador de 0 milisegundos",lineas:L_ORD1,ref:["1","4","3","2"],
  req:["Escribe en cada línea la posición (1, 2, 3 o 4) en la que se muestra su mensaje."],
  pista:"<code>setTimeout(…, 0)</code> no ejecuta el callback ahora: lo pone en la cola. Antes tiene que terminar todo el código síncrono.",
  chk:chkHuecos([posic(1,"Mensaje A"),posic(4,"Mensaje B"),posic(3,"Mensaje C"),posic(2,"Mensaje D")],(l,v)=>/^2/.test(v[2])?"Con 0 ms, el callback de C también espera en la cola: D es código síncrono y va antes.":"")},
 {id:"ord2",b:"orden",tipo:"huecos",sinPagina:true,t:"Una función que pide y no espera",lineas:L_ORD2,ref:["5","2","1","4","3"],
  req:["Escribe la posición (de 1 a 5) en la que se muestra cada mensaje."],
  pista:"Ejecuta mentalmente solo las líneas síncronas, incluida la de dentro de <code>pedirAforo()</code>. Después ordena los callbacks por su tiempo.",
  chk:chkHuecos([posic(5,"aforo recibido"),posic(2,"aforo pedido"),posic(1,"inicio"),posic(4,"aviso"),posic(3,"fin")],(l,v)=>/^3/.test(v[1])||/^1/.test(v[1])?"<code>pedirAforo()</code> se ejecuta entera antes de pasar a la línea siguiente, salvo el callback de su temporizador.":"")},
 {id:"bloq",b:"orden",tipo:"huecos",sinPagina:true,t:"Cuando el hilo está ocupado",lineas:L_BLOQ,ref:["Fin","3","no"],
  req:["Completa las tres respuestas. <code>calcularEstadisticas()</code> es una función síncrona que tarda tres segundos."],
  pista:"El temporizador avisa al cabo de un segundo, pero su callback no puede ejecutarse hasta que el hilo principal queda libre.",
  chk:chkHuecos([{desc:"Primera palabra",acepta:["fin"]},{desc:"Segundos que tarda «Aviso»",acepta:["3","3 s","tres"]},{desc:"¿Responde un botón?",acepta:["no"]}],(l,v)=>v[1]==="1"?"1000 ms es el tiempo <b>mínimo</b>. A los mil milisegundos el hilo sigue ocupado con el cálculo.":v[1]==="4"?"El segundo del temporizador cuenta desde que se crea, a la vez que se hace el cálculo: no se suman.":"")},
 {id:"cuenta",b:"tiempo",tipo:"texto",sinPagina:true,t:"Cuenta atrás para la venta",alto:280,esq:ESQ_CUENTA,ref:REF_CUENTA,
  texto:"Las entradas salen a la venta dentro de tres segundos. El programa debe mostrar:"+salidaConTiempos(SAL_CUENTA),
  req:["Cada mensaje aparece en su segundo.","Usa <code>setInterval()</code>.","Al terminar, el temporizador queda detenido con <code>clearInterval()</code>."],
  pista:"Guarda lo que devuelve <code>setInterval()</code> en una constante. Dentro del callback: resta uno; si ha llegado a 0, muestra el mensaje final y llama a <code>clearInterval()</code>; si no, muestra los segundos que quedan.",
  chk:chkProgAsync({casos:[{nombre:"Ejecución del programa",espera:SAL_CUENTA,hasta:10000}],
   reglas:[R.usa(/\bsetInterval\s*\(/,"Usa setInterval()"),{desc:"El temporizador se detiene al terminar",test:(c,o,e)=>e[0].r.env.reloj.activos()===0,obt:"el temporizador sigue funcionando"}],
   ayuda:(c,f,e)=>{const t=e[0].r.salida.map(x=>x.txt); if(t.some(x=>/en (0|-)/.test(x)))return "La cuenta sigue después de llegar a 0: detén el temporizador con <code>clearInterval()</code> y termina el callback con <code>return</code>."; if(!/clearInterval/.test(c))return "Falta detener el temporizador: <code>clearInterval(temporizador)</code>."; return "";}})},
 {id:"call",b:"tiempo",tipo:"texto",sinPagina:true,t:"El resultado que todavía no ha llegado",alto:330,esq:ESQ_CALL,ref:REF_CALL,
  texto:"Este programa muestra «Quedan undefined entradas». <code>consultarEntradas()</code> devuelve el valor antes de que llegue. Corrígelo para que reciba un <b>callback</b> y lo llame con las entradas cuando las tenga. Debe mostrar:"+salidaConTiempos(SAL_CALL),
  req:["«Consulta enviada» aparece al momento y las entradas, a los 500 ms.","<code>consultarEntradas()</code> recibe una función como segundo parámetro.","La respuesta sigue tardando medio segundo: no quites el temporizador."],
  pista:"Añade un parámetro, por ejemplo <code>alRecibir</code>, y llámalo dentro del <code>setTimeout()</code>: <code>alRecibir(1800)</code>. El mensaje de las entradas se escribe en el callback que envías al invocarla.",
  chk:chkProgAsync({casos:[{nombre:"Ejecución del programa",espera:SAL_CALL}],
   reglas:[R.usa(/consultarEntradas\s*(=\s*)?\(\s*\w+\s*,\s*\w+/,"consultarEntradas() recibe un callback","solo tiene un parámetro"),R.usa(/setTimeout\s*\([\s\S]*500/,"Conserva el temporizador de 500 ms")],
   ayuda:(c,f,e)=>e[0].r.salida.some(x=>/undefined/.test(x.txt))?"<code>return</code> se ejecuta antes que el callback del temporizador. Nada de lo que se asigne más tarde puede volver por un <code>return</code> que ya se ha ejecutado.":""})},
 {id:"mm",b:"aviso",tipo:"editor",t:"mostrarMensaje()",
  antes:["const MENSAJE_INICIAL = \"Selecciona un evento para consultar sus datos.\";","const DURACION_MENSAJE = 5000;","","const mensaje = ref(MENSAJE_INICIAL);","let temporizadorMensaje: number | undefined;"],
  esq:'// 1. Si había un aviso pendiente de retirar, anula su temporizador.\n\n// 2. Muestra el texto.\n\n// 3. Programa la vuelta a MENSAJE_INICIAL y guarda el temporizador.\n',
  req:["Muestra el texto en <code>mensaje</code> al momento.","A los <code>DURACION_MENSAJE</code> milisegundos vuelve a mostrar <code>MENSAJE_INICIAL</code>.","Si llega otro mensaje antes, los cinco segundos empiezan a contar de nuevo."],
  pista:"<code>clearTimeout(temporizadorMensaje)</code> al principio: con <code>undefined</code> no hace nada. Después asigna el texto y guarda en <code>temporizadorMensaje</code> lo que devuelve <code>setTimeout()</code>.",
  casos:()=>CASOS_MM,
  chk:chkPagina("mm",CASOS_MM,(l,v)=>{
   if(l[0].ok&&l[1].ok&&l[2].ok&&!l[3].ok)return "Con dos mensajes seguidos, el temporizador del primero retira el segundo antes de tiempo. Anúlalo con <code>clearTimeout()</code> antes de mostrar el nuevo, y recuerda guardar el identificador en <code>temporizadorMensaje</code>.";
   if(!l[0].ok&&/setTimeout/.test(v))return "El mensaje no aparece al momento: asigna <code>mensaje.value = texto</code> fuera del callback. ¿Has usado <code>.value</code>?";
   if(l[1].ok&&!l[2].ok)return "El mensaje no se retira: dentro del callback, asigna <code>MENSAJE_INICIAL</code> a <code>mensaje.value</code>.";
   return "";},v=>/(^|[^.\w])mensaje\s*=[^=]/.test(v)?"<code>mensaje</code> es una referencia de Vue: su contenido está en <code>mensaje.value</code>.":"")}
];
