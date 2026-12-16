/* ================= A09.03 · Pruebas que encuentran defectos ================= */
const LAB={id:"A09.03",parte:"a0903",unidad:"UP09",titulo:"Laboratorio de pruebas unitarias",subtitulo:"Pruebas que encuentran defectos",KEY:"dwec-a0903-lab-v1",conPruebas:true,
  cadena:[],propias:["t1","t2","t3","t4"],bloqueFinal:"integracion",siguiente:"A09.04",ejemploLibre:'desdeHoy()("2027-06-15")'};
const MONTAJE={fijos:{CampoFormulario:"CampoFormulario",FormularioEvento:"FormularioEvento2",CatalogoView:"CatalogoView4"},codigo:FILTRAR_CONSULTA+["rg","uf","loc","pre","cor","cod","pf","cq"].map(id=>codigoPropio(FN[id],FN[id].ref)).join("")};
programa=montar9(MONTAJE);

const T=TESTS;
const ESQ_T1=T.reglas.split('describe("longitudMinima"')[0]+'describe("enteroEntre", () => {\n  // 1. Una tabla con it.each: los dos límites, un valor a cada lado, un decimal y un texto.\n});\n\ndescribe("desdeHoy", () => {\n  beforeEach(() => {\n    vi.useFakeTimers();\n    // 2. Fija la fecha del sistema: 15 de junio de 2027.\n  });\n\n  afterEach(() => {\n    vi.useRealTimers();\n  });\n\n  // 3. Hoy se acepta. Ayer se rechaza.\n});\n\ndescribe("primerError", () => {\n  // 4. Devuelve solo el primer error y no ejecuta las reglas siguientes: usa vi.fn().\n});\n';
const ESQ_T2=T.patrones.split('describe("PRECIO"')[0].replace(/  it\.each\(\["", "123"[\s\S]*?\n  \}\);\n/,"  // 1. Los textos que debe rechazar.\n").replace('["Gandia", "L\'Alcúdia", "Vila-real", "Gandia, Valencia", "Xàtiva, València"]','["Gandia"]')+'describe("PRECIO", () => {\n  // 2. Textos que acepta y textos que rechaza. Piensa en los que están cerca del límite.\n});\n\ndescribe("conversiones", () => {\n  // 3. leerPrecio, limpiarEspacios y ocultarCorreo.\n});\n';
const ESQ_T3=T.useFormulario.split('  it("validar muestra')[0]+'  // 1. validar(): enseña los errores y responde si se puede enviar.\n\n  // 2. El error del servidor desaparece al corregir el campo (espera con nextTick).\n\n  // 3. reiniciar(): recupera los valores iniciales.\n});\n';
const ESQ_T4=T.favoritos.split('  it("alternar marca')[0]+'  // 1. alternar marca y desmarca, y total cambia.\n\n  // 2. Al crear otra vez Pinia, se recuperan los favoritos guardados.\n});\n';
const BLOQUES=[
 {id:"ideas",titulo:"1. Qué merece una prueba",intro:"Una prueba vale por los defectos que encuentra. (Apartados 6 y 7.)",nota:false},
 {id:"reglas",titulo:"2. Reglas",intro:"Escribes el archivo de pruebas. El laboratorio lo ejecuta con el <code>expect</code> de Vitest contra el código correcto y contra copias con un defecto. (Paso 3.)",nota:false},
 {id:"patrones",titulo:"3. Patrones",intro:"Los casos cercanos al límite son los que encuentran los defectos. (Paso 4.)",nota:false},
 {id:"estado",titulo:"4. Estado",intro:"Un composable y un store se prueban sin ninguna página. (Pasos 5 y 6.)",nota:false},
 {id:"integracion",titulo:"5. Todo junto",intro:"Los cuatro archivos seguidos, como al escribir <code>npm run test:run</code>. (Paso 7.)"}
];
const ARCHIVOS=["t1","t2","t3","t4"];
const casosT=id=>filasDe(id);
const RETOS=[
 {id:"caso",b:"ideas",tipo:"clasificar",t:"enteroEntre(1, 100): ¿qué aporta cada caso?",opciones:["Comprueba un límite","Comprueba el otro lado de un límite","Comprueba otro tipo de dato","No aporta nada nuevo"],
  req:["Ya hay una prueba con el valor <code>50</code>. Elige qué aporta añadir cada uno de estos."],
  items:[["<code>1</code>",0],["<code>101</code>",1],["<code>51</code>",3],["<code>100</code>",0],["<code>0</code>",1],["<code>2.5</code>",2],["<code>abc</code>",2],["<code>49</code>",3]],
  pista:"Los errores se esconden en los límites: <code>&lt;</code> en lugar de <code>&lt;=</code>. El 49, el 50 y el 51 recorren el mismo camino."},
 {id:"vit",b:"ideas",tipo:"test",t:"Vitest por dentro",
  req:["Responde a las seis preguntas (apartados 6 y 7)."],
  preguntas:[
   ["¿Qué diferencia hay entre <code>toBe()</code> y <code>toEqual()</code>?",["<code>toEqual()</code> compara el contenido de los objetos; <code>toBe()</code>, si son el mismo.","Ninguna.","<code>toBe()</code> solo sirve para números."],0,"Dos objetos iguales son objetos distintos: con <code>toBe()</code> la prueba fallaría."],
   ["Una prueba sin ningún <code>expect()</code>, ¿qué resultado da?",["Pasa, aunque no comprueba nada.","Falla.","Se omite."],0,"Una prueba pasa si no se lanza ningún error. <code>expect()</code> es quien los lanza."],
   ["¿Por qué se fija la fecha al probar <code>desdeHoy()</code>?",["Para que el resultado no dependa del día en que se ejecuta.","Para que vaya más rápido.","Porque <code>Date</code> no existe en Node."],0,"Una prueba que hoy pasa y mañana falla, sin cambiar el código, no sirve."],
   ["¿Qué es <code>vi.fn()</code>?",["Una función que apunta cómo la llaman.","Una forma corta de escribir una función flecha.","Una prueba que se omite."],0,"Con ella se comprueba si se ha llamado, cuántas veces y con qué argumentos."],
   ["¿Por qué se crea Pinia de nuevo en <code>beforeEach()</code>?",["Para que cada prueba empiece con los stores vacíos.","Porque Pinia caduca.","Para poder usar <code>await</code>."],0,"Si una prueba depende de lo que dejó la anterior, el orden cambia el resultado."],
   ["Se cambia <code>&lt;=</code> por <code>&lt;</code> en el código y todas las pruebas siguen pasando. ¿Qué significa?",["Que falta un caso en el límite.","Que el código sigue siendo correcto.","Que Vitest no ha vuelto a ejecutar las pruebas."],0,"Es una forma de probar las pruebas: estropear el código y ver si se quejan."]
  ],pista:"Una prueba pasa si nada lanza un error. Cada una debe dar siempre el mismo resultado, la ejecutes cuando la ejecutes."},
 {sinPagina:true,id:"t1",b:"reglas",tipo:"editor",t:"reglas.test.ts",alto:640,esq:ESQ_T1,
  req:["Completa las pruebas de <code>enteroEntre</code>, <code>desdeHoy</code> y <code>primerError</code>.","Todas pasan con el código correcto y, entre todas, encuentran los ocho defectos."],
  pista:"<code>it.each([[\"0\", false], [\"1\", true], …])(\"entre 1 y 100, «%s» es válido: %s\", (valor, valido) =&gt; { expect(enteroEntre(1, 100)(valor) === \"\").toBe(valido); });</code>. Fecha: <code>vi.setSystemTime(new Date(2027, 5, 15, 10, 0))</code>.",
  casos:casosT("t1"),chk:chkTests("t1",{reglas:[{desc:"Usa una tabla con it.each()",test:v=>/\bit\.each\(|\btest\.each\(/.test(v),ayuda:"Las comprobaciones de <code>enteroEntre</code> son la misma con distintos valores: escríbelas con <code>it.each()</code>."},{desc:"Fija la fecha con vi.setSystemTime()",test:v=>/setSystemTime\(/.test(v),ayuda:"Sin una fecha fija, la prueba de <code>desdeHoy()</code> depende del día en que se ejecuta."}]})},
 {sinPagina:true,id:"t2",b:"patrones",tipo:"editor",t:"patrones.test.ts",alto:560,esq:ESQ_T2,
  req:["Completa los casos de <code>LOCALIDAD</code>, <code>PRECIO</code> y las tres funciones.","De cada patrón, textos que acepta y textos que rechaza."],
  pista:"<code>expect(texto).toMatch(PRECIO)</code> y <code>expect(texto).not.toMatch(PRECIO)</code>. Para descubrir que falta <code>$</code>, un texto que empieza bien y acaba mal: <code>35 €</code>.",
  casos:casosT("t2"),chk:chkTests("t2")},
 {sinPagina:true,id:"t3",b:"estado",tipo:"editor",t:"useFormulario.test.ts",alto:560,esq:ESQ_T3,
  req:["Prueba <code>validar()</code>, los errores del servidor y <code>reiniciar()</code>."],
  pista:"Los <code>watch</code> se ejecutan después del cambio: <code>datos.nombre = \"Nits al Castell\"; await nextTick();</code> y entonces <code>expect()</code>. La función de la prueba tiene que ser <code>async</code>.",
  casos:casosT("t3"),chk:chkTests("t3")},
 {sinPagina:true,id:"t4",b:"estado",tipo:"editor",t:"favoritos.test.ts",alto:440,esq:ESQ_T4,
  req:["Prueba que se marca, que se desmarca y que los favoritos se conservan.","No llames a <code>localStorage.setItem()</code>: comprueba lo que hace el store."],
  pista:"Para simular que se vuelve a abrir la página: <code>setActivePinia(createPinia());</code> y, después, <code>useFavoritosStore()</code>. Antes, <code>await nextTick()</code>: el store guarda con un <code>watch</code>.",
  casos:casosT("t4"),chk:chkTests("t4")},
 {sinPagina:true,id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 7",explica:"Se ejecutan tus cuatro archivos de pruebas, con el código correcto y con los 25 defectos.",req:["Los cuatro archivos pasan y encuentran todos los defectos."],pista:"Revisa qué archivo falla y vuelve al reto correspondiente.",
  casos:()=>ARCHIVOS.map(id=>({desc:FN[id].modulo.split("/").pop()+" pasa y encuentra sus "+DEFECTOS[id].length+" defectos"})),chk:()=>ejecutarTodo(ARCHIVOS)}
];
