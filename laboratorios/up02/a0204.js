/* ================= A02.04 · Simulación de venta ================= */
const LAB={id:"A02.04",parte:"a0204",unidad:"UP02",titulo:"Laboratorio de bucles",subtitulo:"Simulación de venta",KEY:"dwec-a0204-lab-v1",
  propias:[],cadena:[],bloqueFinal:"compra",siguiente:"A02.05",ejemploLibre:'10 % 3'};

const LINEAS_VUELTAS=[
 "// ¿Cuántas veces se ejecuta el cuerpo del bucle?",
 "for (let i = 1; i < 4; i++) { … }                 // "+H+" veces",
 "for (let i = 1; i <= 4; i++) { … }                // "+H+" veces",
 "for (let i = 0; i < 10; i += 2) { … }             // "+H+" veces",
 "let n = 10; while (n < 5) { n++; }                // "+H+" veces",
 "let m = 10; do { m++; } while (m < 5);            // "+H+" veces",
 "",
 "// ¿Cuánto vale total al terminar?",
 "let total = 0;",
 "for (let i = 1; i <= 3; i++) { total += i * 10; } // total = "+H
];

const SAL_CONT=["Procesando solicitud 1","Procesando solicitud 2","Solicitud 3 omitida","Procesando solicitud 4","Procesando solicitud 5"];
const ESQ_CONT=`const solicitudIncorrecta = 3;

// Recorre las solicitudes de la 1 a la 5. La incorrecta se omite con continue.
`;
const REF_CONT=`const solicitudIncorrecta = 3;

for (let solicitud = 1; solicitud <= 5; solicitud++) {
  if (solicitud === solicitudIncorrecta) {
    console.log(\`Solicitud \${solicitud} omitida\`);
    continue;
  }
  console.log(\`Procesando solicitud \${solicitud}\`);
}
`;

const ESQ_VENTA=`const aforoTotal = 10;
const precioEntrada = 35;
let entradasVendidas = Number(prompt("Entradas vendidas al empezar"));
let recaudacion = 0;

// 1. Vende entradas de una en una mientras quede aforo.

// 2. Al terminar, muestra «Evento completo» y la recaudación de esta simulación.
`;
const REF_VENTA=`const aforoTotal = 10;
const precioEntrada = 35;
let entradasVendidas = Number(prompt("Entradas vendidas al empezar"));
let recaudacion = 0;

while (entradasVendidas < aforoTotal) {
  entradasVendidas++;
  recaudacion += precioEntrada;
  console.log(\`Entrada vendida. Total: \${entradasVendidas}. Disponibles: \${aforoTotal - entradasVendidas}\`);
}

console.log("Evento completo");
console.log(\`Recaudación: \${recaudacion} €\`);
`;
function salVenta(ini){const l=[]; for(let v=ini+1;v<=10;v++)l.push("Entrada vendida. Total: "+v+". Disponibles: "+(10-v)); l.push("Evento completo","Recaudación: "+(10-ini)*35+" €"); return l;}
const casoVenta=ini=>({nombre:"Empiezan vendidas "+ini,entradas:[String(ini)],espera:salVenta(ini)});

const ESQ_COMPRA=`const precioEntrada = 35;
const maximoPorCompra = 4;
let cantidad;

// 1. Pide la cantidad con prompt() al menos una vez
//    y repítelo mientras no sea válida.
//    Cada vez que no sea válida, muestra el aviso.

// 2. Muestra la compra.
`;
const REF_COMPRA=`const precioEntrada = 35;
const maximoPorCompra = 4;
let cantidad;
let valida;

do {
  cantidad = Number(prompt("¿Cuántas entradas quieres? (1 a 4)"));
  valida = cantidad >= 1 && cantidad <= maximoPorCompra;
  if (!valida) {
    console.log("Cantidad no válida: debe estar entre 1 y 4.");
  }
} while (!valida);

console.log(\`Compra de \${cantidad} entradas: \${cantidad * precioEntrada} €\`);
`;
const AVISO="Cantidad no válida: debe estar entre 1 y 4.";
const casoCompra=(ent,fin)=>({nombre:"prompt() recibe "+ent.map(x=>"«"+x+"»").join(", "),entradas:ent,espera:ent.slice(0,-1).map(()=>AVISO).concat(["Compra de "+fin+" entradas: "+fin*35+" €"])});

const BLOQUES=[
 {id:"elementos",titulo:"1. Elementos",intro:"Cuántas veces se repite un bucle y qué valor dejan sus variables. (Apartados 10.1 a 10.4, 10.13 y 10.14.)"},
 {id:"control",titulo:"2. Elegir y controlar",intro:"Qué bucle conviene en cada caso, y <code>break</code> y <code>continue</code>. (Apartados 10.5, 10.9, 10.10 y 10.12.) Si un programa entra en un bucle infinito, el laboratorio lo detiene."},
 {id:"venta",titulo:"3. La venta",intro:"Vender hasta completar el aforo con un contador y un acumulador. (Apartados 10.2, 10.6 y 10.7.)"},
 {id:"compra",titulo:"4. La compra",intro:"Pedir un dato hasta que sea válido. El laboratorio simula a personas que se equivocan varias veces antes de acertar. (Apartado 10.3.)"}
];

const RETOS=[
 {id:"vueltas",b:"elementos",tipo:"huecos",sinPagina:true,t:"Contar las repeticiones",lineas:LINEAS_VUELTAS,
  ref:["3","4","5","0","1","60"],
  req:["Escribe cuántas veces se ejecuta cada bucle y el valor final de <code>total</code>. Haz una tabla de seguimiento si lo necesitas."],
  pista:"<code>while</code> comprueba antes de entrar: puede no ejecutarse nunca. <code>do...while</code> se ejecuta al menos una vez. Fíjate en <code><</code> y <code><=</code>.",
  chk:chkHuecos([{desc:"i de 1 a 3",acepta:["3"]},{desc:"i de 1 a 4",acepta:["4"]},{desc:"De dos en dos",acepta:["5"]},{desc:"while con condición falsa",acepta:["0"]},{desc:"do...while con condición falsa",acepta:["1"]},{desc:"Acumulador",acepta:["60"]}],
    (l,v)=>v[3]==="1"?"<code>while</code> comprueba la condición antes de la primera vuelta: 10 &lt; 5 es falso, así que no entra nunca.":v[4]==="0"?"<code>do...while</code> ejecuta el cuerpo antes de comprobar la condición.":v[5]==="6"?"Cada vuelta suma <code>i * 10</code>, no <code>i</code>.":"")},
 {id:"tipo",b:"control",tipo:"clasificar",t:"¿Qué bucle usarías?",
  req:["Elige el bucle más adecuado para cada necesidad (apartado 10.5)."],
  opciones:["for","while","do...while"],
  items:[["Generar exactamente diez entradas numeradas",0],["Vender entradas mientras quede aforo",1],["Pedir una cantidad al menos una vez y repetir si es incorrecta",2],
         ["Mostrar los 31 días de un mes en el calendario de eventos",0],["Esperar a que el servidor confirme, sin saber cuántos intentos harán falta",1],["Mostrar un menú y volver a mostrarlo hasta que se elija «Salir»",2]],
  pista:"Número de repeticiones conocido: <code>for</code>. Depende de una condición: <code>while</code>. Al menos una vez: <code>do...while</code>."},
 {id:"cont",b:"control",tipo:"texto",t:"Omitir una solicitud",alto:220,esq:ESQ_CONT,ref:REF_CONT,
  texto:"Revisa las solicitudes de la 1 a la 5. La 3 es incorrecta: se indica y se salta. La consola debe mostrar:"+salidaEsperada(SAL_CONT),
  req:["La salida coincide con la esperada.","Usa un bucle <code>for</code> y la instrucción <code>continue</code>."],
  pista:"Dentro del bucle, si es la solicitud incorrecta, muestra el aviso y usa <code>continue</code>: se salta el resto de esa vuelta (apartado 10.10).",
  chk:chkPrograma({casos:[{nombre:"Ejecución del programa",espera:SAL_CONT}],reglas:[R.usa(/\bfor\s*\(/,"Usa for"),R.usa(/\bcontinue\b/,"Usa continue"),R.sinVar],
    ayuda:(c,f,e)=>/break/.test(c)?"<code>break</code> termina el bucle entero; aquí solo hay que saltar una vuelta.":""})},
 {id:"ctrl",b:"control",tipo:"test",t:"Bucles que fallan",
  req:["Responde a las tres preguntas (apartados 10.9, 10.12 y 10.13)."],
  preguntas:[
   ["<code>let i = 1; while (i <= 5) { console.log(i); }</code> ¿Qué ocurre?",["Es un bucle infinito: <code>i</code> nunca cambia.","Muestra del 1 al 5.","No muestra nada."],0,
    "Falta la actualización <code>i++</code> dentro del bucle."],
   ["Quieres mostrar las entradas 1 a 10 y escribes <code>for (let i = 1; i < 10; i++)</code>. ¿Qué pasa?",["Se muestra del 1 al 9: falta una vuelta.","Se muestra del 1 al 10.","Se muestra del 0 al 10."],0,
    "Es un error de límites: con <code><</code> el 10 queda fuera. Usa <code><=</code>."],
   ["La venta debe detenerse en cuanto se complete el aforo, aunque queden solicitudes. ¿Qué instrucción usas?",["<code>break</code>","<code>continue</code>","<code>return</code>"],0,
    "<code>break</code> sale del bucle inmediatamente; <code>continue</code> solo salta a la siguiente vuelta."]
  ]},
 {id:"venta",b:"venta",tipo:"texto",t:"Vender hasta completar el aforo",alto:300,esq:ESQ_VENTA,ref:REF_VENTA,
  texto:"El aforo es de 10 personas y cada entrada cuesta 35 €. El programa vende entradas de una en una hasta completarlo. Si al empezar hay 7 vendidas, la consola debe mostrar:"+salidaEsperada(salVenta(7)),
  req:["Funciona empezando con 4, 7, 9 y 10 entradas vendidas (con 10 no se vende ninguna).","Usa un bucle <code>while</code>, un contador (<code>entradasVendidas</code>) y un acumulador (<code>recaudacion</code>)."],
  pista:"<code>while (entradasVendidas < aforoTotal)</code>. Dentro: incrementa el contador, suma el precio al acumulador y muestra el estado (apartados 10.2, 10.6 y 10.7).",
  chk:chkPrograma({casos:[casoVenta(7),casoVenta(4),casoVenta(9),casoVenta(10)],reglas:[R.usa(/\bwhile\s*\(/,"Usa while"),R.usa(/recaudacion\s*\+=|recaudacion\s*=\s*recaudacion\s*\+/,"Acumula la recaudación","no se suma nada a recaudacion"),R.sinVar],
    ayuda:(c,f)=>!f[3].ok&&f[0].ok?"Con el aforo ya completo, el bucle no debe vender nada: ¿has usado <code>do...while</code>?":/<=\s*aforoTotal/.test(c)?"Con <code><=</code> se vende una entrada de más: la condición es <code><</code>.":""})},
 {id:"compra",b:"compra",tipo:"texto",t:"Pedir la cantidad hasta que sea válida",alto:340,esq:ESQ_COMPRA,ref:REF_COMPRA,
  texto:"Pide cuántas entradas se quieren comprar (de 1 a 4). Mientras la cantidad no sea válida, muestra <i>"+AVISO+"</i> y vuelve a pedirla. Si la persona escribe <code>0</code>, después <code>abc</code> y por último <code>3</code>, la consola debe mostrar:"+salidaEsperada([AVISO,AVISO,"Compra de 3 entradas: 105 €"]),
  req:["Funciona en los cuatro casos de prueba: datos correctos a la primera, ceros, textos, cantidades mayores que 4 y el campo vacío.","Usa un bucle <code>do...while</code>.","Convierte el dato a número."],
  pista:"<code>Number(\"abc\")</code> es <code>NaN</code>, y cualquier comparación con <code>NaN</code> es falsa: <code>cantidad >= 1 && cantidad <= 4</code> ya lo rechaza. <code>Number(\"\")</code> vale 0 (apartados 7.4 y 10.3).",
  chk:chkPrograma({casos:[casoCompra(["0","abc","3"],3),casoCompra(["2"],2),casoCompra(["5","-1","4"],4),casoCompra(["","1"],1)],
    reglas:[R.usa(/\bdo\s*\{/,"Usa do...while"),R.usa(/\b(Number|parseInt|parseFloat)\s*\(/,"Convierte el dato a número"),R.sinVar],
    ayuda:(c,f,e)=>{const t=e[0].r.salida.map(x=>x.txt).join("|"); if(e.some(x=>!x.r.ok&&/bucle/.test(x.r.err&&x.r.err.message||"")))return "El bucle no termina nunca: comprueba que el <code>prompt()</code> está <b>dentro</b> del <code>do</code> y que la condición del <code>while</code> es «no es válida».";
      if(!f[2].ok&&f[1].ok)return "Revisa el límite superior: 5 no es válido y 4 sí."; return "";}})}
];
