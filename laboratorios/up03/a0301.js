/* ================= A03.01 · Modelado inicial ================= */
const LAB={id:"A03.01",parte:"a0301",unidad:"UP03",titulo:"Laboratorio de tipos",subtitulo:"Modelado inicial",KEY:"dwec-a0301-lab-v1",
  propias:[],cadena:[],bloqueFinal:"modelo",siguiente:"A03.02",ejemploLibre:'typeof "35"'};

const ESQ_CORR=`const nombreEvento: string = "Festival Mediterránea";
const precioEntrada: number = "35";
let entradasVendidas: number = 3200;
const aforoTotal = 5000;
let estado: "programado" | "agotado" | "cancelado" = "programado";

entradasVendidas = entradasVendidas + "3";
const disponibles: string = aforoTotal - entradasVendidas;
if (disponibles === 0) {
  estado = "completo";
}

console.log(\`\${nombreEvento}: quedan \${disponibles} entradas a \${precioEntrada} €\`);
console.log(\`Estado: \${estado}\`);
`;
const REF_CORR=`const nombreEvento: string = "Festival Mediterránea";
const precioEntrada: number = 35;
let entradasVendidas: number = 3200;
const aforoTotal = 5000;
let estado: "programado" | "agotado" | "cancelado" = "programado";

entradasVendidas = entradasVendidas + 3;
const disponibles: number = aforoTotal - entradasVendidas;
if (disponibles === 0) {
  estado = "agotado";
}

console.log(\`\${nombreEvento}: quedan \${disponibles} entradas a \${precioEntrada} €\`);
console.log(\`Estado: \${estado}\`);
`;

const ESQ_INTERFAZ=`// 1. Tipo unión con las categorías: Música, Teatro, Deporte, Tecnología y Gastronomía.

// 2. Interfaz IEvento.
`;
const REF_INTERFAZ=`type CategoriaEvento = "Música" | "Teatro" | "Deporte" | "Tecnología" | "Gastronomía";

interface IEvento {
  readonly id: number;
  nombre: string;
  categoria: CategoriaEvento;
  localidad: string;
  fecha: string;
  precioEntrada: number;
  aforoTotal: number;
  entradasVendidas: number;
  destacado: boolean;
  recinto?: string;
}
`;
const EV_OK='{ id: 1, nombre: "Festival Mediterránea", categoria: "Música", localidad: "Tavernes de la Valldigna", fecha: "2027-07-18", precioEntrada: 35, aforoTotal: 5000, entradasVendidas: 3200, destacado: true';
const TIPOS_INTERFAZ=[
 {codigo:'const e: IEvento = '+EV_OK+', recinto: "Parc Central" };',desc:"Acepta un evento completo con recinto"},
 {codigo:'const e: IEvento = '+EV_OK+' };',desc:"Acepta un evento sin recinto (es opcional)"},
 {codigo:'const e: IEvento = '+EV_OK.replace('"Música"','"Cine"')+' };',desc:"Rechaza una categoría que no existe («Cine»)",error:true},
 {codigo:'const e: IEvento = '+EV_OK.replace('precioEntrada: 35','precioEntrada: "35"')+' };',desc:"Rechaza un precio escrito como texto",error:true},
 {codigo:'const e: IEvento = '+EV_OK.replace('localidad: "Tavernes de la Valldigna", ','')+' };',desc:"Rechaza un evento sin localidad",error:true},
 {codigo:'const e: IEvento = '+EV_OK+' };\ne.id = 2;',desc:"Rechaza cambiar el identificador",error:true},
 {codigo:'const e: IEvento = '+EV_OK+' };\ne.entradasVendidas = 3203;',desc:"Permite actualizar las entradas vendidas"},
 {codigo:'const e: IEvento = '+EV_OK+' };\nconst r: string = e.recinto;',desc:"Obliga a comprobar el recinto antes de usarlo como texto",error:true}
];

const INTERFAZ_DADA=REF_INTERFAZ+"\n";
const ESQ_MODELO=INTERFAZ_DADA+`// 1. Crea los dos eventos con el tipo IEvento.

// 2. Muestra una línea por evento con el formato indicado.
`;
const REF_MODELO=INTERFAZ_DADA+`const eventoPrincipal: IEvento = {
  id: 1,
  nombre: "Festival Mediterránea",
  categoria: "Música",
  localidad: "Tavernes de la Valldigna",
  fecha: "2027-07-18",
  precioEntrada: 35,
  aforoTotal: 5000,
  entradasVendidas: 3200,
  destacado: true,
  recinto: "Parc Central"
};

const eventoSecundario: IEvento = {
  id: 2,
  nombre: "Conferencia TypeScript",
  categoria: "Tecnología",
  localidad: "València",
  fecha: "2027-10-05",
  precioEntrada: 0,
  aforoTotal: 300,
  entradasVendidas: 50,
  destacado: false
};

const recintoPrincipal = eventoPrincipal.recinto !== undefined ? eventoPrincipal.recinto : "Recinto por confirmar";
const recintoSecundario = eventoSecundario.recinto !== undefined ? eventoSecundario.recinto : "Recinto por confirmar";

console.log(\`\${eventoPrincipal.nombre} (\${eventoPrincipal.categoria}) · \${recintoPrincipal} · Quedan \${eventoPrincipal.aforoTotal - eventoPrincipal.entradasVendidas} entradas\`);
console.log(\`\${eventoSecundario.nombre} (\${eventoSecundario.categoria}) · \${recintoSecundario} · Quedan \${eventoSecundario.aforoTotal - eventoSecundario.entradasVendidas} entradas\`);
`;
const SAL_MODELO=["Festival Mediterránea (Música) · Parc Central · Quedan 1800 entradas","Conferencia TypeScript (Tecnología) · Recinto por confirmar · Quedan 250 entradas"];

const PASOS=["Instalar TypeScript: npm install -D typescript","Crear tsconfig.json","Cambiar main.js y configuracion.js a .ts","Actualizar el &lt;script&gt; de index.html a /src/main.ts","Cambiar el script build a «tsc && vite build»","Comprobar los tipos con npx tsc"];

const BLOQUES=[
 {id:"tipos",titulo:"1. Tipos",intro:"Qué acepta TypeScript y qué rechaza. Los retos de código se comprueban con el compilador real de TypeScript: verás los mismos errores que en el editor. (Apartado 2.)"},
 {id:"interfaces",titulo:"2. Interfaces",intro:"Describir la estructura de un evento. El laboratorio prueba tu interfaz con objetos correctos e incorrectos. (Apartado 3.)"},
 {id:"migracion",titulo:"3. TypeScript en Vite",intro:"Los pasos para pasar FestWeb a TypeScript, que harás después en el proyecto. (Apartado 2.8.)"},
 {id:"modelo",titulo:"4. El modelo",intro:"Los dos primeros eventos de FestWeb con el tipo <code>IEvento</code>."}
];

const RETOS=[
 {id:"acepta",b:"tipos",tipo:"clasificar",t:"¿Lo acepta TypeScript?",
  req:["Indica si TypeScript acepta cada fragmento o muestra un error de compilación (apartados 2.2 a 2.7)."],
  opciones:["Lo acepta","Error de compilación"],
  items:[["<code>let precio: number = 35; precio = \"35\";</code>",1],["<code>const nombre = \"FestWeb\"; nombre.toFixed(2);</code>",1],["<code>let id: number | string = 25; id = \"EV-25\";</code>",0],
         ["<code>let estado: \"programado\" | \"cancelado\" = \"aplazado\";</code>",1],["<code>let dato: any = \"x\"; dato.metodoInexistente();</code>",0],["<code>let dato: unknown = \"x\"; dato.toUpperCase();</code>",1],
         ["<code>const aforo = 5000; const libre: boolean = aforo > 0;</code>",0],["<code>const total = 35 * \"2\";</code>",1]],
  pista:"La inferencia deduce el tipo del valor inicial. <code>any</code> desactiva las comprobaciones (aunque el código falle al ejecutarse); <code>unknown</code> obliga a comprobar el tipo antes de usarlo."},
 {id:"corr",b:"tipos",tipo:"texto",t:"Corrige los errores de tipos",alto:330,esq:ESQ_CORR,ref:REF_CORR,
  texto:"TypeScript marca varios errores en este programa. Corrígelos sin cambiar lo que hace: se venden 3 entradas más y, si no quedan, el estado pasa a <b>agotado</b>. La consola debe mostrar:"+salidaEsperada(["Festival Mediterránea: quedan 1797 entradas a 35 €","Estado: programado"]),
  req:["TypeScript no marca ningún error.","La salida coincide con la esperada.","No uses <code>any</code>, <code>as</code> ni comentarios <code>@ts-ignore</code>: hay que corregir los tipos, no esconderlos."],
  pista:"Pulsa <b>Probar</b>: el laboratorio te muestra la línea y el mensaje de cada error. Un número no va entre comillas y el estado solo admite los tres valores de su tipo unión.",
  chk:chkTS({casos:[{nombre:"Ejecución del programa",espera:["Festival Mediterránea: quedan 1797 entradas a 35 €","Estado: programado"]}],
    reglas:[{desc:"No usa any, as ni @ts-ignore",test:(c,o)=>!/\bany\b|\sas\s|@ts-(ignore|nocheck|expect-error)/.test(o),obt:"has escondido un error en lugar de corregirlo"}]})},
 {id:"interfaz",b:"interfaces",tipo:"texto",t:"La interfaz IEvento",alto:330,esq:ESQ_INTERFAZ,ref:REF_INTERFAZ,
  texto:"Escribe el tipo <code>CategoriaEvento</code> y la interfaz <code>IEvento</code> con estas propiedades: <code>id</code> (número, de solo lectura), <code>nombre</code>, <code>categoria</code>, <code>localidad</code>, <code>fecha</code> (texto <code>\"AAAA-MM-DD\"</code>), <code>precioEntrada</code>, <code>aforoTotal</code>, <code>entradasVendidas</code>, <code>destacado</code> (sí o no) y <code>recinto</code> (texto, opcional).",
  req:["TypeScript no marca errores en tu código.","El laboratorio crea ocho objetos con tu interfaz: debe aceptar los correctos y rechazar los incorrectos."],
  pista:"<code>readonly id: number;</code> para el identificador y <code>recinto?: string;</code> para la propiedad opcional. La categoría usa tu tipo unión (apartados 3.3 a 3.6).",
  chk:chkTS({tipos:TIPOS_INTERFAZ,ayuda:(c,f)=>!/\breadonly\b/.test(c)?"Falta proteger el identificador con <code>readonly</code>.":!/\?\s*:/.test(c)?"El recinto debe ser opcional: <code>recinto?: string</code>.":/categoria\s*:\s*string/.test(c)?"Si la categoría es <code>string</code>, se acepta cualquier texto: usa el tipo unión.":""})},
 {id:"tvi",b:"interfaces",tipo:"test",t:"Objetos, tipos e interfaces",
  req:["Responde a las cuatro preguntas (apartados 3.2 a 3.6)."],
  preguntas:[
   ["¿Qué diferencia hay entre una interfaz y un objeto?",["La interfaz describe la forma que deben tener los objetos; el objeto contiene los datos.","Ninguna: son dos formas de escribir lo mismo.","La interfaz crea objetos automáticamente."],0,
    "La interfaz es un contrato. Además, desaparece al transpilar: no existe en el JavaScript que ejecuta el navegador."],
   ["¿Qué usarías para limitar el estado a «programado», «agotado» o «cancelado»?",["<code>type EstadoEvento = \"programado\" | \"agotado\" | \"cancelado\";</code>","<code>interface EstadoEvento { programado; agotado; cancelado }</code>","<code>let estado: string;</code>"],0,
    "Usamos <code>type</code> para uniones y alias, e <code>interface</code> para la forma de los objetos y las clases."],
   ["Un evento no tiene <code>recinto</code>. ¿Qué vale <code>evento.recinto</code>?",["<code>undefined</code>","<code>null</code>","Da un error al ejecutar"],0,
    "Por eso TypeScript considera que su tipo es <code>string | undefined</code> y obliga a comprobarlo."],
   ["¿Qué impide <code>readonly</code>?",["Volver a asignar la propiedad después de crear el objeto.","Leer la propiedad.","Que la propiedad aparezca en la consola."],0,
    "Es una comprobación de TypeScript al escribir el código, no del navegador al ejecutarlo."]
  ]},
 {id:"pasos",b:"migracion",tipo:"clasificar",t:"Pasar FestWeb a TypeScript",mostrarElegido:false,
  texto:"Ordena los pasos de la migración. Están desordenados.",
  req:["Indica qué posición ocupa cada paso (apartado 2.8)."],
  opciones:["1.º","2.º","3.º","4.º","5.º","6.º"],
  items:[[PASOS[2],2],[PASOS[0],0],[PASOS[5],5],[PASOS[3],3],[PASOS[1],1],[PASOS[4],4]],
  pista:"Primero las herramientas (el paquete y su configuración), después los archivos y, por último, la comprobación."},
 {id:"vite",b:"migracion",tipo:"test",t:"TypeScript, el editor y Vite",
  req:["Responde a las cuatro preguntas (apartado 2.8)."],
  preguntas:[
   ["Con <code>npm run dev</code>, escribes <code>const precio: number = \"35\";</code> y la página se sigue cargando. ¿Por qué?",["Vite transpila el código quitando los tipos, pero no los comprueba.","Vite corrige el error automáticamente.","El servidor de desarrollo no usa TypeScript."],0,
    "La comprobación la hacen el editor y <code>tsc</code>. Por eso el script de construcción es <code>tsc && vite build</code>: si hay errores de tipos, no se publica."],
   ["¿Qué significa <code>\"noEmit\": true</code> en <code>tsconfig.json</code>?",["Que <code>tsc</code> solo comprueba los tipos y no genera archivos JavaScript: de eso se encarga Vite.","Que no se muestran los errores.","Que el proyecto no se puede publicar."],0,
    "Así cada herramienta hace una cosa: <code>tsc</code> comprueba y Vite transpila y empaqueta."],
   ["¿Qué hace <code>\"strict\": true</code>?",["Activa las comprobaciones estrictas, por ejemplo obligar a tratar los valores que pueden ser <code>undefined</code>.","Impide usar clases.","Obliga a escribir punto y coma."],0,
    "Es la configuración recomendada: detecta más errores antes de ejecutar."],
   ["En <code>main.ts</code>, ¿cómo importas la configuración?",["<code>import { nombreAplicacion } from \"./configuracion\";</code>","<code>import { nombreAplicacion } from \"./configuracion.ts.js\";</code>","<code>&lt;script src=\"configuracion.ts\"&gt;</code>"],0,
    "Con Vite y <code>\"moduleResolution\": \"bundler\"</code> se importa sin extensión, como haremos en el resto del curso."]
  ]},
 {id:"modelo",b:"modelo",tipo:"texto",t:"Los primeros eventos tipados",alto:420,esq:ESQ_MODELO,ref:REF_MODELO,
  texto:"Con la interfaz ya escrita, crea <code>eventoPrincipal</code> (Festival Mediterránea, Música, Tavernes de la Valldigna, 2027-07-18, 35 €, aforo 5000, 3200 vendidas, destacado, recinto Parc Central) y <code>eventoSecundario</code> (Conferencia TypeScript, Tecnología, València, 2027-10-05, gratuita, aforo 300, 50 vendidas, no destacado, sin recinto). Si no hay recinto, se muestra «Recinto por confirmar». La consola debe mostrar:"+salidaEsperada(SAL_MODELO),
  req:["TypeScript no marca errores.","Los dos eventos se declaran con el tipo <code>IEvento</code>.","El recinto se comprueba antes de usarlo; las entradas que quedan se calculan."],
  pista:"<code>const eventoPrincipal: IEvento = { … };</code> Para el recinto: <code>evento.recinto !== undefined ? evento.recinto : \"Recinto por confirmar\"</code> (apartado 3.4).",
  chk:chkTS({casos:[{nombre:"Ejecución del programa",espera:SAL_MODELO}],
    reglas:[{desc:"Los dos eventos tienen el tipo IEvento",test:c=>(c.match(/:\s*IEvento\s*=/g)||[]).length>=2,obt:"falta la anotación «: IEvento»"},R.noEscrito(1800,"Las entradas que quedan"),
      {desc:"No escribe «Recinto por confirmar» dentro de los datos",test:c=>!/(?<![.\w])recinto\s*:\s*["']Recinto por confirmar/.test(c),obt:"el segundo evento no tiene recinto: la propiedad no se escribe"}]})}
];
