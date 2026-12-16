/* ================= A09.04 · Probar y documentar ================= */
const LAB={id:"A09.04",parte:"a0904",unidad:"UP09",titulo:"Laboratorio de pruebas de componentes",subtitulo:"Probar y documentar",KEY:"dwec-a0904-lab-v1",conPruebas:true,
  necesita:["a0903"],cadena:["t1","t2","t3","t4"],propias:["t5","t6"],bloqueFinal:"integracion",siguiente:"",ejemploLibre:'limpiarEspacios("  Nits   al Castell ")'};
const MONTAJE={fijos:{CampoFormulario:"CampoFormulario",FormularioEvento:"FormularioEvento2",CatalogoView:"CatalogoView4"},codigo:FILTRAR_CONSULTA+["rg","uf","loc","pre","cor","cod","pf","cq"].map(id=>codigoPropio(FN[id],FN[id].ref)).join("")};
programa=montar9(MONTAJE); rutaInicial="/alta";

const T=TESTS;
const ESQ_T5=T.CampoFormulario.split('  it("sin error')[0]+'  // 1. Sin error se lee la ayuda y aria-invalid es "false".\n\n  // 2. Al cambiar la prop error, se lee el error, aria-invalid es "true"\n  //    y aria-describedby apunta a la nota.\n});\n';
const ESQ_T6=T.FormularioEvento.split('  it("envía los datos')[0]+'  // 1. Con datos correctos, llama a crearEvento con el precio convertido en número\n  //    y emite «creado» con el evento que devuelve el servicio.\n\n  // 2. Si el servicio rechaza con un ErrorApi, el error aparece junto a su campo\n  //    y el botón se puede volver a pulsar.\n});\n';
const ARCHIVOS=["t1","t2","t3","t4","t5","t6"];
const BLOQUES=[
 {id:"partida",titulo:"0. Punto de partida",partida:true,intro:"Este laboratorio continúa las pruebas de la A09.03. (Paso 2.)"},
 {id:"ideas",titulo:"1. Qué se mira",intro:"Un componente se prueba desde fuera: lo que recibe, lo que se ve y lo que emite. (Apartado 8.)",nota:false},
 {id:"campo",titulo:"2. CampoFormulario",intro:"Un componente sin estado: props que entran y atributos que salen. (Paso 3.)",nota:false},
 {id:"formulario",titulo:"3. FormularioEvento",intro:"Un componente que escribe en el servidor. Las pruebas no necesitan ningún servidor: el servicio se simula. (Paso 4.)",nota:false},
 {id:"doc",titulo:"4. Documentar",intro:"Un comentario útil dice lo que el código no puede decir. (Paso 5.)",nota:false},
 {id:"integracion",titulo:"5. Todo junto",intro:"Los seis archivos de la unidad. (Paso 7.)"}
];
const RETOS=[
 {id:"mira",b:"ideas",tipo:"clasificar",t:"¿Comportamiento o detalle interno?",opciones:["Comportamiento: se prueba","Detalle interno: no se prueba"],
  req:["Piensa qué pruebas seguirían pasando si alguien reescribe el componente por dentro sin cambiar lo que hace."],
  items:[["Al enviar el formulario vacío aparecen seis errores",0],["La variable <code>enviando</code> es una <code>ref</code>",1],["El componente emite <code>creado</code> con el evento nuevo",0],["La función <code>enviar()</code> se llama así",1],["El botón se desactiva mientras se guarda",0],["El <code>div</code> exterior tiene exactamente tres hijos",1],["La etiqueta «Nombre» está unida a su campo",0]],
  pista:"Lo que nota quien usa la página o el componente padre es comportamiento."},
 {id:"vtu",b:"ideas",tipo:"test",t:"Vue Test Utils",
  req:["Responde a las cinco preguntas (apartados 8 y 9)."],
  preguntas:[
   ["¿Por qué se escribe <code>await</code> delante de <code>setValue()</code> y de <code>trigger()</code>?",["Porque Vue actualiza la página después, no en el momento.","Porque esperan a la persona usuaria.","Porque descargan el componente."],0,"Las dos devuelven una promesa que se cumple cuando la página ya está actualizada."],
   ["¿Qué diferencia hay entre <code>find()</code> y <code>get()</code>?",["<code>get()</code> falla si el elemento no existe.","<code>find()</code> busca en todo el proyecto.","Ninguna."],0,"Con <code>get()</code>, la prueba dice enseguida qué elemento falta. <code>find()</code> sirve para comprobar que algo no está."],
   ["¿Qué hace <code>vi.mock(\"../../services/catalogo\")</code>?",["Sustituye las funciones del módulo por otras que no hacen nada y apuntan sus llamadas.","Arranca el servidor de pruebas.","Borra los datos del catálogo."],0,"El componente importa el módulo simulado sin saberlo. Cada prueba decide qué devuelve."],
   ["La cobertura dice 100 %. ¿Qué se sabe?",["Que todas las líneas se han ejecutado en alguna prueba.","Que no hay defectos.","Que hay una prueba por función."],0,"Una línea ejecutada no es una línea comprobada. Lo útil de la cobertura es lo que sale sin cubrir."],
   ["¿Qué espera <code>flushPromises()</code>?",["Que terminen las promesas pendientes, como la del servicio simulado.","Cinco segundos.","Que se monte el componente."],0,"Hace falta cuando el componente espera con <code>await</code> algo que no es una actualización de Vue."]
  ],pista:"Vue agrupa los cambios y actualiza la página un momento después. Ejecutar una línea no es comprobarla."},
 {sinPagina:true,id:"t5",b:"campo",tipo:"editor",t:"CampoFormulario.test.ts",alto:480,esq:ESQ_T5,
  req:["Comprueba los textos y los atributos de accesibilidad, sin error y con error.","El error cambia con <code>setProps()</code>: así se prueba que el componente reacciona."],
  pista:"<code>await campo.setProps({ error: \"Falta el nombre.\" });</code>. Atributos: <code>campo.get(\"input\").attributes(\"aria-describedby\")</code> tiene que ser igual a <code>campo.get(\"p\").attributes(\"id\")</code>.",
  casos:filasDe("t5"),chk:chkTests("t5")},
 {sinPagina:true,id:"t6",b:"formulario",tipo:"editor",t:"FormularioEvento.test.ts",alto:760,esq:ESQ_T6,
  req:["El servicio está simulado: cada prueba decide si responde bien o falla.","Comprueba lo que se envía, lo que se emite y lo que se ve."],
  pista:"Respuesta correcta: <code>vi.mocked(crearEvento).mockResolvedValue(creado)</code>. Error: <code>mockRejectedValue(new ErrorApi(\"Revisa los datos.\", 400, { nombre: \"Ya existe.\" }))</code>. Después de enviar, <code>await flushPromises()</code>.",
  casos:filasDe("t6"),chk:chkTests("t6")},
 {id:"com",b:"doc",tipo:"clasificar",t:"¿Qué comentario se queda?",opciones:["Se queda: aporta algo","Sobra: repite el código","Engaña: ya no es verdad"],
  req:["Los comentarios acompañan al código de FestWeb. Decide qué harías con cada uno."],
  items:[["<code>/** Un campo vacío se da por bueno. */</code> en <code>patron()</code>",0],["<code>// suma uno a total</code> junto a <code>total += 1</code>",1],["<code>/** Devuelve true si el valor es correcto. */</code> en <code>obligatorio()</code>",2],["<code>// El error del servidor deja de tener sentido cuando se corrige el campo.</code>",0],["<code>/** Función leerPrecio. */</code>",1],["<code>/** «35,50» → 35.5 */</code> en <code>leerPrecio()</code>",0],["<code>// Máximo 50 caracteres</code> junto a <code>longitudMinima(3)</code>",2]],
  pista:"<code>obligatorio()</code> devuelve un texto: el mensaje del error o un texto vacío."},
 {sinPagina:true,id:"tsd",b:"doc",tipo:"huecos",t:"TSDoc de una función",anchos:{0:true,2:true,3:true},
  req:["Completa la documentación de <code>interpretarBusqueda()</code>: el nombre del parámetro, las etiquetas de TSDoc y el resultado del ejemplo."],
  lineas:["/**"," * Separa el texto que se busca de los filtros escritos en él."," *"," * @param "+H+" Lo que ha escrito la persona en el buscador."," * @"+H+" El texto, el lugar y el precio máximo. Si no hay precio, es null."," *"," * @"+H," * interpretarBusqueda(\"port en:valència hasta:20\");"," * // { texto: \"port\", lugar: \"valència\", precioMaximo: "+H+" }"," */","export const interpretarBusqueda = (escrito: string): Consulta => {"],
  ref:["escrito","returns","example","20"],
  pista:"Las etiquetas están en el apartado 9: una para lo que devuelve y otra para el ejemplo.",
  chk:v=>{const esp=[["escrito"],["returns","return"],["example"],["20"]], d=["El parámetro se llama como en la función","La etiqueta de lo que devuelve","La etiqueta del ejemplo","El precio máximo del ejemplo"], l=esp.map((e,i)=>({desc:d[i],ok:e.includes(String(v[i]||"").trim().replace(/^@/,"")),obt:v[i]?"has escrito «"+v[i]+"»":"sin responder"})), ok=l.every(x=>x.ok); return {ok,html:(ok?"Correcto. El editor enseñará esta ayuda al pasar el ratón por la función.":"Revisa los huecos marcados.")+tablaCasos(l)};}},
 {sinPagina:true,id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 7",explica:"Se ejecutan tus seis archivos de pruebas, con el código correcto y con los 35 defectos.",req:["Los seis archivos pasan y encuentran todos los defectos."],pista:"Revisa qué archivo falla y vuelve al reto correspondiente.",
  casos:()=>ARCHIVOS.map(id=>({desc:FN[id].modulo.split("/").pop()+" pasa y encuentra sus "+DEFECTOS[id].length+" defectos"})),chk:()=>ejecutarTodo(ARCHIVOS)}
];
