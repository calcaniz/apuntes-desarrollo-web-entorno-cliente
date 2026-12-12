/* ================= A02.05 · Revisión y depuración ================= */
const LAB={id:"A02.05",parte:"a0205",unidad:"UP02",titulo:"Laboratorio de depuración",subtitulo:"Revisión y depuración",KEY:"dwec-a0205-lab-v1",
  propias:[],cadena:[],bloqueFinal:"depurar",siguiente:"",ejemploLibre:'Number("35") * 2'};

const LINEAS_LEER=[
 "Uncaught TypeError: precio.toFixed is not a function",
 "    at main.js:14:31",
 "",
 "// Tipo de error:      "+H,
 "// Archivo:            "+H,
 "// Línea:              "+H,
 "// Método que falla:   "+H
];

const ESQ_DEP=`const precioEntrada = "35";
const aforoTotal = 5000;
let entradasVendidas = 4998;
const cantidadEntradas = prompt("¿Cuántas entradas quieres?");

const entradasDisponibles = aforoTotal + entradasVendidas;

const hayAforo = cantidadEntradas < entradasDisponibles;

if (hayaforo = true) {
  const importeFinal = precioEntrada + cantidadEntradas;
  console.log(\`Importe final: \${importeFinal} €\`);
} else {
  console.log("No hay suficientes entradas");
}

console.log(importeFinal);
`;
const REF_DEP=`const precioEntrada = 35;
const aforoTotal = 5000;
let entradasVendidas = 4998;
const cantidadEntradas = Number(prompt("¿Cuántas entradas quieres?"));

const entradasDisponibles = aforoTotal - entradasVendidas;

// Se permite comprar exactamente las entradas que quedan.
const hayAforo = cantidadEntradas <= entradasDisponibles;

if (hayAforo) {
  const importeFinal = precioEntrada * cantidadEntradas;
  console.log(\`Importe final: \${importeFinal} €\`);
} else {
  console.log("No hay suficientes entradas");
}
`;

const BLOQUES=[
 {id:"legibilidad",titulo:"1. Legibilidad",intro:"Comentarios útiles y código que se entiende sin explicaciones. (Apartado 11.)"},
 {id:"errores",titulo:"2. Errores",intro:"Clasificar errores y leer lo que dice la consola. (Apartados 12.1 y 12.2.)"},
 {id:"herramientas",titulo:"3. Herramientas",intro:"Consola, puntos de interrupción, <code>debugger</code>, ESLint y Prettier. (Apartados 12.3 a 12.11.)"},
 {id:"depurar",titulo:"4. Depurar",intro:"El programa de la práctica de depuración (apartado 12.12), ahora con la cantidad pedida por <code>prompt()</code>. El laboratorio lo prueba con tres cantidades."}
];

const RETOS=[
 {id:"coment",b:"legibilidad",tipo:"clasificar",t:"¿Qué comentario conservarías?",
  req:["Clasifica cada comentario (apartados 11.3 y 11.7)."],
  opciones:["Útil: explica el motivo","Evidente: repite el código","Desactualizado: no coincide con el código","Código comentado que sobra"],
  items:[["<code>// Limitamos la compra a 4 entradas para que nadie reserve todo el aforo.</code>",0],["<code>// Sumamos uno.</code> sobre <code>contador++;</code>",1],
         ["<code>// Descuento del 10 %</code> sobre <code>const descuento = subtotal * 0.2;</code>",2],["<code>// console.log(\"prueba\", total);</code>",3],
         ["<code>// Usamos === porque el dato puede llegar como texto y no queremos conversiones ocultas.</code>",0],["<code>// Declaramos la constante precio.</code> sobre <code>const precio = 35;</code>",1]],
  pista:"Un buen comentario responde a «¿por qué?», no a «¿qué?». Si el comentario y el código dicen cosas distintas, uno de los dos está mal."},
 {id:"legible",b:"legibilidad",tipo:"test",t:"Código legible",
  req:["Responde a las tres preguntas (apartados 11.4 a 11.6)."],
  preguntas:[
   ["¿Qué versión es más legible?",["<code>const precioFinal = subtotal - subtotal * descuentoEstudiante;</code>","<code>const pf = s - s * 0.2;</code>","<code>const precioFinal = s - s * 0.2; // 0.2 es el descuento</code>"],0,
    "Nombres que explican lo que contienen y ningún número mágico: el código no necesita comentarios."],
   ["¿Qué hace Prettier (o <i>Dar formato al documento</i> en VS Code)?",["Ordena sangrías, espacios y saltos de línea sin cambiar lo que hace el programa.","Corrige los errores lógicos.","Cambia los nombres de las variables por otros mejores."],0,
    "Formatear no es corregir: un programa bien formateado puede seguir calculando mal."],
   ["Tienes un bloque de código antiguo comentado «por si acaso». ¿Qué haces?",["Borrarlo: el historial de Git ya lo guarda.","Dejarlo: no molesta.","Moverlo al final del archivo."],0,
    "El control de versiones conserva todas las versiones anteriores; el código comentado solo dificulta la lectura."]
  ]},
 {id:"tipo",b:"errores",tipo:"clasificar",t:"¿Qué tipo de error?",
  req:["Clasifica cada situación (apartado 12.1)."],
  opciones:["SyntaxError","ReferenceError","TypeError","Error lógico (sin mensaje)"],
  items:[["<code>if (cantidad > 0 {</code>",0],["<code>console.log(totl);</code> cuando la variable se llama <code>total</code>",1],["<code>const precio = 35; precio = 40;</code>",2],
         ["<code>null.toFixed(2)</code>",2],["El programa muestra que quedan −2 entradas",3],["<code>const disponibles = aforo + vendidas;</code>",3],["<code>console.log(\"Hola\";</code>",0]],
  pista:"Reasignar una constante y usar un método sobre <code>null</code> son errores de tipo. Los errores lógicos no muestran ningún mensaje."},
 {id:"leer",b:"errores",tipo:"huecos",sinPagina:true,t:"Leer un mensaje de error",lineas:LINEAS_LEER,anchos:[1,0,0,1],
  ref:["TypeError","main.js","14","toFixed"],
  req:["Extrae del mensaje la información que necesitas para localizar el error (apartado 12.2)."],
  pista:"El mensaje empieza por el tipo de error; <code>main.js:14:31</code> significa archivo <code>main.js</code>, línea 14, columna 31.",
  chk:chkHuecos([{desc:"Tipo",acepta:["typeerror"]},{desc:"Archivo",acepta:["main.js","src/main.js"]},{desc:"Línea",acepta:["14"]},{desc:"Método",acepta:["tofixed","tofixed()","precio.tofixed"]}],
    (l,v)=>v[2]==="31"?"31 es la columna; la línea es el primer número.":"")},
 {id:"herr",b:"herramientas",tipo:"test",t:"Herramientas de depuración",
  req:["Responde a las cuatro preguntas (apartados 12.3 a 12.11)."],
  preguntas:[
   ["Un bucle calcula mal la recaudación en la tercera vuelta. ¿Qué es más eficaz?",["Poner un punto de interrupción dentro del bucle e inspeccionar las variables en cada vuelta.","Reescribir el bucle desde cero.","Añadir un comentario."],0,
    "El punto de interrupción detiene la ejecución y permite ver todas las variables en ese momento."],
   ["¿Para qué sirve escribir <code>debugger;</code> en el código?",["Detiene la ejecución en esa línea si las DevTools están abiertas.","Corrige los errores automáticamente.","Muestra todas las variables en la consola."],0,
    "Funciona como un punto de interrupción escrito en el código. Hay que quitarlo al terminar."],
   ["En pausa, ¿qué hace <b>Step over</b> (pasar por encima)?",["Ejecuta la línea actual y se detiene en la siguiente.","Continúa hasta el final del programa.","Vuelve a la línea anterior."],0,
    "Con la ejecución paso a paso se sigue el recorrido exacto del programa."],
   ["ESLint avisa de que <code>importeFinal</code> no está definida en una línea. ¿Qué es ESLint?",["Una herramienta que analiza el código y señala problemas sin ejecutarlo.","Un navegador para pruebas.","Un formateador que solo cambia los espacios."],0,
    "ESLint detecta problemas; Prettier da formato. Ninguno sustituye a probar el programa."]
  ]},
 {id:"dep",b:"depurar",tipo:"texto",t:"Depura el programa",alto:420,esq:ESQ_DEP,ref:REF_DEP,
  texto:"El programa debería comprobar si quedan entradas suficientes (quedan 2) y, si es así, mostrar el importe; si no, <i>No hay suficientes entradas</i>. Tiene <b>varios errores</b>. Pulsa <b>Probar</b> para ver el primero, corrígelo y vuelve a probar. Si se piden 2 entradas, la consola debe mostrar:"+salidaEsperada(["Importe final: 70 €"]),
  req:["Funciona si se piden 1, 2 o 3 entradas (con 3 no hay suficientes; con 2, sí).","La salida es una única línea en cada caso.","No escribas los resultados a mano: se calculan a partir de los datos."],
  pista:"Busca: un nombre mal escrito, una asignación en lugar de una comparación, una suma que debería ser resta, otra que debería ser multiplicación, un dato que llega como texto, una constante usada fuera de su bloque y un límite (<code><</code> o <code><=</code>) (apartados 7, 8 y 12).",
  chk:chkPrograma({casos:[{nombre:"Se piden 2 entradas",entradas:["2"],espera:["Importe final: 70 €"]},{nombre:"Se piden 3 entradas",entradas:["3"],espera:["No hay suficientes entradas"]},{nombre:"Se pide 1 entrada",entradas:["1"],espera:["Importe final: 35 €"]}],
    reglas:[R.usa(/^(?![\s\S]*\bif\s*\([^)]*[^=!<>]=[^=])/,"La condición del if no contiene una asignación","hay un = dentro del if"),R.noEscrito(70,"El importe"),R.usa(/^(?![\s\S]*console\.log\(\s*importeFinal\s*\)\s*;?\s*$)/m,"No se usa importeFinal fuera de su bloque","sigue el console.log(importeFinal) del final"),R.sinVar],
    ayuda:(c,f,e)=>{const t=e.map(x=>x.r.salida.map(y=>y.txt).join("|")).join("·"); const er=e.find(x=>!x.r.ok);
      if(er)return "Empieza por el error que indica la consola y corrige solo ese.";
      if(/352|351|353/.test(t))return "El importe se está concatenando: hay un dato que es texto y una operación que no es la correcta.";
      if(!f[0].ok&&f[1].ok&&/No hay suficientes/.test(e[0].r.salida.map(x=>x.txt).join("")))return "Con 2 entradas y 2 disponibles se debe poder comprar: revisa el límite.";
      return "";}})}
];
