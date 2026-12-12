/* ================= A02.01 · Datos de un evento ================= */
const LAB={id:"A02.01",parte:"a0201",unidad:"UP02",titulo:"Laboratorio de datos",subtitulo:"Datos de un evento",KEY:"dwec-a0201-lab-v1",
  propias:[],cadena:[],bloqueFinal:"tipos",siguiente:"A02.02",ejemploLibre:'typeof null'};

const SAL_PRIMER=["Resumen del evento","Nombre: Festival Mediterránea","Categoría: Música","Entradas disponibles: 1800","Recaudación actual: 112000 €"];
const ESQ_PRIMER=`const nombreEvento = "Festival Mediterránea";
const categoria = "Música";
const precioEntrada = 35;
const aforoTotal = 5000;
const entradasVendidas = 3200;

// 1. Calcula las entradas disponibles y la recaudación.

// 2. Muestra el resumen en la consola.
`;
const REF_PRIMER=`const nombreEvento = "Festival Mediterránea";
const categoria = "Música";
const precioEntrada = 35;
const aforoTotal = 5000;
const entradasVendidas = 3200;

const entradasDisponibles = aforoTotal - entradasVendidas;
const recaudacion = precioEntrada * entradasVendidas;

console.log("Resumen del evento");
console.log(\`Nombre: \${nombreEvento}\`);
console.log(\`Categoría: \${categoria}\`);
console.log(\`Entradas disponibles: \${entradasDisponibles}\`);
console.log(\`Recaudación actual: \${recaudacion} €\`);
`;

const SAL_FICHA=["===== FESTWEB =====","Evento: Festival Mediterránea","Precio: 35.5 €","Entradas vendidas: 3203","Inscripción abierta: true","Fecha de cancelación: null","Patrocinador: undefined","Tipos: string number boolean object undefined"];
const ESQ_FICHA=`// Datos del evento:
//  nombre: Festival Mediterránea · precio: 35,50 € · entradas vendidas: 3200
//  inscripción abierta: sí · fecha de cancelación: no existe · patrocinador: aún no se conoce

// 1. Declara los datos.

// 2. Se venden 3 entradas más.

// 3. Muestra la ficha y los tipos.
`;
const REF_FICHA=`const nombreEvento = "Festival Mediterránea";
const precioEntrada = 35.5;
let entradasVendidas = 3200;
const inscripcionAbierta = true;
const fechaCancelacion = null;
let patrocinador;

entradasVendidas += 3;

console.log("===== FESTWEB =====");
console.log(\`Evento: \${nombreEvento}\`);
console.log(\`Precio: \${precioEntrada} €\`);
console.log(\`Entradas vendidas: \${entradasVendidas}\`);
console.log(\`Inscripción abierta: \${inscripcionAbierta}\`);
console.log(\`Fecha de cancelación: \${fechaCancelacion}\`);
console.log(\`Patrocinador: \${patrocinador}\`);
console.log("Tipos:", typeof nombreEvento, typeof precioEntrada, typeof inscripcionAbierta, typeof fechaCancelacion, typeof patrocinador);
`;

const LINEAS_TIPO=[
 'typeof "Festival Mediterránea"   // '+H,
 'typeof 35.5                      // '+H,
 'typeof "35"                      // '+H,
 'typeof false                     // '+H,
 'typeof null                      // '+H,
 'let patrocinador;',
 'typeof patrocinador              // '+H,
 'typeof `Precio: ${35} €`         // '+H
];

const BLOQUES=[
 {id:"lenguaje",titulo:"1. El lenguaje",intro:"Por qué JavaScript es el lenguaje del cliente y cómo se relaciona con ECMAScript y TypeScript. (Apartado 2.)"},
 {id:"programa",titulo:"2. Primer programa",intro:"Tipos de error y tu primer programa de FestWeb. Los programas se ejecutan de verdad: verás su salida en la respuesta. (Apartado 3.)"},
 {id:"variables",titulo:"3. Variables y constantes",intro:"Elegir entre <code>const</code> y <code>let</code> y poner buenos nombres. (Apartado 4.)"},
 {id:"tipos",titulo:"4. Tipos de datos",intro:"Tipos primitivos, <code>typeof</code>, <code>null</code> y <code>undefined</code>, y la ficha completa del evento. (Apartado 5.)"}
];

const RETOS=[
 {id:"leng",b:"lenguaje",tipo:"test",t:"JavaScript y su ecosistema",
  req:["Responde a las cuatro preguntas (apartados 2.3 a 2.6)."],
  preguntas:[
   ["¿Qué es ECMAScript?",["La especificación que define el lenguaje y que siguen los navegadores.","Una biblioteca para manipular la página.","La versión de JavaScript que solo funciona en servidores."],0,
    "Las versiones ES2015, ES2020… son ediciones de esa especificación. Cada navegador implementa sus novedades a su ritmo."],
   ["¿Qué ocurre con el código TypeScript antes de llegar al navegador?",["Se transforma en JavaScript: el navegador solo ejecuta JavaScript.","El navegador lo ejecuta directamente, más rápido.","Se convierte en HTML."],0,
    "Por eso necesitamos conocer bien JavaScript: es lo que se ejecuta realmente. En la UP03 lo veremos con Vite."],
   ["<code>let dato = 5;</code> y después <code>dato = \"cinco\";</code>. ¿Qué ocurre?",["Funciona: con tipado dinámico el tipo pertenece al valor, no a la variable.","Error de sintaxis.","La segunda línea se ignora."],0,
    "Es cómodo, pero permite errores que solo aparecen al ejecutar. TypeScript los detectaría al escribir."],
   ["Una función de JavaScript muy reciente no funciona en un navegador antiguo. ¿Qué conviene hacer?",["Consultar su compatibilidad y, si hace falta, usar herramientas que la transformen.","Nada: JavaScript es igual en todos los navegadores.","Reescribirla en Java."],0,
    "Webs como MDN o Can I use indican qué navegadores admiten cada característica."]
  ]},
 {id:"err",b:"programa",tipo:"clasificar",t:"¿Qué tipo de error es?",
  req:["Clasifica cada fragmento según el error que produce (apartado 3.7)."],
  opciones:["Error de sintaxis","Error de referencia","Error lógico"],
  items:[["<code>const nombre = \"Festival Mediterránea;</code>",0],["<code>const precio = 35; console.log(Precio);</code>",1],
         ["<code>const total = precioEntrada + cantidad;</code> para calcular el precio de varias entradas",2],["<code>console.log(\"Hola\";</code>",0],
         ["<code>console.log(entradasDisponibles);</code> sin haberla declarado",1],["<code>const disponibles = entradasVendidas - aforoTotal;</code>",2]],
  pista:"Sintaxis: el código no se puede leer. Referencia: el nombre no existe. Lógico: se ejecuta, pero el resultado es incorrecto."},
 {id:"primer",b:"programa",tipo:"texto",t:"Tu primer programa de FestWeb",alto:250,esq:ESQ_PRIMER,ref:REF_PRIMER,
  texto:"Completa el programa para que la consola muestre exactamente:"+salidaEsperada(SAL_PRIMER),
  req:["La salida coincide línea a línea con la esperada.","Las entradas disponibles y la recaudación se calculan a partir de los datos.","Los mensajes con valores usan plantillas literales."],
  pista:"Disponibles = aforo − vendidas. Recaudación = precio × vendidas. Una plantilla literal: <code>`Nombre: ${nombreEvento}`</code> (apartados 3.5 y 3.6).",
  chk:chkPrograma({casos:[{nombre:"Ejecución del programa",espera:SAL_PRIMER}],reglas:[R.noEscrito(1800,"Las entradas disponibles"),R.noEscrito(112000,"La recaudación"),R.plantilla],
    ayuda:(c,f,e)=>{const t=e[0].r.salida.map(x=>x.txt).join("\n"); if(/38|3235/.test(t))return "Revisa la operación: la recaudación es una multiplicación."; if(/-1800/.test(t))return "Restas al revés: aforo menos vendidas."; return "";}})},
 {id:"decl",b:"variables",tipo:"clasificar",t:"¿const o let?",
  texto:"En el programa de venta de FestWeb aparecen estos datos.",
  req:["Elige la declaración adecuada para cada uno (apartados 4.3 y 4.4). Recuerda: <code>const</code> por defecto, <code>let</code> solo si se reasigna."],
  opciones:["const","let"],
  items:[["El nombre del evento",0],["El aforo total del recinto",0],["Las entradas vendidas, que aumentan con cada compra",1],["El precio de la entrada, que no cambia",0],
         ["La recaudación, a la que se suma cada venta",1],["El número de intentos que lleva una persona al escribir la cantidad",1],["La fecha de celebración",0]],
  pista:"La pregunta clave es: ¿esta variable va a recibir otro valor más adelante con <code>=</code>, <code>+=</code> o <code>++</code>?"},
 {id:"nom",b:"variables",tipo:"clasificar",t:"Nombres de variables",
  req:["Clasifica cada identificador (apartados 4.6 y 4.7)."],
  opciones:["Válido y descriptivo","Válido, pero poco descriptivo","No válido"],
  items:[["<code>precioEntrada</code>",0],["<code>2entradas</code>",2],["<code>p</code>",1],["<code>entradas-vendidas</code>",2],["<code>aforoTotal</code>",0],
         ["<code>let</code>",2],["<code>dato</code>",1],["<code>requiereMayoriaEdad</code>",0]],
  pista:"No puede empezar por un número, no admite guiones y no puede ser una palabra reservada. Además, el nombre debe decir qué contiene."},
 {id:"tipo",b:"tipos",tipo:"huecos",sinPagina:true,t:"¿Qué devuelve typeof?",lineas:LINEAS_TIPO,
  ref:["string","number","string","boolean","object","undefined","string"],
  req:["Escribe lo que devuelve <code>typeof</code> en cada línea (apartado 5.8). Puedes comprobarlo en la pestaña Consola libre."],
  pista:"Las comillas y las plantillas literales siempre producen cadenas. <code>typeof null</code> es una particularidad histórica.",
  chk:chkHuecos([{desc:"Cadena",acepta:["string"]},{desc:"Número decimal",acepta:["number"]},{desc:"Cifras entre comillas",acepta:["string"]},{desc:"Valor lógico",acepta:["boolean"]},
    {desc:"null",acepta:["object"]},{desc:"Variable sin inicializar",acepta:["undefined"]},{desc:"Plantilla literal",acepta:["string"]}],
    (l,v)=>v[4]==="null"?"<code>typeof null</code> no devuelve «null»: es un error histórico del lenguaje que se conserva por compatibilidad.":v[2]==="number"?"<code>\"35\"</code> está entre comillas: es texto aunque contenga cifras.":"")},
 {id:"ficha",b:"tipos",tipo:"texto",t:"La ficha del evento",alto:300,esq:ESQ_FICHA,ref:REF_FICHA,
  texto:"Declara los datos del evento, registra la venta de 3 entradas y muestra la ficha. La consola debe mostrar exactamente:"+salidaEsperada(SAL_FICHA),
  req:["La salida coincide línea a línea con la esperada.","La fecha de cancelación es <code>null</code> (sabemos que no existe) y el patrocinador es una variable sin inicializar (aún no se conoce).","Las entradas vendidas se declaran con <code>let</code> y se actualizan; el resto con <code>const</code>.","La última línea se obtiene con <code>typeof</code>."],
  pista:"<code>console.log(\"Tipos:\", typeof a, typeof b)</code> separa los valores con espacios. <code>let patrocinador;</code> declara sin inicializar (apartados 4.2, 5.5 y 5.6).",
  chk:chkPrograma({casos:[{nombre:"Ejecución del programa",espera:SAL_FICHA}],
    reglas:[R.usa(/=\s*null\b/,"La fecha de cancelación se asigna a null"),R.usa(/\blet\s+[\w$]+\s*;/,"Hay una variable declarada sin inicializar","no hay ningún «let nombre;»"),
      R.usa(/(\+=\s*3\b|=\s*[\w$]+\s*\+\s*3\b)/,"Las 3 entradas se suman a las vendidas","no se suman 3 a la variable"),R.noEscrito(3203,"El total de vendidas"),
      R.usa(/(typeof[^;]*){5}/,"Usa typeof para los cinco tipos","hacen falta cinco typeof"),R.sinVar],
    ayuda:(c)=>/=\s*undefined\b/.test(c)?"No asignes <code>undefined</code> a mano: para un dato que aún no conocemos basta con declarar la variable sin valor.":/const\s+entradasVendidas/.test(c)?"<code>entradasVendidas</code> cambia: no puede ser una constante.":""})}
];
