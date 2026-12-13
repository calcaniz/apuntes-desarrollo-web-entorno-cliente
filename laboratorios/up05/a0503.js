/* ================= A05.03 · Favoritos y datos guardados ================= */
const LAB={id:"A05.03",parte:"a0503",titulo:"Laboratorio de almacenamiento",subtitulo:"Favoritos y datos guardados",KEY:"dwec-a0503-lab-v1",
  necesita:["a0501","a0502"],cadena:["ff","fp","cd","td","ge","oc","fe","oe","cr"],propias:["af","gf","rf","ve","gv","rv","gb","rb"],
  bloqueFinal:"integracion",siguiente:"A05.04",ejemploLibre:'recuperarFavoritos()'};

const LINEAS_PER=[
 '// src/App.vue · estado inicial: se recupera una vez, al crear el componente',
 'const eventos = ref<IEvento[]>('+H+');',
 'const favoritos = ref<number[]>('+H+');',
 'const busquedaGuardada = '+H+';',
 '',
 'const busqueda = ref(busquedaGuardada.texto);',
 '// … categoriaElegida, soloDisponibles y orden, igual …',
 '',
 'function cambiarFavorito(id: number): void {',
 '  favoritos.value = '+H+';',
 '  '+H+';',
 '}',
 '',
 'watch([filtros, orden], () => {',
 '  '+H+';   // la búsqueda, para esta sesión',
 '});',
 '',
 '// En gestionarAltaEvento(), tras crear nuevoEvento:',
 'eventos.value = [...eventos.value, nuevoEvento];',
 H+';'
];

const ESQ={
  af:'// Si el id ya está en la lista, devuelve una lista nueva sin él (filter).\n\n// Si no está, devuelve una lista nueva con él al final (spread).\n',
  gf:'// Convierte los ids a JSON y guárdalos con la clave CLAVE_FAVORITOS.\n',
  rf:'// Lee el texto guardado; si no hay nada (null), devuelve [].\n\n// Dentro de try: JSON.parse() a unknown; si no es un array, [].\n//   Quédate solo con los elementos que sean números.\n\n// En catch: el texto no era JSON válido, devuelve [].\n',
  ve:'// Si no es un objeto (o es null), no es un evento.\n\n// Comprueba el tipo de cada propiedad principal:\n//   id, nombre, categoria, localidad, fecha,\n//   precioEntrada, aforoTotal y entradasVendidas.\n',
  gv:'// Convierte los eventos a JSON y guárdalos con la clave CLAVE_EVENTOS.\n',
  rv:'// Sin datos guardados: una copia de los predeterminados.\n\n// Dentro de try: JSON.parse(); si no es un array, copia de los predeterminados.\n//   Si es un array, solo los elementos que sean eventos válidos.\n\n// En catch: copia de los predeterminados.\n',
  gb:'// La búsqueda solo dura lo que la pestaña: sessionStorage, clave CLAVE_BUSQUEDA.\n',
  rb:'// Sin datos: una copia de BUSQUEDA_INICIAL.\n\n// Dentro de try: si lo leído no es un objeto (o es null, o un array),\n//   copia de BUSQUEDA_INICIAL; si lo es, BUSQUEDA_INICIAL completada con lo leído.\n\n// En catch: copia de BUSQUEDA_INICIAL.\n'
};
const CONST_TXT=["const CLAVE_FAVORITOS = \"festweb-favoritos\";","const CLAVE_EVENTOS = \"festweb-eventos\";","const CLAVE_BUSQUEDA = \"festweb-busqueda\";"];
const INICIAL={texto:"",categoria:"",soloDisponibles:false,orden:"fecha"};
const fijoB=r=>r&&typeof r==="object"&&!Array.isArray(r)?{texto:r.texto,categoria:r.categoria,soloDisponibles:r.soloDisponibles,orden:r.orden}:r;
const loc=(alm,k)=>alm.local.getItem(k), ses=(alm,k)=>alm.sesion.getItem(k);
const leerJSON=t=>{try{return JSON.parse(t);}catch(e){return "(no es JSON) "+t;}};
const P2=[E[0],E[1]];
const CASOS={
  af:[
    ['alternarFavorito([], 3)',F=>F.alternarFavorito([],3),[3]],
    ['alternarFavorito([1, 3], 5)',F=>F.alternarFavorito([1,3],5),[1,3,5]],
    ['alternarFavorito([1, 3], 3)',F=>F.alternarFavorito([1,3],3),[1]],
    ['alternarFavorito([1, 3, 5], 1)',F=>F.alternarFavorito([1,3,5],1),[3,5]],
    ['después de alternarFavorito(lista, 5), lista sigue siendo [1, 3]',F=>{const l=[1,3]; F.alternarFavorito(l,5); F.alternarFavorito(l,1); return l;},[1,3]]
  ],
  gf:[
    ['guardarFavoritos([3, 1]) → localStorage["festweb-favoritos"]',(F,a)=>{F.guardarFavoritos([3,1]); return loc(a,"festweb-favoritos");},"[3,1]"],
    ['guardarFavoritos([]) → localStorage["festweb-favoritos"]',(F,a)=>{F.guardarFavoritos([]); return loc(a,"festweb-favoritos");},"[]"],
    ['con [1,3] guardado, guardarFavoritos([2]) lo sustituye',(F,a)=>{F.guardarFavoritos([2]); return loc(a,"festweb-favoritos");},"[2]",a=>a.local.setItem("festweb-favoritos","[1,3]")]
  ],
  rf:[
    ['recuperarFavoritos() sin nada guardado',F=>F.recuperarFavoritos(),[]],
    ['recuperarFavoritos() con "[1,3]" guardado',F=>F.recuperarFavoritos(),[1,3],a=>a.local.setItem("festweb-favoritos","[1,3]")],
    ['recuperarFavoritos() con "hola" guardado (no es JSON)',F=>F.recuperarFavoritos(),[],a=>a.local.setItem("festweb-favoritos","hola")],
    ['recuperarFavoritos() con \'{"id":1}\' guardado (no es un array)',F=>F.recuperarFavoritos(),[],a=>a.local.setItem("festweb-favoritos",'{"id":1}')],
    ['recuperarFavoritos() con \'[1,"3",null,5]\' guardado: solo los números',F=>F.recuperarFavoritos(),[1,5],a=>a.local.setItem("festweb-favoritos",'[1,"3",null,5]')]
  ],
  ve:[
    ['esEventoValido(Festival Mediterránea)',F=>F.esEventoValido(E[0]),true],
    ['esEventoValido(Nits al Castell): precio 0',F=>F.esEventoValido(E[2]),true],
    ['esEventoValido(null)',F=>F.esEventoValido(null),false],
    ['esEventoValido("Festival")',F=>F.esEventoValido("Festival"),false],
    ['esEventoValido({ id: 1, nombre: "Jazz" }): faltan propiedades',F=>F.esEventoValido({id:1,nombre:"Jazz"}),false],
    ['esEventoValido(evento con precioEntrada: "35")',F=>F.esEventoValido(Object.assign({},E[0],{precioEntrada:"35"})),false],
    ['esEventoValido(evento con id: "1")',F=>F.esEventoValido(Object.assign({},E[0],{id:"1"})),false]
  ],
  gv:[
    ['guardarEventos([Festival Mediterránea, Nits al Castell]) → localStorage["festweb-eventos"] (nombres)',(F,a)=>{F.guardarEventos([E[0],E[2]]); const d=leerJSON(loc(a,"festweb-eventos")); return Array.isArray(d)?nom(d):d;},["Festival Mediterránea","Nits al Castell"]],
    ['guardarEventos([]) → localStorage["festweb-eventos"]',(F,a)=>{F.guardarEventos([]); return loc(a,"festweb-eventos");},"[]"]
  ],
  rv:[
    ['recuperarEventos(predeterminados) sin nada guardado',F=>nom(F.recuperarEventos(P2)),["Festival Mediterránea","Medusa Festival"]],
    ['recuperarEventos(predeterminados) sin nada guardado devuelve una copia, no el mismo array',F=>F.recuperarEventos(P2)!==P2,true],
    ['recuperarEventos(predeterminados) con [Jazz al Port, Gran Fondo] guardado',F=>nom(F.recuperarEventos(P2)),["Jazz al Port","Gran Fondo Costa Blanca"],a=>a.local.setItem("festweb-eventos",JSON.stringify([E[3],E[4]]))],
    ['recuperarEventos(predeterminados) con "{roto" guardado',F=>nom(F.recuperarEventos(P2)),["Festival Mediterránea","Medusa Festival"],a=>a.local.setItem("festweb-eventos","{roto")],
    ['recuperarEventos(predeterminados) con \'{"a":1}\' guardado (no es un array)',F=>nom(F.recuperarEventos(P2)),["Festival Mediterránea","Medusa Festival"],a=>a.local.setItem("festweb-eventos",'{"a":1}')],
    ['recuperarEventos(predeterminados) con [Jazz al Port, {"id":"x"}, Jornadas Web] guardado: fuera el no válido',F=>nom(F.recuperarEventos(P2)),["Jazz al Port","Jornadas Web Valencia"],a=>a.local.setItem("festweb-eventos",JSON.stringify([E[3],{id:"x"},E[5]]))]
  ],
  gb:[
    ['guardarBusqueda({ texto: "jazz", categoria: "Música", soloDisponibles: true, orden: "nombre" }) → sessionStorage["festweb-busqueda"]',(F,a)=>{F.guardarBusqueda({texto:"jazz",categoria:"Música",soloDisponibles:true,orden:"nombre"}); return fijoB(leerJSON(ses(a,"festweb-busqueda")));},{texto:"jazz",categoria:"Música",soloDisponibles:true,orden:"nombre"}],
    ['guardarBusqueda(…) no escribe en localStorage',(F,a)=>{F.guardarBusqueda({texto:"jazz",categoria:"",soloDisponibles:false,orden:"fecha"}); return loc(a,"festweb-busqueda");},null]
  ],
  rb:[
    ['recuperarBusqueda() sin nada guardado',F=>fijoB(F.recuperarBusqueda()),INICIAL],
    ['recuperarBusqueda() con una búsqueda completa guardada',F=>fijoB(F.recuperarBusqueda()),{texto:"jazz",categoria:"Música",soloDisponibles:true,orden:"nombre"},a=>a.sesion.setItem("festweb-busqueda",JSON.stringify({texto:"jazz",categoria:"Música",soloDisponibles:true,orden:"nombre"}))],
    ['recuperarBusqueda() con \'{"texto":"jazz"}\' guardado: el resto, valores iniciales',F=>fijoB(F.recuperarBusqueda()),{texto:"jazz",categoria:"",soloDisponibles:false,orden:"fecha"},a=>a.sesion.setItem("festweb-busqueda",'{"texto":"jazz"}')],
    ['recuperarBusqueda() con "basura" guardado',F=>fijoB(F.recuperarBusqueda()),INICIAL,a=>a.sesion.setItem("festweb-busqueda","basura")],
    ['recuperarBusqueda() con "null" guardado',F=>fijoB(F.recuperarBusqueda()),INICIAL,a=>a.sesion.setItem("festweb-busqueda","null")],
    ['recuperarBusqueda() lee sessionStorage, no localStorage',F=>fijoB(F.recuperarBusqueda()),INICIAL,a=>a.local.setItem("festweb-busqueda",'{"texto":"jazz"}')],
    ['dos llamadas devuelven objetos distintos (copias de BUSQUEDA_INICIAL)',F=>F.recuperarBusqueda()!==F.recuperarBusqueda(),true]
  ]
};
const AYUDA={
  af(l,v){
    if(l.slice(0,4).every(x=>x.ok)&&!l[4].ok)return "La lista recibida ha cambiado: <code>push()</code> y <code>splice()</code> modifican el array original. Devuelve una lista nueva con <code>[...favoritos, id]</code> o <code>filter()</code>.";
    if(!l[2].ok&&l[1].ok)return "Si el id ya está, hay que <b>quitarlo</b>: <code>favoritos.filter((favorito) =&gt; favorito !== id)</code>.";
    return "";
  },
  gf(l,v){
    if(l[0].valor==="3,1")return "Se ha guardado <code>\"3,1\"</code>: <code>localStorage</code> convierte el array con <code>toString()</code>. Usa <code>JSON.stringify(ids)</code>.";
    if(l[0].valor===null)return "No se ha guardado nada con la clave <code>festweb-favoritos</code>. Usa la constante <code>CLAVE_FAVORITOS</code> y <code>localStorage.setItem()</code>.";
    return "";
  },
  rf(l,v){
    if(l[1].ok&&!l[2].ok&&/SyntaxError/.test(l[2].obt))return "Con un texto que no es JSON, <code>JSON.parse()</code> lanza un <code>SyntaxError</code>. Rodea la lectura con <code>try { … } catch { return []; }</code>.";
    if(!l[0].ok&&l[0].valor===null)return "Sin nada guardado, <code>getItem()</code> devuelve <code>null</code> y <code>JSON.parse(null)</code> también: comprueba <code>texto === null</code> al principio y devuelve <code>[]</code>.";
    if(!l[3].ok)return "<code>'{\"id\":1}'</code> es JSON válido, pero no es un array. Compruébalo con <code>Array.isArray(datos)</code>.";
    if(!l[4].ok)return "Quédate solo con los números: <code>datos.filter((id): id is number =&gt; typeof id === \"number\")</code>.";
    return "";
  },
  ve(l,v){
    if(!l[2].ok&&/TypeError/.test(l[2].obt))return "Con <code>null</code> se produce un error: <code>typeof null</code> es <code>\"object\"</code>, así que comprueba también <code>dato === null</code> antes de leer sus propiedades.";
    if(l[0].ok&&!l[1].ok)return "Con <code>precioEntrada: 0</code> no lo da por válido: no compruebes si la propiedad «existe» con su valor (0 es falsy), comprueba su tipo con <code>typeof … === \"number\"</code>.";
    if(!l[5].ok||!l[6].ok)return "Comprueba el <b>tipo</b> de cada propiedad: <code>typeof e.precioEntrada === \"number\"</code>, <code>typeof e.id === \"number\"</code>…";
    return "";
  },
  gv(l,v){ if(typeof l[0].valor==="string"&&/object Object/.test(l[0].valor))return "Se ha guardado <code>[object Object]</code>: convierte los eventos con <code>JSON.stringify()</code>."; return ""; },
  rv(l,v){
    if(l[0].ok&&!l[1].ok)return "Devuelve una <b>copia</b> de los predeterminados (<code>[...predeterminados]</code>): si devuelves el mismo array, al añadir un evento modificarías los datos iniciales.";
    if(!l[3].ok&&/SyntaxError/.test(l[3].obt))return "Con <code>\"{roto\"</code>, <code>JSON.parse()</code> lanza un error: captúralo con <code>try...catch</code>.";
    if(!l[5].ok&&Array.isArray(l[5].valor)&&l[5].valor.length===3)return "Filtra los elementos con tu validador: <code>datos.filter(esEventoValido)</code>.";
    return "";
  },
  gb(l,v){ if(!l[1].ok)return "La búsqueda se guarda en <code>sessionStorage</code>, no en <code>localStorage</code>: solo debe durar lo que la pestaña."; if(!l[0].ok)return "Guarda con <code>sessionStorage.setItem(CLAVE_BUSQUEDA, JSON.stringify(busqueda))</code>."; return ""; },
  rb(l,v){
    if(!l[2].ok&&l[1].ok)return "Si solo se guardó una parte, completa el resto con los valores iniciales: <code>{ ...BUSQUEDA_INICIAL, ...datos }</code>.";
    if(!l[4].ok&&/TypeError/.test(l[4].obt||""))return "<code>JSON.parse(\"null\")</code> devuelve <code>null</code>: compruébalo antes de usarlo como objeto.";
    if(!l[5].ok)return "Lee de <code>sessionStorage</code>, que es donde la guarda <code>guardarBusqueda()</code>.";
    if(l[0].ok&&!l[6].ok)return "Devuelve una copia (<code>{ ...BUSQUEDA_INICIAL }</code>): si devuelves la constante, quien modifique el resultado la estaría modificando.";
    return "";
  }
};

/* pruebas sobre la página */
const BLOQUES=[
 {id:"partida",titulo:"0. Punto de partida",partida:true,intro:"Este laboratorio continúa el proyecto de la A05.02: el buscador usa tus funciones de colecciones y las tarjetas, las de formato de la A05.01. (Paso 2.)"},
 {id:"favoritos",titulo:"1. Favoritos",intro:"Escribe <code>alternarFavorito()</code> en <code>utils/colecciones.ts</code> y la pareja <code>guardarFavoritos()</code> / <code>recuperarFavoritos()</code> en <code>services/almacenamiento.ts</code>. Las pruebas usan un <code>localStorage</code> simulado que empieza vacío en cada caso. (Pasos 3 y 4.)"},
 {id:"json",titulo:"2. JSON y validación",intro:"Responde a las preguntas sobre JSON y escribe <code>esEventoValido()</code>, el predicado de tipo que comprueba si un dato leído es un evento. (Paso 5.)"},
 {id:"eventos",titulo:"3. Eventos",intro:"Escribe <code>guardarEventos()</code> y <code>recuperarEventos()</code>: así los eventos dados de alta sobreviven a la recarga. (Paso 6.)"},
 {id:"sesion",titulo:"4. Búsqueda",intro:"Escribe <code>guardarBusqueda()</code> y <code>recuperarBusqueda()</code>. La búsqueda se guarda en <code>sessionStorage</code>: se conserva al recargar, pero no al abrir una pestaña nueva. (Paso 7.)"},
 {id:"integracion",titulo:"5. Integración",intro:"Conecta el almacenamiento con <code>App.vue</code> y ejecuta las pruebas del paso 10. La página de la izquierda simula FestWeb: tu código es el mismo que el del proyecto, pero el laboratorio no ejecuta Vue. Usa <b>Recargar la página</b> (a la izquierda) para comprobar a mano que los datos se conservan. (Pasos 8 a 10.)"}
];
const RETOS=[
 {id:"af",b:"favoritos",tipo:"editor",t:"alternarFavorito()",esq:ESQ.af,
  req:["Si el id está en la lista, devuelve una lista nueva <b>sin</b> él.","Si no está, devuelve una lista nueva con él <b>al final</b>.","No modifica la lista recibida: es una función pura."],
  pista:"<code>favoritos.includes(id)</code> dice si está. Para quitarlo, <code>filter()</code>; para añadirlo, <code>[...favoritos, id]</code>.",
  chk:chkFuncion("af")},
 {id:"gf",b:"favoritos",tipo:"editor",t:"guardarFavoritos()",esq:ESQ.gf,antes:CONST_TXT.slice(0,1),
  req:["Guarda los ids en <code>localStorage</code> con la clave <code>CLAVE_FAVORITOS</code>.","Los guarda como JSON: <code>[3, 1]</code> → <code>\"[3,1]\"</code>."],
  pista:"Una sola línea: <code>localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify(ids));</code>",
  chk:chkFuncion("gf")},
 {id:"rf",b:"favoritos",tipo:"editor",t:"recuperarFavoritos()",esq:ESQ.rf,antes:CONST_TXT.slice(0,1),
  req:["Sin nada guardado devuelve <code>[]</code>.","Si el texto no es JSON o no es un array, devuelve <code>[]</code> sin lanzar errores.","Devuelve solo los elementos que sean números."],
  pista:"Sigue el modelo del apartado 9.4: <code>getItem()</code>, comprobación de <code>null</code>, <code>try</code> con <code>JSON.parse()</code> y <code>Array.isArray()</code>, y <code>catch</code> que devuelve <code>[]</code>.",
  chk:chkFuncion("rf")},
 {id:"js",b:"json",tipo:"test",t:"Lo que se pierde por el camino",
  req:["Responde a las cuatro preguntas (apartados 8.3 a 8.5 y 9.1)."],
  preguntas:[
   ["Guardas <code>{ nombre: \"Jazz\", fecha: new Date(2027, 6, 10) }</code> con <code>JSON.stringify()</code> y lo lees con <code>JSON.parse()</code>. ¿Qué es <code>fecha</code> al leerlo?",
    ["Un <code>string</code> con la fecha en formato ISO: hay que reconstruir el <code>Date</code>.","Un <code>Date</code>, igual que antes.","<code>undefined</code>: las fechas no se guardan."],0,
    "JSON no tiene tipo fecha. Por eso <code>IEvento</code> guarda la fecha como texto <code>\"AAAA-MM-DD\"</code>, que JSON conserva tal cual."],
   ["Guardas con JSON un objeto de la clase <code>Evento</code> (apartado 8.4) y lo lees con <code>JSON.parse()</code>. ¿Qué obtienes?",
    ["Un objeto plano con sus propiedades, sin los métodos de la clase: hay que reconstruirlo (por ejemplo, con <code>aEvento()</code>).","Un objeto de la clase <code>Evento</code> con todos sus métodos.","Un error: las clases no se pueden convertir a JSON."],0,
    "JSON solo guarda datos. Los métodos viven en la clase y se pierden por el camino."],
   ["¿Por qué el resultado de <code>JSON.parse()</code> se declara como <code>unknown</code>?",
    ["Porque viene de fuera del programa (alguien puede haberlo modificado) y TypeScript obliga a comprobarlo antes de usarlo.","Porque <code>JSON.parse()</code> siempre devuelve un <code>string</code>.","Porque <code>unknown</code> hace que el código sea más rápido."],0,
    "Con <code>any</code> TypeScript dejaría de comprobar; con <code>unknown</code> no permite usar el valor hasta validarlo, por ejemplo con <code>esEventoValido()</code>."],
   ["¿Qué devuelve <code>localStorage.getItem(\"festweb-favoritos\")</code> en la primera visita?",
    ["<code>null</code>","<code>\"[]\"</code>","<code>undefined</code>"],0,
    "Una clave que no existe devuelve <code>null</code>. Por eso <code>recuperarFavoritos()</code> lo comprueba antes de nada."]
  ],
  pista:"Recuerda que JSON solo guarda texto, números, booleanos, <code>null</code>, arrays y objetos planos."},
 {id:"ve",b:"json",tipo:"editor",t:"esEventoValido()",esq:ESQ.ve,
  req:["Devuelve <code>false</code> si el dato no es un objeto o es <code>null</code>.","Devuelve <code>true</code> solo si <code>id</code>, <code>precioEntrada</code>, <code>aforoTotal</code> y <code>entradasVendidas</code> son números y <code>nombre</code>, <code>categoria</code>, <code>localidad</code> y <code>fecha</code> son textos.","Un precio <code>0</code> es válido."],
  pista:"Primero <code>if (typeof dato !== \"object\" || dato === null) return false;</code>. Después, <code>const e = dato as Record&lt;string, unknown&gt;;</code> y devuelve todas las comprobaciones <code>typeof e.id === \"number\"</code>… unidas con <code>&amp;&amp;</code>.",
  chk:chkFuncion("ve")},
 {id:"gv",b:"eventos",tipo:"editor",t:"guardarEventos()",esq:ESQ.gv,antes:CONST_TXT.slice(1,2),
  req:["Guarda los eventos en <code>localStorage</code>, como JSON, con la clave <code>CLAVE_EVENTOS</code>."],
  pista:"Igual que <code>guardarFavoritos()</code>, con otra clave.",
  chk:chkFuncion("gv")},
 {id:"rv",b:"eventos",tipo:"editor",t:"recuperarEventos()",esq:ESQ.rv,antes:CONST_TXT.slice(1,2),
  req:["Sin datos, con JSON no válido o si no es un array: devuelve una <b>copia</b> de <code>predeterminados</code>.","Si es un array, devuelve solo sus elementos que sean eventos válidos (<code>esEventoValido</code>)."],
  pista:"El mismo esquema que <code>recuperarFavoritos()</code>, devolviendo <code>[...predeterminados]</code> en lugar de <code>[]</code> y filtrando con <code>datos.filter(esEventoValido)</code>.",
  chk:chkFuncion("rv")},
 {id:"gb",b:"sesion",tipo:"editor",t:"guardarBusqueda()",esq:ESQ.gb,antes:CONST_TXT.slice(2,3).concat(["export interface EstadoBuscador extends FiltrosCatalogo {","  orden: CriterioOrden;","}"]),
  req:["Guarda la búsqueda como JSON en <code>sessionStorage</code> con la clave <code>CLAVE_BUSQUEDA</code>.","No escribe nada en <code>localStorage</code>."],
  pista:"Como <code>guardarFavoritos()</code>, pero con <code>sessionStorage</code>.",
  chk:chkFuncion("gb")},
 {id:"rb",b:"sesion",tipo:"editor",t:"recuperarBusqueda()",esq:ESQ.rb,antes:CONST_TXT.slice(2,3).concat(["const BUSQUEDA_INICIAL: EstadoBuscador = { texto: \"\", categoria: \"\", soloDisponibles: false, orden: \"fecha\" };"]),
  req:["Lee de <code>sessionStorage</code>.","Sin datos, con JSON no válido o si no es un objeto: devuelve una copia de <code>BUSQUEDA_INICIAL</code>.","Si solo se guardó una parte, el resto toma los valores iniciales."],
  pista:"<code>{ ...BUSQUEDA_INICIAL }</code> es una copia; <code>{ ...BUSQUEDA_INICIAL, ...datos }</code> es la copia completada con lo leído. Para saber si es un objeto: <code>typeof datos === \"object\" &amp;&amp; datos !== null &amp;&amp; !Array.isArray(datos)</code>.",
  chk:chkFuncion("rb")},
 {id:"per",b:"integracion",tipo:"huecos",t:"Conectar el almacenamiento",lineas:LINEAS_PER,anchos:[1,1,1,1,1,1,1],ref:REF_PER,
  req:["Al arrancar, los eventos, los favoritos y la búsqueda se <b>recuperan</b> (con <code>eventosIniciales</code> como predeterminados).","Al pulsar un favorito, la lista se calcula con <code>alternarFavorito()</code> y se <b>guarda</b>.","Cada vez que cambia el buscador, el <code>watch()</code> guarda la búsqueda (los filtros y el orden).","Al dar de alta un evento, se guardan los eventos."],
  pista:"Recuperar al crear el componente, guardar cuando cambia el estado. En <code>&lt;script setup&gt;</code> las referencias se leen con <code>.value</code>. Para la búsqueda, junta los filtros y el orden en un objeto: <code>{ ...filtros.value, orden: orden.value }</code>.",
  casos:()=>CASOS_PER,
  extraError:v=>/\b(favoritos|eventos|filtros|orden)\b(?!\.value|Iniciales|\s*:)/.test(v.slice(3).join(" "))?"<code>favoritos</code>, <code>eventos</code>, <code>filtros</code> y <code>orden</code> son referencias: en <code>&lt;script setup&gt;</code> su valor está en <code>.value</code>.":"",
  extra(l,v){
    if(/localStorage|sessionStorage/.test(v.join(" ")))return "En <code>App.vue</code> no se usa <code>localStorage</code> directamente: llama a las funciones de <code>services/almacenamiento.ts</code>.";
    if(/^\s*alternarFavorito\(\s*id\s*\)\s*$/.test(v[3]))return "<code>alternarFavorito()</code> es pura: recibe la lista actual y el id, <code>alternarFavorito(favoritos.value, id)</code>.";
    if(/\b(favoritos|eventos|filtros|orden)\b(?!\.value|Iniciales|\s*:)/.test(v.slice(3).join(" ")))return "<code>favoritos</code>, <code>eventos</code>, <code>filtros</code> y <code>orden</code> son referencias: en <code>&lt;script setup&gt;</code> su valor está en <code>.value</code>.";
    if(!/orden/.test(v[5]))return "La búsqueda guardada debe incluir también el orden: <code>{ ...filtros.value, orden: orden.value }</code>.";
    return "";
  }},
 {id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 10",
  req:["Se ejecutan las pruebas del paso 10 sobre <b>tu</b> código de todos los retos y sobre las funciones de la A05.01 y la A05.02 de tu punto de partida."],
  pista:"Revisa qué prueba falla y vuelve al bloque correspondiente.",
  casos:()=>CASOS_PER.concat([CASO_COMPLETO])}
];

function programa(o,sobre){
  const t=huecos(o,"per",sobre).map(sinTipos);
  return DATOS+libreria(o,sobre)+VUE_SIM+APP.replace(/@(\d)@/g,(m,k)=>t[+k]);
}
function ayudaBloque(p){return p==="json"||p==="eventos"?htmlDatos("eventosIniciales"):"";}
