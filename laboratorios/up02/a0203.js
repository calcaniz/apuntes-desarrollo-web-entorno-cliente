/* ================= A02.03 · Decisiones en la inscripción ================= */
const LAB={id:"A02.03",parte:"a0203",unidad:"UP02",titulo:"Laboratorio de decisiones",subtitulo:"Decisiones en la inscripción",KEY:"dwec-a0203-lab-v1",
  propias:[],cadena:[],bloqueFinal:"inscripcion",siguiente:"A02.04",ejemploLibre:'Boolean("false")'};

const ESQ_DISP=`const disponibles = Number(prompt("¿Cuántas entradas quedan?"));

// Muestra «Estado: …» según la tabla.
`;
const REF_DISP=`const disponibles = Number(prompt("¿Cuántas entradas quedan?"));

let estado;
if (disponibles === 0) {
  estado = "Evento completo";
} else if (disponibles <= 5) {
  estado = "Últimas entradas";
} else if (disponibles <= 20) {
  estado = "Disponibilidad limitada";
} else {
  estado = "Entradas disponibles";
}

console.log(\`Estado: \${estado}\`);
`;
const casoDisp=(n,e)=>({nombre:"Quedan "+n+" entradas",entradas:[String(n)],espera:["Estado: "+e]});

const ESQ_SUPL=`const precioBase = 35;
const tipoEntrada = prompt("Tipo de entrada (general, preferente o vip)");

// 1. Obtén el suplemento con switch (incluye default).

// 2. Muestra el suplemento y el precio final, o el mensaje de error.
`;
const REF_SUPL=`const precioBase = 35;
const tipoEntrada = prompt("Tipo de entrada (general, preferente o vip)");

let suplemento = null;
switch (tipoEntrada) {
  case "general":
    suplemento = 0;
    break;
  case "preferente":
    suplemento = 15;
    break;
  case "vip":
    suplemento = 40;
    break;
  default:
    console.log("Tipo de entrada no válido");
}

if (suplemento !== null) {
  console.log(\`Suplemento: \${suplemento} €\`);
  console.log(\`Precio final: \${precioBase + suplemento} €\`);
}
`;
const casoSupl=(t,s)=>({nombre:"Entrada «"+t+"»",entradas:[t],espera:s===null?["Tipo de entrada no válido"]:["Suplemento: "+s+" €","Precio final: "+(35+s)+" €"]});

const ESQ_INSC=`const edadMinima = 18;
const edad = Number(prompt("¿Qué edad tienes?"));
const disponibles = Number(prompt("¿Cuántas entradas quedan?"));

// 1. Muestra un único mensaje que explique la situación.

// 2. Guarda el estado con un operador ternario y muéstralo.
`;
const REF_INSC=`const edadMinima = 18;
const edad = Number(prompt("¿Qué edad tienes?"));
const disponibles = Number(prompt("¿Cuántas entradas quedan?"));

if (disponibles === 0) {
  console.log("El evento está completo.");
} else if (edad < edadMinima) {
  console.log("No cumples la edad mínima requerida.");
} else {
  console.log("La inscripción puede realizarse.");
}

const aceptada = disponibles > 0 && edad >= edadMinima;
const estado = aceptada ? "Aceptada" : "Rechazada";
console.log(\`Estado: \${estado}\`);
`;
const casoInsc=(e,d,m,est)=>({nombre:"Edad "+e+", quedan "+d,entradas:[String(e),String(d)],espera:[m,"Estado: "+est]});
const M_OK="La inscripción puede realizarse.", M_COMP="El evento está completo.", M_EDAD="No cumples la edad mínima requerida.";

const BLOQUES=[
 {id:"condiciones",titulo:"1. Condiciones",intro:"Valores <i>truthy</i> y <i>falsy</i>, condiciones compuestas y errores frecuentes. (Apartados 9.1, 9.5, 9.6 y 9.11.)"},
 {id:"encadenado",titulo:"2. Intervalos",intro:"Una decisión con varias ramas: el orden de las condiciones importa. El laboratorio prueba tu programa con varios valores, incluidos los límites. (Apartado 9.4.)"},
 {id:"switch",titulo:"3. switch",intro:"Elegir entre varios valores concretos. (Apartado 9.9.)"},
 {id:"inscripcion",titulo:"4. La inscripción",intro:"El programa de decisión de la A02.03, probado con cinco personas distintas. (Apartados 9.4, 9.5 y 9.8.)"}
];

const RETOS=[
 {id:"truthy",b:"condiciones",tipo:"clasificar",t:"¿Truthy o falsy?",
  req:["Indica si cada valor se comporta como verdadero o como falso en una condición (apartado 9.6)."],
  opciones:["truthy (se ejecuta el if)","falsy (no se ejecuta)"],
  items:[["<code>0</code>",1],["<code>\"0\"</code>",0],["<code>\"\"</code>",1],["<code>\"false\"</code>",0],["<code>null</code>",1],["<code>35</code>",0],["<code>NaN</code>",1],["<code>undefined</code>",1]],
  pista:"Solo hay seis valores falsy: <code>false</code>, <code>0</code>, <code>\"\"</code>, <code>null</code>, <code>undefined</code> y <code>NaN</code>. Cualquier cadena con contenido es truthy."},
 {id:"cond",b:"condiciones",tipo:"test",t:"Condiciones de FestWeb",
  req:["Responde a las cuatro preguntas (apartados 9.5 y 9.11)."],
  preguntas:[
   ["Se acepta a quien es mayor de edad <b>o</b> tiene autorización, siempre que queden entradas.",["<code>disponibles > 0 && (edad >= 18 || autorizacion)</code>","<code>disponibles > 0 && edad >= 18 || autorizacion</code>","<code>disponibles > 0 || edad >= 18 && autorizacion</code>"],0,
    "Sin paréntesis, <code>&&</code> se evalúa antes que <code>||</code>: la segunda opción aceptaría a alguien con autorización aunque no quedaran entradas."],
   ["¿Qué ocurre con <code>if (edad = 18)</code>?",["Asigna 18 a <code>edad</code> y el bloque se ejecuta siempre.","Compara la edad con 18.","Da un error de sintaxis."],0,
    "Para comparar se usa <code>===</code>."],
   ["¿Qué tiene de malo <code>if (edad < 18 && edad > 65)</code>?",["Ninguna edad cumple las dos condiciones: el bloque no se ejecuta nunca.","Nada.","Debería usar <code>==</code>."],0,
    "Para «menor de 18 o mayor de 65» hace falta <code>||</code>."],
   ["La persona no marca la casilla de condiciones: <code>aceptaCondiciones</code> vale <code>false</code>. ¿Qué condición la rechaza?",["<code>if (!aceptaCondiciones)</code>","<code>if (aceptaCondiciones)</code>","<code>if (aceptaCondiciones === \"false\")</code>"],0,
    "<code>!</code> invierte el valor lógico. Comparar con la cadena <code>\"false\"</code> no tiene sentido: el valor es un booleano."]
  ]},
 {id:"disp",b:"encadenado",tipo:"texto",t:"Estado de disponibilidad",alto:300,esq:ESQ_DISP,ref:REF_DISP,
  texto:"Muestra el estado según las entradas que quedan: 0 → <b>Evento completo</b>; de 1 a 5 → <b>Últimas entradas</b>; de 6 a 20 → <b>Disponibilidad limitada</b>; más de 20 → <b>Entradas disponibles</b>. Con 15 entradas, la consola debe mostrar:"+salidaEsperada(["Estado: Disponibilidad limitada"]),
  req:["Funciona en los seis casos de prueba, incluidos los límites 0, 5, 6, 20 y 21.","Usa una estructura <code>if...else if...else</code>."],
  pista:"Comprueba primero el caso más restrictivo (0), después <code><= 5</code>, después <code><= 20</code>. Si una rama ya se ha cumplido, las demás no se evalúan (apartado 9.4).",
  chk:chkPrograma({casos:[casoDisp(15,"Disponibilidad limitada"),casoDisp(0,"Evento completo"),casoDisp(5,"Últimas entradas"),casoDisp(6,"Disponibilidad limitada"),casoDisp(20,"Disponibilidad limitada"),casoDisp(21,"Entradas disponibles")],
    reglas:[R.usa(/else\s+if/,"Usa else if"),R.sinVar],
    ayuda:(c,f)=>f[0].ok&&!f[1].ok?"Con 0 entradas, comprueba que la primera condición sea <code>disponibles === 0</code>.":!f[2].ok||!f[3].ok?"Revisa los límites: 5 son «últimas entradas» y 6 ya es «disponibilidad limitada». ¿<code><</code> o <code><=</code>?":""})},
 {id:"supl",b:"switch",tipo:"texto",t:"El suplemento de cada entrada",alto:380,esq:ESQ_SUPL,ref:REF_SUPL,
  texto:"El precio base es 35 €. Suplementos: <b>general</b> 0 €, <b>preferente</b> 15 € y <b>vip</b> 40 €. Cualquier otro tipo muestra <b>Tipo de entrada no válido</b> y no calcula el precio. Para <code>preferente</code>, la consola debe mostrar:"+salidaEsperada(["Suplemento: 15 €","Precio final: 50 €"]),
  req:["Funciona con los cuatro tipos de prueba, incluido uno no válido.","Usa <code>switch</code> con <code>break</code> en cada caso y un <code>default</code>."],
  pista:"Si olvidas un <code>break</code>, la ejecución continúa en el caso siguiente. Para no mostrar el precio cuando el tipo no es válido, guarda un valor especial (por ejemplo <code>null</code>) y compruébalo después (apartado 9.9).",
  chk:chkPrograma({casos:[casoSupl("preferente",15),casoSupl("general",0),casoSupl("vip",40),casoSupl("premium",null)],
    reglas:[R.usa(/\bswitch\s*\(/,"Usa switch"),R.usa(/\bdefault\s*:/,"Tiene un caso default"),R.usa(/(\bbreak\b[\s\S]*){2}/,"Usa break para separar los casos"),R.sinVar],
    ayuda:(c,f,e)=>{const t=e[1].r.salida.map(x=>x.txt).join("|"); return /Suplemento: (15|40)/.test(t)?"La entrada general acaba con otro suplemento: falta un <code>break</code>.":"";}})},
 {id:"insc",b:"inscripcion",tipo:"texto",t:"¿Puede inscribirse?",alto:360,esq:ESQ_INSC,ref:REF_INSC,
  texto:"La inscripción se acepta si quedan entradas y la persona tiene la edad mínima. El programa muestra <b>un único mensaje</b>: <i>"+M_COMP+"</i>, <i>"+M_EDAD+"</i> o <i>"+M_OK+"</i>. Si fallan las dos condiciones, se informa de que el evento está completo. Después muestra el estado. Con 20 años y 15 entradas:"+salidaEsperada([M_OK,"Estado: Aceptada"]),
  req:["Funciona en los cinco casos de prueba.","Las comprobaciones se hacen con <code>if...else if...else</code>, en el orden adecuado.","El estado se obtiene con un operador ternario."],
  pista:"Primero, si no quedan entradas; después, la edad; si no, se acepta. Para el estado: <code>const estado = aceptada ? \"Aceptada\" : \"Rechazada\";</code> (apartados 9.4 y 9.8).",
  chk:chkPrograma({casos:[casoInsc(20,15,M_OK,"Aceptada"),casoInsc(16,15,M_EDAD,"Rechazada"),casoInsc(25,0,M_COMP,"Rechazada"),casoInsc(16,0,M_COMP,"Rechazada"),casoInsc(18,1,M_OK,"Aceptada")],
    reglas:[R.usa(/else\s+if/,"Usa else if"),R.usa(/\?[^:;]+:/,"Obtiene el estado con un operador ternario"),R.sinVar],
    ayuda:(c,f)=>!f[3].ok&&f[1].ok&&f[2].ok?"Cuando fallan las dos condiciones se muestra un solo mensaje, el del evento completo: compruébalo primero.":!f[4].ok?"18 años cumple la edad mínima: ¿<code>></code> o <code>>=</code>?":""})}
];
