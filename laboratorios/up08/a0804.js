/* ================= A08.04 · Tres facetas y varios navegadores ================= */
const LAB={id:"A08.04",parte:"a0804",unidad:"UP08",titulo:"Laboratorio de facetas y navegadores",subtitulo:"Tres facetas y varios navegadores",KEY:"dwec-a0804-lab-v1",
  necesita:["a0803"],cadena:["be","pc","up","pp","ru","ca","ti","fa","cs","ap","cv"],propias:["tk","tr","di"],bloqueFinal:"integracion",siguiente:"",ejemploLibre:'"closedBy" in HTMLDialogElement.prototype'};
const MONTAJE={fijos:{EventoView:"EventoView4",AltaView:"AltaView3",NoEncontradaView:"NoEncontradaView",EstadoCarga:"EstadoCarga",FormularioEvento:"FormularioEvento"},
  antes:ROUTER+"const pinia = createPinia();\n{ const hoja = document.createElement(\"style\"); hoja.textContent = estilos; document.body.append(hoja); }\n",usar:["pinia","router"]};
programa=montar8(MONTAJE); const prueba=montarPrueba({fijos:MONTAJE.fijos});

/* ----- navegador simulado: con o sin closedBy y transiciones; reducir: la persona ha pedido menos movimiento ----- */
let originales=null;
function navegador(con,reducir,env){
  const W=win(), D=doc(), P=W.HTMLDialogElement.prototype;
  if(!originales)originales={cb:Object.getOwnPropertyDescriptor(P,"closedBy"),vt:Object.getOwnPropertyDescriptor(W.Document.prototype,"startViewTransition"),mm:W.matchMedia};
  delete P.closedBy; delete W.Document.prototype.startViewTransition; delete D.startViewTransition; W.matchMedia=originales.mm;
  if(con===null){ if(originales.cb)Object.defineProperty(P,"closedBy",originales.cb); if(originales.vt)Object.defineProperty(W.Document.prototype,"startViewTransition",originales.vt); return; }
  if(con){
    Object.defineProperty(P,"closedBy",originales.cb||{configurable:true,get(){return this.getAttribute("closedby")||"closerequest";},set(v){this.setAttribute("closedby",v);}});
    Object.defineProperty(W.Document.prototype,"startViewTransition",{configurable:true,writable:true,value:function(f){if(this!==D)throw new W.TypeError("Illegal invocation"); if(env)env.trans=(env.trans||0)+1; W.__trans=(W.__trans||0)+1; const p=W.Promise.resolve().then(f); return {updateCallbackDone:p,ready:p,finished:p};}});
  }
  W.matchMedia=q=>/reduced-motion/.test(q)?{matches:!!reducir,media:q,addEventListener(){}}:originales.mm.call(W,q);
}
const modoNav=()=>{const s=$("selNav"); navegador(s&&s.value==="sin"?false:null);};
$("selNav").addEventListener("change",()=>{modoNav(); ejecutar(ULTIMO_PROGRAMA());});
const conNavegador=chk=>async v=>{try{return await chk(v);}finally{modoNav();}};

/* ----- estilos: se leen con CSSStyleSheet, sin aplicarlos ----- */
const VARS=["--color-texto","--color-superficie","--color-acento","--color-sobre-acento"];
function leerCss(v){
  const h=new (win().CSSStyleSheet)(); h.replaceSync(v);
  const r={claro:{},oscuro:{},reglas:{},esquema:""};
  const vars=(st,d)=>{for(const p of st)if(p.startsWith("--"))d[p]=st.getPropertyValue(p).trim();};
  for(const x of h.cssRules){
    if(x.selectorText===":root"){vars(x.style,r.claro); r.esquema=x.style.getPropertyValue("color-scheme");}
    else if(x.media&&/prefers-color-scheme:\s*dark/.test(x.media.mediaText))for(const y of x.cssRules){if(y.selectorText===":root")vars(y.style,r.oscuro); else r.otras=(r.otras||0)+1;}
    else if(x.selectorText)r.reglas[x.selectorText]=Object.assign(r.reglas[x.selectorText]||{},{fondo:x.style.getPropertyValue("background-color")||x.style.getPropertyValue("background")||"",texto:x.style.getPropertyValue("color")});
  }
  return r;
}
function rgb(c){const e=doc().createElement("i"); e.style.color=c; doc().body.append(e); const m=win().getComputedStyle(e).color.match(/[\d.]+/g); e.remove(); return e.style.color&&m?m.slice(0,3).map(Number):null;}
function contraste(a,b){const l=c=>{const x=rgb(c); if(!x)return null; const [r,g,z]=x.map(v=>{v/=255; return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);}); return .2126*r+.7152*g+.0722*z;}; const p=l(a), q=l(b); return p===null||q===null?0:(Math.max(p,q)+.05)/(Math.min(p,q)+.05);}
const CASOS_TK=[
 {desc:":root define las cuatro variables",ver:r=>{const f=VARS.filter(x=>!r.claro[x]); return {ok:!f.length,obt:"faltan "+f.join(", ")};}},
 {desc:"Indica al navegador que hay tema claro y oscuro: color-scheme: light dark",ver:r=>({ok:/light/.test(r.esquema)&&/dark/.test(r.esquema),obt:r.esquema?"color-scheme: "+r.esquema:"no aparece color-scheme en :root"})},
 {desc:"El tema oscuro solo cambia las variables",ver:r=>{const f=VARS.filter(x=>!r.oscuro[x]); return {ok:!f.length&&!r.otras,obt:f.length?"en el tema oscuro faltan "+f.join(", "):"en @media hay reglas que no son :root"};}},
 {desc:".evento y .boton-consulta toman los colores de las variables",ver:r=>{const s=[".evento",".boton-consulta"], m=s.filter(x=>!r.reglas[x]||!/var\(/.test(r.reglas[x].fondo)||!/var\(/.test(r.reglas[x].texto)); return {ok:!m.length,obt:"no usa variables en el fondo y en el texto: "+m.join(", ")};}},
 ...[["claro","tema claro"],["oscuro","tema oscuro"]].map(([k,t])=>({desc:"En el "+t+", el contraste es de 4,5 o más",ver:r=>{const v=Object.assign({},r.claro,r[k]), a=contraste(v[VARS[0]]||"",v[VARS[1]]||""), b=contraste(v[VARS[2]]||"",v[VARS[3]]||""), d=n=>n.toFixed(1).replace(".",","); return {ok:a>=4.5&&b>=4.5,obt:"texto sobre superficie: "+d(a)+" · texto del botón sobre acento: "+d(b)};}}))
];
const chkCss=v=>{let r; try{r=leerCss(v);}catch(e){return {ok:false,html:mensajeError(e)};} const l=CASOS_TK.map(c=>Object.assign({desc:c.desc},c.ver(r))), ok=l.every(x=>x.ok);
  return {ok,html:(ok?"Correcto: un solo juego de variables sirve para los dos temas.":"Todavía no supera todas las pruebas.")+tablaCasos(l)};};

const llamarTr=(con,red)=>(F,env)=>{navegador(con,red,env); env.c=0; F.conTransicion(()=>{env.c++;}); return retardo8(env,50);};
const retardo8=(env,ms)=>new Promise(r=>env.poner(r,ms,[],false));
const verTr=(t)=>(r,env)=>({ok:r.estado==="cumplida"&&env.c===1&&(env.trans||0)===t,obt:r.estado==="lanza"?describirRes(r):"el cambio se ha aplicado "+env.c+(env.c===1?" vez":" veces")+", "+(env.trans?"con":"sin")+" transición"});
CASOS_AS.tr=[
 {desc:"Con transiciones disponibles: el cambio se aplica una vez, dentro de la transición",llamar:llamarTr(true,false),ver:verTr(1)},
 {desc:"Sin startViewTransition: el cambio se aplica igualmente, una vez",llamar:llamarTr(false,false),ver:verTr(0)},
 {desc:"Si la persona ha pedido menos movimiento: sin transición",llamar:llamarTr(true,true),ver:verTr(0)}
];
AYUDA_AS.tr=(l,v)=>{
 if(/navigator\.userAgent/.test(v))return "No preguntes qué navegador es: pregunta si tiene la función.";
 if(!l[1].ok&&l[0].ok)return "En un navegador antiguo, <code>document.startViewTransition</code> es <code>undefined</code>. Compruébalo con <code>typeof</code> y, si no existe, llama a <code>cambio()</code> y termina con <code>return</code>.";
 if(l[0].ok&&!l[2].ok)return "Consulta la preferencia: <code>window.matchMedia(\"(prefers-reduced-motion: reduce)\").matches</code>.";
 return "";
};
const APP_DLG='<script setup lang="ts">\nconst d = useTemplateRef("d");\nfunction abrir() { activarCierreExterno(d.value); d.value.showModal(); }\n</'+'script>\n<template>\n  <button @click="abrir">Abrir</button>\n  <dialog ref="d"><p id="dentro">Contenido del diálogo</p></dialog>\n</template>';
const dlg=()=>qs("dialog"), clicEn=(el,x,y)=>{el.dispatchEvent(new (win().MouseEvent)("click",{bubbles:true,cancelable:true,clientX:x,clientY:y}));};
const abierto=v=>()=>({ok:!!dlg()&&dlg().open===v,obt:!dlg()?"no hay ningún diálogo":v?"el diálogo se ha cerrado":"el diálogo sigue abierto"});
const clicFuera=()=>{if(!dlg())return {ok:false,obt:"no hay ningún diálogo"}; const c=dlg().getBoundingClientRect(); clicEn(dlg(),Math.max(1,c.left-20),Math.max(1,c.top-20));};
const clicBorde=()=>{const c=dlg().getBoundingClientRect(); clicEn(dlg(),c.left+4,c.top+4);};
const CASOS_DI=[
 {desc:"Con closedBy: le asigna el valor \"any\" y el navegador se ocupa del resto",app:APP_DLG,preparar:()=>navegador(true),pasos:[[10,pinchar("Abrir")],[20,()=>({ok:dlg().closedBy==="any",obt:"closedBy vale «"+dlg().closedBy+"»"})]]},
 {desc:"Sin closedBy: un clic fuera cierra el diálogo",app:APP_DLG,preparar:()=>navegador(false),pasos:[[10,pinchar("Abrir")],[20,abierto(true)],[30,clicFuera],[40,abierto(false)]]},
 {desc:"Sin closedBy: un clic en el contenido no lo cierra",app:APP_DLG,preparar:()=>navegador(false),pasos:[[10,pinchar("Abrir")],[20,()=>{const c=qs("#dentro").getBoundingClientRect(); clicEn(qs("#dentro"),c.left+3,c.top+3);}],[30,abierto(true)]]},
 {desc:"Sin closedBy: un clic en el margen interior (padding) tampoco",app:APP_DLG,preparar:()=>navegador(false),pasos:[[10,pinchar("Abrir")],[20,clicBorde],[30,abierto(true)]]}
];
const enFicha=(con,desc,pasos)=>({desc,ruta:"/eventos/1",red:api(),preparar:()=>navegador(con),pasos});
const CASOS_FIN=[true,false].flatMap(con=>{const n=con?"Navegador con todas las funciones":"Navegador sin closedBy ni transiciones"; return [
 enFicha(con,n+": el programa se abre y se cierra",[[700,pinchar("Programa",".ficha")],[1500,seLee("Orquesta del Grau",".panel")],[1510,()=>pincharEl(qs(".panel__cerrar"))],[1560,()=>({ok:!qs(".panel"),obt:"el panel sigue abierto"})]]),
 con?enFicha(con,n+": el diálogo de reseñas se puede cerrar desde fuera",[[700,pinchar("Reseñas",".ficha")],[710,()=>({ok:dlg().open&&dlg().closedBy==="any",obt:"closedBy vale «"+dlg().closedBy+"»"})]])
    :enFicha(con,n+": el diálogo de reseñas se cierra al pulsar fuera",[[700,pinchar("Reseñas",".ficha")],[710,abierto(true)],[720,clicFuera],[730,abierto(false)]])];}).concat([
 {desc:"Los estilos del alumnado se aplican a las tarjetas",red:api(),preparar:()=>navegador(true),pasos:[[700,()=>{const c=win().getComputedStyle(tarjetas()[0]), e=doc().documentElement, v=win().getComputedStyle(e).getPropertyValue("--color-superficie").trim(); return {ok:!!v&&String(rgb(v))===String(c.backgroundColor.match(/[\d.]+/g).slice(0,3).map(Number)),obt:"el fondo de la tarjeta es "+c.backgroundColor};}]]}]);
const BLOQUES=[
 {id:"partida",titulo:"0. Punto de partida",partida:true,intro:"Este laboratorio continúa el proyecto de la A08.03. (Paso 2.)"},
 {id:"facetas",titulo:"1. Tres facetas",intro:"Contenido, aspecto y comportamiento, cada uno en su sitio. (Apartado 9.)",nota:false},
 {id:"navegadores",titulo:"2. Varios navegadores",intro:"Dos funciones que no existen en todos los navegadores. El laboratorio simula uno que las tiene y otro que no: cámbialo en <b>Navegador simulado</b>. (Apartado 10.)"},
 {id:"librerias",titulo:"3. Librerías",intro:"Para qué sirve cada una. (Apartado 11.)",nota:false},
 {id:"integracion",titulo:"4. Integración",intro:"La ficha de un evento, en los dos navegadores simulados. (Paso 9.)"}
];
const RETOS=[
 {id:"fac",b:"facetas",tipo:"clasificar",t:"¿De qué faceta es?",opciones:["Contenido","Aspecto","Comportamiento","Mezcla dos facetas"],
  req:["Clasifica cada fragmento de FestWeb."],
  items:[["<code>&lt;h2&gt;Programa&lt;/h2&gt;</code>",0],["<code>.evento { border-radius: 1rem; }</code>",1],["<code>favoritos.alternar(evento.id)</code>",2],["<code>tarjeta.style.borderColor = \"red\"</code>",3],["<code>@media print { .cabecera { display: none; } }</code>",1],["<code>&lt;p style=\"color: red\"&gt;Agotado&lt;/p&gt;</code>",3],["<code>alt=\"Concierto de jazz junto al puerto\"</code>",0],["<code>watch(ids, guardarFavoritos)</code>",2]],
  pista:"Pregúntate quién lo cambiaría: quien escribe los textos, quien diseña o quien programa. Si hacen falta dos, se mezclan facetas."},
 {id:"tk",b:"facetas",tipo:"editor",t:"Tema claro y oscuro, solo con CSS",alto:420,
  esq:':root {\n  /* 1. color-scheme y las cuatro variables del tema claro */\n  --color-texto: #2d241d;\n}\n\n/* 2. El tema oscuro cambia solo el valor de las variables */\n\n.evento {\n  background-color: #ffffff;\n  color: #2d241d;\n}\n\n.boton-consulta {\n  background-color: #d76a20;\n  color: #ffffff;\n}',
  req:["Variables: <code>--color-texto</code>, <code>--color-superficie</code>, <code>--color-acento</code> y <code>--color-sobre-acento</code>.","El tema oscuro va en <code>@media (prefers-color-scheme: dark)</code> y solo contiene <code>:root</code>.","<code>.evento</code> y <code>.boton-consulta</code> usan <code>var(…)</code>.","Contraste de 4,5 o más en los dos temas. El naranja <code>#d76a20</code> con texto blanco no llega."],
  pista:"Un acento más oscuro para el tema claro (<code>#b5490f</code>) y uno más claro, con texto oscuro, para el tema oscuro (<code>#f4a261</code> y <code>#2d1606</code>).",
  casos:()=>CASOS_TK,chk:chkCss},
 {id:"nav",b:"navegadores",tipo:"test",t:"Diferencias y cómo tratarlas",
  req:["Responde a las cinco preguntas (apartado 10)."],
  preguntas:[
   ["¿Cuál es la mejor forma de saber si se puede usar <code>closedBy</code>?",["<code>\"closedBy\" in HTMLDialogElement.prototype</code>","Buscar «Safari» en <code>navigator.userAgent</code>","Preguntar a la persona qué navegador usa"],0,"Se comprueba la función, no el navegador: si una versión futura la añade, el código ya la aprovecha."],
   ["Un navegador no tiene <code>startViewTransition()</code>. ¿Qué debe hacer la aplicación?",["El mismo cambio, sin animación.","Mostrar un aviso para que se instale otro.","No hacer el cambio."],0,"Es mejora progresiva: la función esencial llega a todos."],
   ["¿Qué aporta Vue a las diferencias entre navegadores?",["Usa un modelo de eventos y de actualización común, pero no añade las funciones que le faltan al navegador.","Hace que todos tengan las mismas funciones.","Nada."],0,"Vue unifica cómo se escribe la interfaz. Si usas directamente una API del navegador, la compatibilidad es cosa tuya."],
   ["¿Qué es un <i>polyfill</i>?",["Código que añade al navegador una función que le falta.","Una extensión que instala la persona usuaria.","Un tipo de prueba automática."],0,"Conviene solo cuando no hay una alternativa sencilla: pesa y hay que mantenerlo."],
   ["¿Qué navegadores conviene usar para probar?",["Uno de cada motor: Blink, Gecko y WebKit.","Chrome, Edge y Opera.","El que use el equipo."],0,"Chrome, Edge y Opera comparten motor: casi siempre se comportan igual."]
  ],pista:"Lo que cuenta es el motor y la función, no el nombre del navegador."},
 {id:"tr",b:"navegadores",tipo:"editor",t:"conTransicion()",
  esq:'// 1. Si no hay transiciones o se ha pedido menos movimiento, aplica el cambio y termina.\n\n// 2. Aplica el cambio dentro de una transición. Vue pinta en la siguiente vuelta: espera con nextTick().\n',
  req:["Comprueba si existe <code>document.startViewTransition</code>.","Respeta la preferencia <code>prefers-reduced-motion</code>.","En todos los casos, <code>cambio()</code> se ejecuta una sola vez."],
  pista:"<code>document.startViewTransition(async () =&gt; { cambio(); await nextTick(); });</code>",
  casos:()=>CASOS_AS.tr,chk:conNavegador(chkAsync("tr"))},
 {id:"di",b:"navegadores",tipo:"editor",t:"activarCierreExterno()",alto:340,
  esq:'// 1. Si el navegador tiene closedBy, dale el valor "any" y termina.\n\n// 2. Si no, escucha los clics del diálogo y ciérralo cuando el clic quede fuera de su caja.\n',
  req:["Con <code>closedBy</code>, lo usa. Sin él, consigue el mismo resultado con un evento.","Un clic dentro del diálogo, también en su margen interior, no lo cierra."],
  pista:"El fondo oscuro pertenece al propio <code>&lt;dialog&gt;</code>: el clic llega con <code>evento.target === dialogo</code>, igual que en el margen interior. Compara <code>evento.clientX</code> y <code>clientY</code> con <code>dialogo.getBoundingClientRect()</code>.",
  casos:()=>CASOS_DI,chk:conNavegador(chkVue("di",CASOS_DI,(l,v)=>/userAgent/.test(v)?"No preguntes qué navegador es: comprueba si existe <code>closedBy</code>.":l[1].ok&&!l[3].ok?"El margen interior también pertenece al diálogo, así que <code>target === dialogo</code> no basta: compara las coordenadas con <code>getBoundingClientRect()</code>.":"",null,prueba))},
 {id:"lib",b:"librerias",tipo:"clasificar",t:"¿Qué hace cada librería?",opciones:["Interfaz con componentes","Cambia el DOM directamente","Inserta HTML del servidor","Hace peticiones HTTP","Guarda y refresca datos del servidor","Estado compartido"],
  req:["Elige la función principal de cada una."],
  items:[["Vue",0],["jQuery",1],["htmx",2],["Axios",3],["TanStack Query",4],["Pinia",5],["React",0],["Svelte",0]],
  pista:"Busca la primera frase de la página oficial de las que no conozcas."},
 {id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 9",req:["Se ejecutan las pruebas sobre <b>tu</b> código, en los dos navegadores simulados."],pista:"Revisa qué prueba falla y vuelve al reto correspondiente.",
  casos:()=>CASOS_FIN,chk:conNavegador(chkVue(null,CASOS_FIN))}
];
