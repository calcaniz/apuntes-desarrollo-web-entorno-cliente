/* ================= A02.02 · Cálculo del precio ================= */
const LAB={id:"A02.02",parte:"a0202",unidad:"UP02",titulo:"Laboratorio de expresiones",subtitulo:"Cálculo del precio",KEY:"dwec-a0202-lab-v1",
  propias:[],cadena:[],bloqueFinal:"precio",siguiente:"A02.03",ejemploLibre:'"20" + 5'};

const LINEAS_EXPR=[
 '35 * 3            // '+H,
 '17 % 5            // '+H,
 '2 ** 3            // '+H,
 '"20" + 5          // '+H,
 '"20" - 5          // '+H,
 '"2" == 2          // '+H,
 '"2" === 2         // '+H,
 'true && !false    // '+H,
 '(5 > 3) || false  // '+H
];
const LINEAS_CONV=[
 'Number("25")            // '+H,
 'Number("25 €")          // '+H,
 'parseInt("25.75", 10)   // '+H,
 'parseFloat("25.75 €")   // '+H,
 'Number("")              // '+H,
 'Boolean("false")        // '+H,
 'Boolean(0)              // '+H,
 'String(35) + 1          // '+H
];

const salidaPrecio=(n,sub,des,tot,pro)=>["Entradas: "+n+" (number)","Subtotal: "+sub+" €","Descuento: "+des+" €","Gastos de gestión: 3.00 €","Total: "+tot+" €","Promoción aplicada: "+pro];
const SAL_P2=salidaPrecio(2,"70.00","7.00","66.00",true);
const ESQ_PRECIO=`const nombreEvento = "Festival Mediterránea";
const precioEntrada = 35;
const gastosGestion = 3;
const porcentajeDescuento = 10;
const promocionActiva = true;

// La cantidad llega como texto, igual que desde un formulario.
const cantidadTexto = prompt("¿Cuántas entradas quieres?");

// 1. Convierte la cantidad a número.

// 2. Calcula el subtotal y comprueba si se aplica la promoción.

// 3. Calcula el descuento (0 si no hay promoción) y el total.

// 4. Muestra el resumen. Los importes, con dos decimales.
`;
const REF_PRECIO=`const nombreEvento = "Festival Mediterránea";
const precioEntrada = 35;
const gastosGestion = 3;
const porcentajeDescuento = 10;
const promocionActiva = true;

const cantidadTexto = prompt("¿Cuántas entradas quieres?");
const cantidad = Number(cantidadTexto);

const subtotal = precioEntrada * cantidad;
const aplicaPromocion = promocionActiva && cantidad >= 2;
const descuento = aplicaPromocion ? subtotal * porcentajeDescuento / 100 : 0;
const total = subtotal - descuento + gastosGestion;

console.log(\`Entradas: \${cantidad} (\${typeof cantidad})\`);
console.log(\`Subtotal: \${subtotal.toFixed(2)} €\`);
console.log(\`Descuento: \${descuento.toFixed(2)} €\`);
console.log(\`Gastos de gestión: \${gastosGestion.toFixed(2)} €\`);
console.log(\`Total: \${total.toFixed(2)} €\`);
console.log(\`Promoción aplicada: \${aplicaPromocion}\`);
`;

const BLOQUES=[
 {id:"operadores",titulo:"1. Operadores",intro:"Predice el resultado de cada expresión antes de comprobarla. (Apartado 6.)"},
 {id:"conversion",titulo:"2. Conversión",intro:"Conversiones explícitas e implícitas, <code>NaN</code> y datos que llegan como texto. (Apartado 7.)"},
 {id:"ambito",titulo:"3. Ámbito",intro:"Dónde existe cada variable. (Apartado 8.)"},
 {id:"precio",titulo:"4. El precio",intro:"El programa de cálculo del precio de la A02.02. El laboratorio lo ejecuta con varias cantidades distintas, como si las escribieran tres personas en el <code>prompt()</code>."}
];

const RETOS=[
 {id:"expr",b:"operadores",tipo:"huecos",sinPagina:true,t:"¿Qué valor da cada expresión?",lineas:LINEAS_EXPR,
  ref:["105","2","8","\"205\"","15","true","false","true","true"],
  req:["Escribe el resultado de cada expresión (apartados 6.2 a 6.8). Si es una cadena, escríbela entre comillas.","Compruébalas después en la pestaña Consola libre."],
  pista:"<code>%</code> es el resto de la división. Si un operando de <code>+</code> es una cadena, se concatena; <code>-</code> siempre convierte a número.",
  chk:chkHuecos([{desc:"Multiplicación",acepta:["105"]},{desc:"Resto",acepta:["2"]},{desc:"Potencia",acepta:["8"]},
    {desc:"\"20\" + 5",acepta:r=>r==="205"},{desc:"\"20\" - 5",acepta:["15"]},{desc:"Igualdad débil",acepta:["true"]},{desc:"Igualdad estricta",acepta:["false"]},
    {desc:"AND con NOT",acepta:["true"]},{desc:"OR",acepta:["true"]}],
    (l,v)=>v[3]==="25"?"<code>\"20\" + 5</code> no suma: con una cadena, <code>+</code> concatena.":v[6]==="true"?"<code>===</code> compara también el tipo: una cadena nunca es estrictamente igual a un número.":"")},
 {id:"logica",b:"operadores",tipo:"test",t:"Expresiones de FestWeb",
  req:["Elige la expresión correcta para cada caso (apartados 6.7 a 6.10)."],
  preguntas:[
   ["La promoción se aplica si está activa y se compran dos o más entradas.",["<code>promocionActiva && cantidad >= 2</code>","<code>promocionActiva || cantidad >= 2</code>","<code>promocionActiva && cantidad > 2</code>"],0,
    "<code>&&</code> exige las dos condiciones y <code>>=</code> incluye el 2."],
   ["Hay aforo suficiente si las entradas pedidas no superan las disponibles.",["<code>cantidad <= aforoTotal - entradasVendidas</code>","<code>cantidad < aforoTotal - entradasVendidas</code>","<code>cantidad <= aforoTotal + entradasVendidas</code>"],0,
    "Si quedan 2 entradas, pedir exactamente 2 debe estar permitido."],
   ["Guardar «Completo» si no quedan entradas y «Disponible» en caso contrario.",["<code>const estado = disponibles === 0 ? \"Completo\" : \"Disponible\";</code>","<code>const estado = disponibles = 0 ? \"Completo\" : \"Disponible\";</code>","<code>const estado = disponibles === 0 : \"Completo\" ? \"Disponible\";</code>"],0,
    "El ternario es <code>condición ? valorSiSeCumple : valorSiNo</code>, y la comparación se escribe con <code>===</code>."],
   ["¿Cuánto vale <code>35 + 3 * 2</code>?",["41","76","70"],0,
    "La multiplicación tiene más precedencia que la suma. Si quieres otra cosa, usa paréntesis: <code>(35 + 3) * 2</code>."]
  ]},
 {id:"conv",b:"conversion",tipo:"huecos",sinPagina:true,t:"Conversiones",lineas:LINEAS_CONV,
  ref:["25","NaN","25","25.75","0","true","false","\"351\""],
  req:["Escribe el resultado de cada conversión (apartados 7.2 a 7.6). Si es una cadena, escríbela entre comillas."],
  pista:"<code>Number()</code> necesita que toda la cadena sea numérica; <code>parseInt()</code> y <code>parseFloat()</code> leen hasta donde pueden. Cualquier cadena no vacía es <code>true</code>.",
  chk:chkHuecos([{desc:"Number(\"25\")",acepta:["25"]},{desc:"Number(\"25 €\")",acepta:["nan"]},{desc:"parseInt",acepta:["25"]},{desc:"parseFloat",acepta:["25.75"]},
    {desc:"Number(\"\")",acepta:["0"]},{desc:"Boolean(\"false\")",acepta:["true"]},{desc:"Boolean(0)",acepta:["false"]},{desc:"String(35) + 1",acepta:["351"]}],
    (l,v)=>v[5]==="false"?"<code>\"false\"</code> es una cadena con contenido, y toda cadena no vacía se convierte en <code>true</code>.":v[7]==="36"?"<code>String(35)</code> es una cadena: el <code>+</code> concatena.":"")},
 {id:"datos",b:"conversion",tipo:"test",t:"Datos que llegan como texto",
  req:["Responde a las tres preguntas (apartados 7.4, 7.7 y 7.8)."],
  preguntas:[
   ["Una persona escribe <code>3</code> en un <code>prompt()</code>. ¿Qué recibe el programa?",["La cadena <code>\"3\"</code>.","El número <code>3</code>.","<code>undefined</code>."],0,
    "<code>prompt()</code> siempre devuelve texto, o <code>null</code> si se pulsa Cancelar."],
   ["¿Cómo se comprueba que <code>Number(texto)</code> no ha podido convertir el dato?",["<code>Number.isNaN(cantidad)</code>","<code>cantidad === NaN</code>","<code>cantidad == \"NaN\"</code>"],0,
    "<code>NaN</code> no es igual a nada, ni siquiera a sí mismo."],
   ["<code>70 * 0.1</code> muestra <code>7.000000000000001</code>. ¿Qué haces para mostrar el importe?",["Usar <code>toFixed(2)</code> al mostrarlo, sabiendo que devuelve una cadena.","Nada: es un error del programa.","Cambiar <code>const</code> por <code>let</code>."],0,
    "Los decimales se guardan en binario y no siempre son exactos. Para mostrar dinero, se redondea."]
  ]},
 {id:"amb",b:"ambito",tipo:"test",t:"¿Dónde existe cada variable?",
  texto:'Analiza este código sin ejecutarlo:<span class="codigo" style="display:block;margin-top:6px"><span class="l">const categoria = "Música";</span><span class="l">let entradasVendidas = 3200;</span><span class="l">if (entradasVendidas &lt; 5000) {</span><span class="l">  const categoria = "Festival";</span><span class="l">  const cantidad = 3;</span><span class="l">  entradasVendidas += cantidad;</span><span class="l">  console.log(categoria);  // (A)</span><span class="l">}</span><span class="l">console.log(categoria);    // (B)</span><span class="l">console.log(cantidad);     // (C)</span></span>',
  req:["Responde a las cuatro preguntas (apartados 8.2, 8.5 y 8.10)."],
  preguntas:[
   ["¿Qué muestra la línea (A)?",["<code>Festival</code>","<code>Música</code>","Un error"],0,
    "Dentro del bloque, la <code>categoria</code> interior <b>sombrea</b> a la exterior."],
   ["¿Qué muestra la línea (B)?",["<code>Música</code>","<code>Festival</code>","Un error"],0,
    "La constante del bloque deja de existir al cerrar la llave; fuera solo existe la exterior."],
   ["¿Qué ocurre en la línea (C)?",["<code>ReferenceError</code>: <code>cantidad</code> solo existe dentro del bloque.","Muestra <code>3</code>.","Muestra <code>undefined</code>."],0,
    "<code>let</code> y <code>const</code> tienen ámbito de bloque."],
   ["¿Cuánto vale <code>entradasVendidas</code> al final?",["3203","3200","Da error porque es <code>let</code>"],0,
    "Desde el bloque se puede acceder a las variables del ámbito exterior y modificarlas."]
  ]},
 {id:"precio",b:"precio",tipo:"texto",t:"El cálculo del precio",alto:380,esq:ESQ_PRECIO,ref:REF_PRECIO,
  texto:"Completa el programa. La promoción del 10 % se aplica si está activa y se compran 2 o más entradas; los gastos de gestión, 3 €, se suman siempre. Si la persona escribe <code>2</code>, la consola debe mostrar:"+salidaEsperada(SAL_P2),
  req:["La salida es correcta para 2, 1 y 4 entradas.","La cantidad se convierte a número con <code>Number()</code> (la segunda línea lo demuestra con <code>typeof</code>).","La promoción se decide con una expresión lógica y el descuento con un operador ternario (todavía no usamos <code>if</code>).","Los importes se muestran con <code>toFixed(2)</code>."],
  pista:"<code>const descuento = aplicaPromocion ? subtotal * porcentajeDescuento / 100 : 0;</code> Para la línea de las entradas: <code>`Entradas: ${cantidad} (${typeof cantidad})`</code>.",
  chk:chkPrograma({casos:[
     {nombre:"Caso 1: la persona pide 2 entradas",entradas:["2"],espera:SAL_P2},
     {nombre:"Caso 2: la persona pide 1 entrada",entradas:["1"],espera:salidaPrecio(1,"35.00","0.00","38.00",false)},
     {nombre:"Caso 3: la persona pide 4 entradas",entradas:["4"],espera:salidaPrecio(4,"140.00","14.00","129.00",true)}],
    reglas:[R.usa(/\b(Number|parseInt|parseFloat)\s*\(/,"Convierte la cantidad a número"),R.usa(/&&/,"Decide la promoción con &&"),R.usa(/\?[^:]+:/,"Calcula el descuento con un operador ternario"),
      R.usa(/toFixed\s*\(\s*2\s*\)/,"Muestra los importes con toFixed(2)"),R.usa(/^(?![\s\S]*\bif\s*\()/,"No usa if (se verá en la sesión 3)","aparece un if"),R.sinVar],
    ayuda:(c,f,e)=>{const t=e[0].r.salida.map(x=>x.txt).join("\n");
      if(/\(string\)/.test(t))return "La cantidad sigue siendo una cadena: conviértela con <code>Number()</code> antes de usarla.";
      if(/35353535|3535/.test(t))return "Estás concatenando: la cantidad es texto.";
      if(/Descuento: 0\.00/.test(t))return "Con 2 entradas sí debe aplicarse la promoción: ¿has usado <code>></code> en lugar de <code>>=</code>?";
      if(/Promoción aplicada: true/.test(e[1]&&e[1].r.salida.map(x=>x.txt).join("\n")||""))return "Con 1 entrada no debe aplicarse la promoción: revisa la comparación (¿<code>>=</code> o <code>></code>? ¿<code>&&</code> o <code>||</code>?).";
      return "";}})}
];
