/* ================= A01.02 · FestWeb en el navegador ================= */
const LAB={id:"A01.02",parte:"a0102",unidad:"UP01",titulo:"Laboratorio del navegador",subtitulo:"FestWeb en el navegador",KEY:"dwec-a0102-lab-v1",
  propias:[],cadena:[],bloqueFinal:"diagnostico",siguiente:"A01.03",ejemploLibre:'typeof document'};

const COMPONENTES=["Motor de renderizado","Motor JavaScript","Módulo de red","Almacenamiento","Seguridad","Herramientas de desarrollo"];
const FASES=["DOM","CSSOM","Árbol de renderizado","Disposición (layout)","Pintado (paint)"];
const TECNOLOGIAS=["HTML","CSS","JavaScript","TypeScript","Vue","Vite","Sass","WebAssembly"];
const T=n=>TECNOLOGIAS.indexOf(n);

const PROG_205='const precio = "20";\nconst gastosEnvio = 5;\n\nconsole.log(precio + gastosEnvio);';
const REF_205='const precio = "20";\nconst gastosEnvio = 5;\n\nconsole.log(Number(precio) + gastosEnvio);';
function chk205(v){
  const r=ejecutarPrograma(v);
  if(!r.ok)return {ok:false,html:mensajeError(r.err)+htmlSalida(r.salida)};
  const ultima=r.salida.length?r.salida[r.salida.length-1].txt:"(nada)";
  const lista=[
   {desc:"La consola muestra 25",ok:ultima==="25",obt:"la consola muestra «"+ultima+"»"},
   {desc:"precio sigue declarado como el texto \"20\" (así llega de un formulario)",ok:/const\s+precio\s*=\s*["']20["']/.test(v),obt:"has cambiado la declaración de precio"},
   {desc:"El 25 se calcula: no aparece escrito en el código",ok:!/\b25\b/.test(v),obt:"has escrito 25 directamente"}
  ];
  const ok=lista.every(x=>x.ok);
  let ay="";
  if(!ok&&ultima==="205")ay="Sigue concatenando: <code>precio</code> es una cadena y <code>+</code> une textos. Conviértelo a número antes de sumar.";
  else if(!ok&&!lista[1].ok)ay="La gracia está en corregir el cálculo, no el dato: los formularios y <code>prompt()</code> siempre entregan texto.";
  return {ok,html:(ok?"Correcto: ahora el programa suma.":"Todavía no es correcto.")+(ay?"<p>"+ay+"</p>":"")+tablaCasos(lista)+htmlSalida(r.salida)};
}

const BLOQUES=[
 {id:"navegador",titulo:"1. El navegador",intro:"Componentes del navegador, fases de construcción de la página y política del mismo origen. (Apartado 5.)"},
 {id:"tecnologias",titulo:"2. Tecnologías",intro:"Cada necesidad de FestWeb con su tecnología, y qué pone el lenguaje y qué pone el navegador. (Apartados 5.4 y 6.)"},
 {id:"guiones",titulo:"3. Guiones",intro:"Tipos de errores y tu primer programa corregido. El programa se ejecuta de verdad: su salida aparece en la consola del laboratorio. (Apartado 7.)"},
 {id:"diagnostico",titulo:"4. Diagnóstico",intro:"Cuatro situaciones reales de FestWeb. Para cada una, elige la explicación correcta. (Apartados 5 a 7.)"}
];

const RETOS=[
 {id:"comp",b:"navegador",tipo:"clasificar",t:"¿Qué componente lo hace?",
  req:["Elige el componente del navegador responsable de cada tarea (apartado 5.2)."],
  opciones:COMPONENTES,
  items:[["Calcula el tamaño de las tarjetas y las dibuja según el CSS",0],["Ejecuta el código de <code>main.js</code>",1],["Pide al servidor las imágenes de los carteles",2],
         ["Guarda la preferencia de modo oscuro en el dispositivo",3],["Impide que la página lea los datos de otra web abierta en otra pestaña",4],["Permite poner un punto de interrupción en el código",5]],
  pista:"Renderizar es convertir HTML y CSS en píxeles; el motor JavaScript solo ejecuta código; la red trae recursos."},
 {id:"fases",b:"navegador",tipo:"clasificar",t:"Las fases de construcción de la página",mostrarElegido:false,
  texto:"Ordena las fases. Están desordenadas.",
  req:["Indica qué posición ocupa cada fase (apartado 5.3). DOM y CSSOM se construyen antes que nada."],
  opciones:["1.ª","2.ª","3.ª","4.ª","5.ª"],
  items:[[FASES[3],3],[FASES[0],0],[FASES[4],4],[FASES[2],2],[FASES[1],1]],
  pista:"Primero se construyen los dos árboles (HTML → DOM, CSS → CSSOM); después se combinan; luego se calculan posiciones y, al final, se dibuja."},
 {id:"origen",b:"navegador",tipo:"clasificar",t:"¿Mismo origen que https://festweb.es?",
  req:["Un origen es protocolo + dominio + puerto (apartado 5.5). Solo es el mismo si coinciden los tres."],
  opciones:["Mismo origen","Distinto origen"],
  items:[["<code>https://festweb.es/eventos/42</code>",0],["<code>http://festweb.es</code>",1],["<code>https://api.festweb.es/eventos</code>",1],
         ["<code>https://festweb.es:443/contacto</code>",0],["<code>https://festweb.es:8443</code>",1],["<code>https://festweb.es/?categoria=teatro#lista</code>",0]],
  pista:"La ruta, los parámetros y el fragmento no forman parte del origen. Y <code>:443</code> es el puerto que HTTPS usa aunque no se escriba."},
 {id:"tec",b:"tecnologias",tipo:"clasificar",t:"Cada necesidad, su tecnología",
  req:["Elige la tecnología principal para cada necesidad (apartado 6)."],
  opciones:TECNOLOGIAS,
  items:[["Indicar que «Festival Mediterránea» es el título de la tarjeta",T("HTML")],["Dar a los botones el color corporativo",T("CSS")],["Responder al clic en «Comprar entrada»",T("JavaScript")],
         ["Que el editor avise si el precio de un evento se escribe como texto",T("TypeScript")],["Organizar la interfaz en componentes reutilizables",T("Vue")],["Servir el proyecto en local y prepararlo para publicar",T("Vite")],
         ["Usar variables y anidamiento en las hojas de estilo",T("Sass")],["Aplicar un filtro de imagen muy pesado a los carteles a gran velocidad",T("WebAssembly")]],
  pista:"HTML da significado, CSS da aspecto y JavaScript da comportamiento. TypeScript añade tipos, Vue organiza en componentes y Vite prepara el proyecto."},
 {id:"api",b:"tecnologias",tipo:"clasificar",t:"¿Lenguaje o navegador?",
  texto:"Algunas piezas que usaremos en FestWeb son del propio lenguaje (ECMAScript) y otras las proporciona el navegador.",
  req:["Clasifica cada pieza (apartados 5.4 y 6.3). Pista: lo que funcionaría igual en Node.js es del lenguaje."],
  opciones:["Del lenguaje JavaScript","API del navegador"],
  items:[["<code>const</code> y <code>let</code>",0],["<code>document.querySelector()</code>",1],["<code>if</code> y <code>for</code>",0],["<code>addEventListener()</code>",1],
         ["<code>Number(\"20\")</code>",0],["<code>localStorage</code>",1],["<code>fetch()</code>",1],["<code>Math.round()</code>",0]],
  pista:"Las APIs del navegador tienen que ver con la página, la red o el dispositivo. El lenguaje aporta variables, operadores, estructuras de control y objetos como <code>Math</code>."},
 {id:"err",b:"guiones",tipo:"clasificar",t:"¿Qué tipo de error es?",
  req:["Clasifica cada error (apartado 7.3)."],
  opciones:["De sintaxis","De ejecución","Lógico"],
  items:[["<code>console.log(\"Hola\"</code> — falta cerrar el paréntesis",0],["<code>console.log(totl)</code> cuando la variable se llama <code>total</code>",1],
         ["<code>\"35\" + 10</code> muestra <code>3510</code>",2],["<code>const aforo = 500;</code> y después <code>aforo = 600;</code>",1],
         ["El descuento se aplica a quien NO es socio y no a quien sí",2],["<code>if (precio > 0 {</code>",0]],
  pista:"Sintaxis: el código ni siquiera arranca. Ejecución: arranca y se detiene con un mensaje rojo. Lógico: termina sin mensajes, pero el resultado está mal."},
 {id:"prog",b:"guiones",tipo:"texto",t:"El error de los 205 euros",alto:120,esq:PROG_205,ref:REF_205,
  texto:"Este programa debería mostrar el precio con los gastos de envío, 25 €, pero muestra 205. Corrígelo.",
  req:["La consola debe mostrar <code>25</code>.","No cambies la declaración de <code>precio</code>: el dato llega como texto, igual que desde un formulario.","No escribas el resultado a mano: tiene que calcularse."],
  pista:"<code>Number(precio)</code> convierte la cadena en número (apartado 7.2).",chk:chk205},
 {id:"gui",b:"guiones",tipo:"test",t:"Particularidades de los guiones",
  req:["Responde a las tres preguntas (apartados 7.1, 7.2 y 7.4)."],
  preguntas:[
   ["¿Qué diferencia a un <i>script</i> de un programa tradicional de escritorio?",["Se ejecuta dentro de un programa anfitrión, como el navegador, que le da sus capacidades.","Está escrito siempre en un solo archivo.","No puede tener variables ni funciones."],0,
    "El anfitrión decide qué puede hacer el script: en el navegador hay <code>document</code>; en Node.js, acceso a archivos."],
   ["<code>let dato = 5;</code> y más adelante <code>dato = \"cinco\";</code>. ¿Qué ocurre en JavaScript?",["Funciona: el tipado es dinámico y la variable cambia de tipo.","Da un error de sintaxis.","Da un error de ejecución."],0,
    "Esa flexibilidad es cómoda, pero es el origen de muchos errores lógicos. TypeScript (UP03) lo detectaría."],
   ["¿Qué significa que FestWeb está «dirigida por eventos»?",["Que gran parte del código espera a que ocurra algo, como un clic, y entonces se ejecuta.","Que solo muestra eventos culturales.","Que se ejecuta de arriba abajo y termina."],0,
    "Con <code>addEventListener()</code> registramos qué hacer cuando ocurra algo; quien decide cuándo es la persona usuaria."]
  ]},
 {id:"diag",b:"diagnostico",tipo:"test",t:"Diagnóstico de cuatro situaciones",
  req:["Elige la explicación correcta de cada situación."],
  preguntas:[
   ["FestWeb funciona en Chrome y en Edge exactamente igual, pero en Safari una animación se ve distinta.",["Safari usa otro motor de renderizado (WebKit); Chrome y Edge comparten Blink.","Safari no ejecuta JavaScript.","Edge es una copia de Chrome con otro nombre."],0,
    "Por eso hay que probar en varios navegadores aunque se usen tecnologías estándar."],
   ["La página de FestWeb intenta leer los datos de <code>https://api.tiempo.com</code> y la consola muestra un error de CORS.",["La API no autoriza al origen de FestWeb a leer sus respuestas.","La API no existe.","El navegador no tiene conexión."],0,
    "La política del mismo origen bloquea la lectura salvo que el otro origen la permita con cabeceras CORS."],
   ["Un elemento tiene <code>display: none</code> y el código JavaScript lo encuentra sin problemas con <code>querySelector()</code>.",["Es normal: está en el DOM, aunque no en el árbol de renderizado.","Es un error del navegador.","Significa que el CSS no se ha cargado."],0,
    "El DOM representa el documento completo; el árbol de renderizado, solo lo visible."],
   ["Un archivo <code>main.ts</code> se enlaza directamente en el HTML y el navegador muestra un error de sintaxis en la primera anotación de tipo.",["El navegador no entiende TypeScript: hay que transformarlo antes en JavaScript.","Falta un punto y coma.","El archivo es demasiado grande."],0,
    "TypeScript se transforma en JavaScript antes de llegar al navegador. En el curso de eso se encarga Vite."]
  ]}
];
