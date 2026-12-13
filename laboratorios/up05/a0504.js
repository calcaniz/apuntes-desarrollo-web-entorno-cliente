/* ================= A05.04 · Módulos, depuración y documentación ================= */
const LAB={id:"A05.04",parte:"a0504",titulo:"Laboratorio de calidad",subtitulo:"Módulos, depuración y documentación",KEY:"dwec-a0504-lab-v1",
  necesita:["a0501","a0502","a0503"],cadena:["ff","fp","cd","td","ge","oc","fe","oe","cr","af","gf","rf","ve","gv","rv","gb","rb"],propias:[],
  bloqueFinal:"aceptacion",siguiente:null,ejemploLibre:'calcularResumen(recuperarEventos(eventosIniciales))'};

/* ---------- Módulos ---------- */
const MODULOS=["domain/IEvento.ts","datos/eventosIniciales.ts","utils/formato.ts","utils/colecciones.ts","services/almacenamiento.ts","components/EventoCard.vue","components/CatalogoEventos.vue","App.vue"];
const M=n=>MODULOS.indexOf(n);
const IMPORTS=[
 {desc:"App.vue importa los datos iniciales",acepta:["./datos/eventosIniciales"]},
 {desc:"App.vue importa las funciones de colecciones",acepta:["./utils/colecciones"]},
 {desc:"App.vue importa el servicio de almacenamiento",acepta:["./services/almacenamiento"]},
 {desc:"App.vue importa el componente CatalogoEventos",acepta:["./components/CatalogoEventos.vue"]},
 {desc:"CatalogoEventos.vue importa EventoCard (están en la misma carpeta)",acepta:["./EventoCard.vue"]},
 {desc:"EventoCard.vue importa la interfaz solo como tipo",acepta:["type"]},
 {desc:"EventoCard.vue importa las funciones de formato (otra carpeta)",acepta:["../utils/formato"]},
 {desc:"services/almacenamiento.ts importa la interfaz",acepta:["../domain/IEvento"]},
 {desc:"utils/formato.ts hace pública formatearFecha()",acepta:["export"]}
];
const LINEAS_IMP=[
 '// src/App.vue',
 'import { eventosIniciales } from "'+H+'";',
 'import { filtrarEventos, ordenarEventos, alternarFavorito } from "'+H+'";',
 'import { recuperarEventos, recuperarFavoritos, guardarFavoritos } from "'+H+'";',
 'import CatalogoEventos from "'+H+'";',
 '',
 '// src/components/CatalogoEventos.vue',
 'import EventoCard from "'+H+'";',
 '',
 '// src/components/EventoCard.vue',
 'import '+H+' { IEvento } from "../domain/IEvento";',
 'import { formatearFecha, formatearPrecio, textoDisponibilidad } from "'+H+'";',
 '',
 '// src/services/almacenamiento.ts',
 'import type { IEvento } from "'+H+'";',
 '',
 '// src/utils/formato.ts',
 H+' const formatearFecha = (fecha: string): string => { /* … */ };'
];
const normRuta=s=>String(s||"").trim().replace(/^["'`]|["'`]$/g,"").replace(/\.(ts|js)$/,"");
function chkImports(v){
  const lista=IMPORTS.map((x,i)=>{const ok=x.acepta.includes(normRuta(v[i])); return {desc:(i+1)+". "+x.desc,ok,obt:ok?"":"has escrito «"+v[i]+"»"};});
  const ok=lista.every(x=>x.ok); let ay="";
  if(!ok){
    const malos=lista.map((x,i)=>x.ok?null:normRuta(v[i])).filter(x=>x!==null);
    if(malos.some(m=>/^(src\/|\/|utils|services|components|datos|domain)/.test(m)))ay="Las rutas de tus propios módulos son <b>relativas al archivo que importa</b> y empiezan por <code>./</code> (misma carpeta) o <code>../</code> (carpeta superior).";
    else if((!lista[3].ok&&/CatalogoEventos$/.test(normRuta(v[3])))||(!lista[4].ok&&/EventoCard$/.test(normRuta(v[4]))))ay="Los componentes se importan con su extensión: <code>.vue</code>. Solo se puede omitir la de los módulos <code>.ts</code>.";
    else if(!lista[6].ok&&/^\.\/utils/.test(normRuta(v[6])))ay="<code>EventoCard.vue</code> está en <code>src/components/</code>: para llegar a <code>src/utils/</code> hay que subir un nivel con <code>../</code>.";
    else if(!lista[5].ok)ay="<code>IEvento</code> es una interfaz: solo existe en TypeScript. Se importa con <code>import type</code> (apartado 10.5).";
    else if(!lista[8].ok)ay="Lo que no se exporta es privado del módulo: añade la palabra que lo hace público.";
  }
  return {ok,html:(ok?"Correcto: todas las rutas llevan a su módulo.":"Hay rutas que no llevan al módulo correcto.")+(ay?"<p>"+ay+"</p>":"")+tablaCasos(lista)};
}
const ARBOL=["src/","├── main.ts","├── App.vue","├── components/","│   ├── EventoCard.vue","│   └── CatalogoEventos.vue","├── domain/","│   └── IEvento.ts","├── datos/","│   └── eventosIniciales.ts","├── utils/","│   ├── formato.ts","│   └── colecciones.ts","└── services/","    └── almacenamiento.ts"];
function htmlEstructura(){
  return '<details class="ayuda" open><summary>📘 La estructura de FestWeb (apartado 10.2)</summary><div class="codigo">'+ARBOL.map(l=>'<span class="l">'+esc(l)+'</span>').join("")+'</div>'+
    '<p><code>utils</code>: funciones puras · <code>services</code>: almacenamiento · <code>components</code>: muestran una parte de la interfaz y emiten eventos · <code>App.vue</code>: guarda el estado y conecta las piezas · <code>main.ts</code>: crea la aplicación.</p></details>';
}

/* ---------- Depuración: funciones con un fallo ---------- */
const BUGS={
 b1:{nombre:"calcularPrecioMedio",cab:"export const calcularPrecioMedio = (eventos: readonly IEvento[]): number => {",js:"const calcularPrecioMedio = (eventos) => {",
  mal:'const suma = eventos\n  .map((evento) => evento.precioEntrada)\n  .reduce((total, precio) => total + precio);\n\nreturn suma / eventos.length;',
  ref:'if (eventos.length === 0) {\n  return 0;\n}\n\nconst suma = eventos\n  .map((evento) => evento.precioEntrada)\n  .reduce((total, precio) => total + precio, 0);\n\nreturn suma / eventos.length;',
  sintoma:"Al buscar «zzz», el catálogo deja de actualizarse y la consola muestra:<br><code>[Vue warn]: Unhandled error during execution of render function<br>Uncaught TypeError: Reduce of empty array with no initial value<br>&nbsp;&nbsp;at Array.reduce (&lt;anonymous&gt;)<br>&nbsp;&nbsp;at calcularPrecioMedio (colecciones.ts:58:6)<br>&nbsp;&nbsp;at ComputedRefImpl.fn (CatalogoEventos.vue:24:23)</code>",
  pista:"Lee la traza de arriba abajo (apartado 11.3): el error se produce dentro de <code>reduce()</code>, llamado desde <code>calcularPrecioMedio()</code>, que a su vez llama el <code>computed()</code> del resumen de <code>CatalogoEventos.vue</code>, cuando la lista está vacía. Dale un valor inicial (<code>0</code>) y decide qué precio medio tiene una lista sin eventos.",
  ayuda(l){ if(!l[1].ok&&/TypeError/.test(l[1].obt))return "Sigue fallando con la lista vacía: <code>reduce()</code> necesita un valor inicial como segundo argumento."; if(!l[1].ok&&l[1].valor!==0)return "Con la lista vacía obtienes <code>"+esc(l[1].obt)+"</code> (0 / 0). Devuelve 0 en ese caso."; return ""; }},
 b2:{nombre:"aplicarDescuento",cab:"export const aplicarDescuento = (precio: number, descuento?: number): number => {",js:"const aplicarDescuento = (precio, descuento) => {",
  mal:'const porcentaje = descuento || 10;   // 10 % si no se indica\n\nreturn precio - (precio * porcentaje) / 100;',
  ref:'const porcentaje = descuento ?? 10;   // 10 % si no se indica\n\nreturn precio - (precio * porcentaje) / 100;',
  sintoma:"Los eventos que tienen <code>descuento: 0</code> (sin rebaja) aparecen rebajados un 10 %.",
  pista:"<code>0 || 10</code> vale 10, porque 0 es <i>falsy</i>. ¿Qué operador solo sustituye <code>undefined</code> y <code>null</code>? (Apartado 11.6.)",
  ayuda(l){ return l[0].ok&&!l[2].ok?"Con <code>descuento</code> 0 sigue aplicando el 10 %: cambia <code>||</code> por <code>??</code>.":""; }},
 b3:{nombre:"buscarEvento",cab:"export const buscarEvento = (eventos: readonly IEvento[], idTexto: string): IEvento | undefined => {",js:"const buscarEvento = (eventos, idTexto) => {",
  mal:'return eventos.find((evento) => evento.id === idTexto);',
  ref:'const id = Number(idTexto);\n\nreturn eventos.find((evento) => evento.id === id);',
  sintoma:"Al abrir FestWeb con la dirección <code>?evento=4</code>, que debería destacar el Jazz al Port, el mensaje dice «No se ha podido identificar el evento». <code>npm run type-check</code> avisa:<br><code>error TS2367: This comparison appears to be unintentional because the types 'number' and 'string' have no overlap.</code>",
  pista:"<code>new URLSearchParams(location.search).get(\"evento\")</code> devuelve siempre un texto y <code>evento.id</code> es un número: <code>4 === \"4\"</code> es <code>false</code>. Convierte el texto con <code>Number()</code>.",
  prohibido:/[^=!<>]==[^=]|!=[^=]/,msgProhibido:"No uses <code>==</code>: compara con <code>===</code> después de convertir el texto con <code>Number()</code>. TypeScript también rechaza <code>==</code> entre un <code>number</code> y un <code>string</code>.",
  ayuda(l){ return !l[0].ok?"Sigue sin encontrar el evento: convierte <code>idTexto</code> a número antes de comparar.":""; }},
 b4:{nombre:"eventosMasBaratos",cab:"export const eventosMasBaratos = (eventos: IEvento[], cantidad: number): IEvento[] => {",js:"const eventosMasBaratos = (eventos, cantidad) => {",
  mal:'return eventos\n  .sort((a, b) => a.precioEntrada - b.precioEntrada)\n  .slice(0, cantidad);',
  ref:'return [...eventos]\n  .sort((a, b) => a.precioEntrada - b.precioEntrada)\n  .slice(0, cantidad);',
  sintoma:"Desde que la portada muestra «Los 3 más baratos», <code>console.table(eventos.value)</code> muestra la lista de eventos de <code>App.vue</code> ordenada por precio, y al dar de alta un evento se guarda en ese orden.",
  pista:"<code>sort()</code> ordena el propio array que recibe, que es la lista del estado de la aplicación. Ordena una copia (apartado 11.6).",
  ayuda(l){ return l[0].ok&&!l[2].ok?"Devuelve los más baratos, pero la lista original ha cambiado de orden: copia el array antes de ordenarlo.":""; }}
};
const E_ORIG=()=>E.map(e=>Object.assign({},e));
const CASOS={
  b1:[
    ['calcularPrecioMedio(eventos) con los 8 eventos (redondeado)',f=>Math.round(f(E)*100)/100,21.74],
    ['calcularPrecioMedio([])',f=>f([]),0],
    ['calcularPrecioMedio([Festival Mediterránea, Nits al Castell])',f=>f([E[0],E[2]]),17.5]
  ],
  b2:[
    ['aplicarDescuento(40)',f=>f(40),36],
    ['aplicarDescuento(40, 25)',f=>f(40,25),30],
    ['aplicarDescuento(40, 0)',f=>f(40,0),40],
    ['aplicarDescuento(0, 50)',f=>f(0,50),0]
  ],
  b3:[
    ['buscarEvento(eventos, "4")?.nombre',f=>{const r=f(E,"4"); return r&&r.nombre;},"Jazz al Port"],
    ['buscarEvento(eventos, "1")?.nombre',f=>{const r=f(E,"1"); return r&&r.nombre;},"Festival Mediterránea"],
    ['buscarEvento(eventos, "99")',f=>f(E,"99"),undefined]
  ],
  b4:[
    ['eventosMasBaratos(eventos, 3) (nombres)',f=>nom(f(E_ORIG(),3)),["Nits al Castell","Teatre al Carrer","Carrera Nocturna del Turia"]],
    ['eventosMasBaratos(eventos, 0)',f=>f(E_ORIG(),0),[]],
    ['después de eventosMasBaratos(lista, 3), lista conserva su orden',f=>{const l=E_ORIG(); f(l,3); return nom(l);},ORIGINAL]
  ]
};
function funcionAislada(o,id,v){
  const b=BUGS[id];
  return new (win().Function)("localStorage","sessionStorage",'"use strict";\n'+libreria(o)+b.js+"\n"+sinTipos(v)+"\n};\nreturn "+b.nombre+";")(ALM.local,ALM.sesion);
}
function chkBug(id){
  return function(v){
    const b=BUGS[id];
    if(b.prohibido&&b.prohibido.test(v.replace(/\/\/.*$/gm,"")))return {ok:false,html:b.msgProhibido};
    let f; try{f=funcionAislada(cargar(),id,v);}catch(e){return {ok:false,html:mensajeError(e)};}
    const lista=CASOS[id].map(([desc,llamar,esp])=>{let obt,err=null; try{obt=llamar(f);}catch(e){err=e;}
      return {desc:desc+" → "+describir(esp),ok:!err&&iguales(obt,esp),obt:err?err.name+": "+err.message:describir(obt),valor:obt,err};});
    const ok=lista.every(x=>x.ok), ay=ok?"":b.ayuda(lista);
    return {ok,html:(ok?"Correcto: el fallo está corregido.":"Todavía no se comporta como debe.")+(ay?"<p>"+ay+"</p>":"")+tablaCasos(lista)};
  };
}

/* ---------- Documentación ---------- */
function chkDoc(params){
  return function(v){
    const t=v.trim(), lista=[], add=(desc,ok,obt)=>lista.push({desc,ok,obt:ok?"":(obt||"")});
    add("Es un bloque TSDoc: empieza por /** y termina con */",/^\/\*\*/.test(t)&&/\*\/$/.test(t)&&!/^\/\*\*\//.test(t));
    const ls=t.replace(/^\/\*\*/,"").replace(/\*\/$/,"").split("\n").map(l=>l.replace(/^\s*\*\s?/,"").trim()).filter(Boolean);
    const primeraEt=ls.findIndex(l=>l.startsWith("@")), antes=primeraEt<0?ls:ls.slice(0,primeraEt);
    const desc=antes[0]||"";
    add("Empieza por una frase que explica qué hace la función (al menos 4 palabras)",desc.split(/\s+/).length>=4,desc?"primera línea: «"+desc+"»":"no hay descripción antes de las etiquetas");
    params.forEach(p=>add("Documenta el parámetro «"+p+"» con @param "+p+" y una descripción",ls.some(l=>new RegExp("^@param\\s+"+p+"\\s+(-\\s+)?\\S+\\s+\\S+").test(l))));
    const sobran=ls.map(l=>(l.match(/^@param\s+(\w+)/)||[])[1]).filter(x=>x&&!params.includes(x));
    add("Solo documenta parámetros que existen",sobran.length===0,"no existe: "+sobran.join(", "));
    add("Explica lo que devuelve con @returns y una descripción",ls.some(l=>/^@returns?\s+\S+\s+\S+/.test(l)));
    const ok=lista.every(x=>x.ok);
    return {ok,html:(ok?"Correcto: el bloque TSDoc está completo. En el editor, esta documentación aparecerá al escribir la llamada a la función.":"Al bloque TSDoc todavía le falta algo.")+tablaCasos(lista)};
  };
}
const DOC_CR='/**\n * Calcula el resumen de una lista de eventos para mostrarlo bajo el buscador.\n *\n * @param eventos Eventos que se resumen, normalmente los que han pasado los filtros.\n * @returns El número de eventos, las entradas disponibles entre todos y el precio medio (0 si la lista está vacía).\n */';
const DOC_AF='/**\n * Añade un evento a los favoritos o lo quita si ya estaba.\n *\n * No modifica la lista recibida.\n *\n * @param favoritos Identificadores de los eventos favoritos actuales.\n * @param id Identificador del evento que se marca o se desmarca.\n * @returns Una lista nueva de favoritos.\n *\n * @example\n * alternarFavorito([1, 3], 3); // [1]\n */';

/* ---------- Aceptación ---------- */
const CASOS_FIN=()=>CASOS_BUS.concat(CASOS_PER,[CASO_COMPLETO]);

const BLOQUES=[
 {id:"partida",titulo:"0. Punto de partida",partida:true,intro:"Este laboratorio reúne el proyecto de toda la unidad: las funciones de la A05.01, la A05.02 y la A05.03. Las pruebas de aceptación del final se ejecutan sobre ellas. (Paso 2.)"},
 {id:"modulos",titulo:"1. Módulos",intro:"Decide en qué módulo va cada pieza, escribe las rutas de los <code>import</code> y responde a las preguntas sobre dependencias. (Pasos 3 y 4.)"},
 {id:"depuracion",titulo:"2. Depuración",intro:"Cada función tiene un fallo que ya ha aparecido en la unidad. Lee el síntoma, localiza la causa y corrige el cuerpo. Las pruebas comprueban el comportamiento corregido. (Pasos 5 y 6.)"},
 {id:"documentacion",titulo:"3. Documentación",intro:"Escribe los bloques TSDoc de dos funciones públicas y decide qué comentarios aportan. (Paso 7.)"},
 {id:"aceptacion",titulo:"4. Aceptación",intro:"Pruebas de aceptación de FestWeb completo: buscador, favoritos y persistencia, con <b>tus</b> funciones de las tres actividades anteriores. (Paso 8.)"}
];
const RETOS=[
 {id:"mod",b:"modulos",tipo:"clasificar",t:"Cada pieza en su módulo",
  req:["Elige el módulo de cada pieza según su responsabilidad (apartado 10.2)."],
  opciones:MODULOS,
  items:[
   ["<code>interface IEvento</code>",M("domain/IEvento.ts")],
   ["<code>const eventosIniciales: IEvento[]</code>",M("datos/eventosIniciales.ts")],
   ["<code>formatearPrecio()</code>",M("utils/formato.ts")],
   ["<code>textoDisponibilidad()</code>",M("utils/formato.ts")],
   ["<code>ordenarEventos()</code>",M("utils/colecciones.ts")],
   ["<code>alternarFavorito()</code>",M("utils/colecciones.ts")],
   ["<code>recuperarEventos()</code>",M("services/almacenamiento.ts")],
   ["<code>const CLAVE_BUSQUEDA = \"festweb-busqueda\"</code> (no se exporta)",M("services/almacenamiento.ts")],
   ["La plantilla de una tarjeta (<code>&lt;article class=\"evento\"&gt;</code>) con su botón «Inscribirme»",M("components/EventoCard.vue")],
   ["El resumen del catálogo y el <code>v-for</code> que genera las tarjetas",M("components/CatalogoEventos.vue")],
   ["<code>const favoritos = ref(recuperarFavoritos());</code> y el <code>watch()</code> de la búsqueda",M("App.vue")]
  ],
  pista:"Pregúntate qué toca cada pieza: solo datos (<code>utils</code>), el almacenamiento (<code>services</code>), una parte de la interfaz (<code>components</code>) o el estado de toda la aplicación (<code>App.vue</code>). Las constantes privadas viven junto a las funciones que las usan."},
 {id:"imp",b:"modulos",tipo:"huecos",sinPagina:true,t:"Las rutas de los import",lineas:LINEAS_IMP,anchos:[1,1,1,1,1,0,1,1,0],ref:["./datos/eventosIniciales","./utils/colecciones","./services/almacenamiento","./components/CatalogoEventos.vue","./EventoCard.vue","type","../utils/formato","../domain/IEvento","export"],
  req:["Rutas relativas al archivo que importa, sin la extensión <code>.ts</code> pero con la extensión <code>.vue</code> de los componentes.","<code>./</code> para la misma carpeta y <code>../</code> para subir un nivel.","La interfaz se importa solo como tipo, y lo que se importa tiene que estar exportado."],
  pista:"Sitúate en la carpeta del archivo que importa. Desde <code>src/App.vue</code>: <code>./utils/…</code> y <code>./components/….vue</code>. Desde <code>src/components/EventoCard.vue</code>: los otros componentes están al lado y <code>../utils/…</code> una carpeta más arriba.",
  chk:chkImports},
 {id:"dep",b:"modulos",tipo:"test",t:"Dependencias entre módulos",
  req:["Responde a las cinco preguntas (apartados 10.3 a 10.8)."],
  preguntas:[
   ["¿Qué módulo puede importar a casi todos los demás sin crear problemas?",["<code>App.vue</code>","<code>utils/formato.ts</code>","<code>domain/IEvento.ts</code>"],0,
    "<code>App.vue</code> está en la cima (<code>main.ts</code> solo la monta): coordina las piezas y solo la importa <code>main.ts</code>. Las dependencias van de arriba abajo: <code>App.vue</code> → <code>components</code> y <code>services</code> → <code>utils</code> → <code>domain</code>."],
   ["<code>utils/formato.ts</code> necesita que un mensaje aparezca en la página. ¿Qué es mejor?",["Que la función devuelva el texto y sea un componente quien lo muestre en su plantilla.","Usar <code>document.querySelector()</code> dentro de <code>formato.ts</code>.","Importar <code>App.vue</code> desde <code>formato.ts</code>."],0,
    "Las funciones de <code>utils</code> son puras: no tocan la página. Así se pueden probar sin navegador, como en los laboratorios."],
   ["<code>App.vue</code> y <code>CatalogoEventos.vue</code> importan algo de <code>utils/colecciones.ts</code>. ¿Cuántas veces se ejecuta el código de <code>colecciones.ts</code>?",["Una sola vez: los módulos se evalúan una vez y todos comparten el mismo resultado.","Dos veces, una por cada <code>import</code>.","Ninguna hasta que se llama a una de sus funciones."],0,
    "Por eso una constante o una variable de un módulo es la misma para todos los que lo importan (apartado 10.6)."],
   ["<code>colecciones.ts</code> importa <code>CatalogoEventos.vue</code>, y <code>CatalogoEventos.vue</code> importa <code>calcularResumen</code> de <code>colecciones.ts</code>. ¿Qué problema hay?",["Una dependencia circular: una función pura de <code>utils</code> no debería depender de la interfaz.","Ninguno: los <code>import</code> pueden ir en cualquier dirección.","Que no se pueden importar funciones con el mismo nombre."],0,
    "Las dependencias circulares hacen que el orden de evaluación importe y aparezcan valores <code>undefined</code> inesperados. La solución es que solo <code>CatalogoEventos.vue</code> importe a <code>colecciones.ts</code>."],
   ["¿Por qué las utilidades usan exportaciones con nombre y no <code>export default</code>?",["El nombre es el mismo en todos los archivos, el editor lo autocompleta y un módulo puede exportar varias funciones.","Porque <code>export default</code> no funciona con funciones flecha.","Porque las exportaciones con nombre se ejecutan más rápido."],0,
    "Con <code>export default</code>, cada archivo que importa puede darle un nombre distinto, y solo hay una por módulo. Los componentes <code>.vue</code> son la excepción: el componente es la exportación predeterminada de su archivo."]
  ],
  pista:"Piensa en la dirección de las dependencias del apartado 10.7: de quien coordina hacia quien no depende de nadie."},
 {id:"b1",b:"depuracion",tipo:"editor",sinPagina:true,t:"calcularPrecioMedio()",cab:BUGS.b1.cab,esq:BUGS.b1.mal,ref:BUGS.b1.ref,texto:'<span class="sintoma">🐞 '+BUGS.b1.sintoma+'</span>',
  req:["Con la lista vacía devuelve <code>0</code> sin lanzar errores.","Con eventos, devuelve la media de <code>precioEntrada</code>."],pista:BUGS.b1.pista,chk:chkBug("b1")},
 {id:"b2",b:"depuracion",tipo:"editor",sinPagina:true,t:"aplicarDescuento()",cab:BUGS.b2.cab,esq:BUGS.b2.mal,ref:BUGS.b2.ref,texto:'<span class="sintoma">🐞 '+BUGS.b2.sintoma+'</span>',
  req:["Sin descuento indicado, aplica un 10 %.","Con <code>descuento</code> 0, el precio no cambia."],pista:BUGS.b2.pista,chk:chkBug("b2")},
 {id:"b3",b:"depuracion",tipo:"editor",sinPagina:true,t:"buscarEvento()",cab:BUGS.b3.cab,esq:BUGS.b3.mal,ref:BUGS.b3.ref,texto:'<span class="sintoma">🐞 '+BUGS.b3.sintoma+'</span>',
  req:["Encuentra el evento cuyo <code>id</code> coincide con el texto recibido.","Devuelve <code>undefined</code> si no existe.","Compara con <code>===</code>."],pista:BUGS.b3.pista,chk:chkBug("b3")},
 {id:"b4",b:"depuracion",tipo:"editor",sinPagina:true,t:"eventosMasBaratos()",cab:BUGS.b4.cab,esq:BUGS.b4.mal,ref:BUGS.b4.ref,texto:'<span class="sintoma">🐞 '+BUGS.b4.sintoma+'</span>',
  req:["Devuelve los <code>cantidad</code> eventos más baratos.","No cambia el orden de la lista recibida."],pista:BUGS.b4.pista,chk:chkBug("b4")},
 {id:"doc1",b:"documentacion",tipo:"texto",t:"TSDoc de calcularResumen()",alto:150,ref:DOC_CR,esq:"/**\n * \n */",
  despues:["export const calcularResumen = (eventos: readonly IEvento[]): ResumenCatalogo => {","  // …","};"],
  req:["Bloque <code>/** … */</code> justo antes de la función.","Primera línea: qué hace, empezando por un verbo.","<code>@param eventos</code> con su descripción.","<code>@returns</code> con lo que devuelve, incluido el caso de la lista vacía."],
  pista:"Sigue el modelo de <code>filtrarEventos()</code> del apartado 11.8. No repitas los tipos: ya están en la firma.",chk:chkDoc(["eventos"])},
 {id:"doc2",b:"documentacion",tipo:"texto",t:"TSDoc de alternarFavorito()",alto:190,ref:DOC_AF,esq:"/**\n * \n */",
  despues:["export const alternarFavorito = (favoritos: readonly number[], id: number): number[] => {","  // …","};"],
  req:["Primera línea: qué hace.","Un <code>@param</code> por cada parámetro, con su mismo nombre.","<code>@returns</code>; <code>@example</code> es opcional."],
  pista:"Dos parámetros, dos <code>@param</code>: <code>favoritos</code> e <code>id</code>. Merece la pena decir que la lista recibida no se modifica.",chk:chkDoc(["favoritos","id"])},
 {id:"com",b:"documentacion",tipo:"clasificar",t:"¿Qué comentarios aportan?",
  req:["Clasifica cada comentario (apartado 11.7)."],
  opciones:["Útil: explica algo que el código no dice","Sobra: repite lo que dice el código","Sobra: es código comentado","Mejor como bloque TSDoc"],
  items:[
   ["<code>// Se ordena una copia para no alterar el orden del catálogo.</code>",0],
   ["<code>// Suma uno al contador.</code> encima de <code>contador++;</code>",1],
   ["<code>// typeof null es \"object\": hay que descartarlo aparte.</code>",0],
   ["<code>// const total = eventos.length * 2;</code>",2],
   ["<code>// Esta función filtra los eventos.</code> encima de <code>export const filtrarEventos = …</code>",3],
   ["<code>// Recorre los eventos.</code> encima de <code>eventos.forEach(…)</code>",1],
   ["<code>// sessionStorage: la búsqueda no debe sobrevivir a la pestaña.</code>",0]
  ],
  pista:"Un comentario útil responde a «¿por qué?». Si solo repite el «qué», sobra; si describe una función exportada, su sitio es un bloque TSDoc."},
 {id:"fin",b:"aceptacion",tipo:"auto",t:"Pruebas de aceptación",
  explica:"Se ejecuta FestWeb completo (buscador, favoritos y persistencia) con <b>tus</b> funciones de la A05.01, la A05.02 y la A05.03, según tu punto de partida. Las funciones que hayas tomado de la versión del profesorado constan en el informe.",
  req:["Las pruebas del buscador de la A05.02 y las de persistencia de la A05.03, sobre el proyecto completo (en la página simulada de FestWeb)."],
  pista:"Si falla una prueba, el nombre indica a qué actividad pertenece: corrige la función en su laboratorio, descarga de nuevo el archivo del proyecto y vuelve a cargarlo aquí.",
  casos:CASOS_FIN}
];

function programa(o,sobre){
  return DATOS+libreria(o,sobre)+VUE_SIM+APP.replace(/@(\d)@/g,(m,k)=>sinTipos(REF_PER[+k]));
}
function ayudaBloque(p){return p==="modulos"?htmlEstructura():"";}
