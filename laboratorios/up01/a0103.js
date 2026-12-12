/* ================= A01.03 · El repositorio de FestWeb ================= */
const LAB={id:"A01.03",parte:"a0103",unidad:"UP01",titulo:"Laboratorio de herramientas",subtitulo:"El repositorio de FestWeb",KEY:"dwec-a0103-lab-v1",
  propias:[],cadena:[],bloqueFinal:"gitflow",siguiente:null,ejemploLibre:'document.querySelector("h2").textContent'};

/* ---------- Integración ---------- */
const LINEAS_INT=[
 "<!-- index.html: la estructura real es festweb/index.html y festweb/scripts/main.js -->",
 '<script type="'+H+'" src="'+H+'"><\/script>',
 "",
 "// scripts/main.js",
 'import { nombreAplicacion } from "'+H+'";',
 "",
 "// scripts/configuracion.js",
 H+' const nombreAplicacion = "FestWeb";'
];
const chkInt=chkHuecos([
 {desc:"Tipo de script para usar import",acepta:["module"]},
 {desc:"Ruta de main.js desde index.html",acepta:["./scripts/main.js","scripts/main.js","/scripts/main.js"]},
 {desc:"Ruta de configuracion.js desde main.js",acepta:["./configuracion.js"]},
 {desc:"Palabra que hace pública la constante",acepta:["export"]}
],(l,v)=>{
  if(!l[0].ok)return "Solo los scripts de tipo <code>module</code> pueden usar <code>import</code> y <code>export</code> (apartado 8.3).";
  if(!l[2].ok&&v[2]==="./configuracion")return "En el navegador, sin Vite, la ruta de un módulo lleva la extensión <code>.js</code>.";
  if(!l[2].ok&&/scripts/.test(v[2]))return "La ruta de un <code>import</code> es relativa al archivo que importa: <code>main.js</code> y <code>configuracion.js</code> están en la misma carpeta.";
  if(!l[1].ok&&/js\/|principal/.test(v[1]))return "Fíjate en la estructura real: la carpeta se llama <code>scripts</code> y el archivo <code>main.js</code>.";
  return "";
});

/* ---------- Git Flow ---------- */
const ESQ_GIT=["# Escribe un comando por línea. Las líneas que empiezan por # se ignoran.","git init -b main",""].join("\n");
const REF_GIT=["git init -b main","git add .","git commit -m \"Proyecto inicial de FestWeb\"","git switch -c develop",
 "git switch -c feature/a01-03-repositorio-festweb","git add .","git commit -m \"Cargar main.js como módulo\"","git add .","git commit -m \"Mostrar un mensaje de bienvenida en la consola\"",
 "git switch develop","git merge --no-ff feature/a01-03-repositorio-festweb -m \"Integrar A01.03 El repositorio de FestWeb\"","git branch -d feature/a01-03-repositorio-festweb",
 "git switch -c release/up01","git switch main","git merge --no-ff release/up01 -m \"Versión 0.1.0\"","git tag -a v0.1.0 -m \"FestWeb al final de la UP01\"",
 "git switch develop","git merge --no-ff release/up01 -m \"Integrar la versión 0.1.0\"","git branch -d release/up01"].join("\n");

function chkGitFlow(v){
  const S=simularGit(v), E=S.eventos, P=S.ramaInicial||"main";
  const creada=(pref,desde)=>E.find(e=>e.t==="rama"&&e.rama.startsWith(pref)&&(!desde||e.desde===desde));
  const feat=creada("feature/","develop"), rel=creada("release/","develop");
  const merge=(en,de)=>E.find(e=>e.t==="merge"&&e.en===en&&e.de===de);
  const iniciales=S.commits.filter(c=>c.rama===P&&!c.merge);
  const directos=S.commits.filter(c=>!c.merge&&(c.rama==="develop"||c.rama===P)&&c!==S.commits[0]);
  const mf=feat&&merge("develop",feat.rama), mr=rel&&merge(P,rel.rama), md=rel&&merge("develop",rel.rama);
  const lista=[
   {desc:"Repositorio creado con una rama principal (main o master)",ok:S.iniciado&&/^(main|master)$/.test(P),obt:S.iniciado?"la rama inicial se llama "+P:"falta git init"},
   {desc:"Primer commit en "+P+" con el proyecto inicial",ok:iniciales.length>=1&&S.commits[0]&&S.commits[0].rama===P,obt:"no hay un commit inicial en "+P},
   {desc:"Rama develop creada a partir de "+P,ok:!!creada("develop",P),obt:"no se ha creado develop desde "+P},
   {desc:"Rama feature/… creada a partir de develop",ok:!!feat,obt:"no hay ninguna rama feature/ creada desde develop"},
   {desc:"Al menos un commit en la rama feature/",ok:!!feat&&S.commits.some(c=>c.rama===feat.rama&&!c.merge),obt:"la rama feature/ no tiene commits propios"},
   {desc:"La funcionalidad se integra en develop con --no-ff",ok:!!(mf&&mf.id),obt:mf?(mf.ff?"se ha integrado con avance rápido (falta --no-ff)":"no había nada que integrar"):"no se ha integrado en develop"},
   {desc:"La rama feature/ se borra después de integrarla",ok:!!feat&&E.some(e=>e.t==="borrar"&&e.rama===feat.rama),obt:"la rama feature/ sigue existiendo"},
   {desc:"Rama release/up01 creada a partir de develop",ok:!!rel&&rel.rama==="release/up01",obt:rel?"la rama de versión se llama "+rel.rama:"no hay rama release/ creada desde develop"},
   {desc:"La versión se integra en "+P+" con --no-ff",ok:!!(mr&&mr.id),obt:mr?(mr.ff?"avance rápido: falta --no-ff":"no había nada que integrar"):"release/ no se ha integrado en "+P},
   {desc:"Etiqueta v0.1.0 en la versión de "+P,ok:S.etiquetas["v0.1.0"]!==undefined&&S.etiquetas["v0.1.0"]===S.ramas[P]&&!!mr,obt:S.etiquetas["v0.1.0"]===undefined?"no hay etiqueta v0.1.0":"la etiqueta no está en la última versión de "+P},
   {desc:"La versión vuelve también a develop",ok:!!md,obt:"release/ no se ha integrado de vuelta en develop"},
   {desc:"La rama release/ se borra al terminar",ok:!!rel&&E.some(e=>e.t==="borrar"&&e.rama===rel.rama),obt:"la rama release/ sigue existiendo"},
   {desc:"Ningún commit hecho directamente en "+P+" ni en develop (salvo el inicial y las integraciones)",ok:directos.length===0,obt:directos.length?directos.length+" commit(s) en "+directos.map(c=>c.rama).join(", "):""},
   {desc:"Terminas en develop, lista para la siguiente funcionalidad",ok:S.head==="develop",obt:"estás en "+S.head}
  ];
  const ok=!S.errores.length&&lista.every(x=>x.ok);
  let ay="";
  if(S.errores.length)ay="El simulador no ha podido ejecutar algunas líneas:<br>"+S.errores.map(esc).join("<br>");
  else if(!lista[5].ok||!lista[8].ok)ay="Sin <code>--no-ff</code>, Git avanza la rama sin crear un commit de integración y en el historial no se ve dónde empieza y acaba cada funcionalidad.";
  else if(!lista[12].ok)ay="En Git Flow nunca se trabaja directamente en <code>"+P+"</code> ni en <code>develop</code>: los cambios se hacen en una rama <code>feature/</code>.";
  const log=logGit(S);
  return {ok,html:(ok?"Correcto: el historial sigue Git Flow.":"El historial todavía no sigue Git Flow.")+(ay?"<p>"+ay+"</p>":"")+tablaCasos(lista)+
    '<p style="margin-top:8px"><b>Historial resultante</b> (◆ = commit de integración):</p><div class="codigo">'+(log.length?log.map(x=>'<span class="l">'+esc(x)+'</span>').join(""):'<span class="l atenuada">(sin commits)</span>')+'</div>'};
}

const BLOQUES=[
 {id:"integracion",titulo:"1. Integración",intro:"Cuándo se ejecuta cada script y cómo se enlazan los módulos. (Apartado 8.)"},
 {id:"herramientas",titulo:"2. Herramientas",intro:"Paneles de las DevTools, comandos de npm y depuración. (Apartado 9.)"},
 {id:"git",titulo:"3. Git",intro:"Mensajes de commit, tipos de rama y versiones. (Apartado 10.)"},
 {id:"gitflow",titulo:"4. Git Flow en FestWeb",intro:"Escribe los comandos de Git que harás en tu proyecto en la actividad: crear el repositorio, desarrollar la A01.03 en su rama y publicar la versión de la UP01. El simulador reconstruye el historial y comprueba que sigue Git Flow. (Apartados 10.4 a 10.6.)"}
];

const RETOS=[
 {id:"carga",b:"integracion",tipo:"clasificar",t:"¿Qué mecanismo de carga?",
  req:["Elige el mecanismo más adecuado para cada situación (apartado 8.2)."],
  opciones:["Script convencional al final de body","defer","async","type=\"module\""],
  items:[["Un script de estadísticas que no depende de nada ni de nadie",2],["<code>main.js</code> usa <code>import</code> para traer funciones de otros archivos",3],
         ["Dos scripts clásicos en <code>&lt;head&gt;</code> que usan el DOM, y el segundo necesita al primero",1],["Una página antigua sin atributos especiales que necesita que exista el DOM",0]],
  pista:"<code>async</code> no respeta el orden; <code>defer</code> sí y espera al DOM; los módulos se comportan como <code>defer</code> y además permiten <code>import</code>."},
 {id:"ref",b:"integracion",tipo:"huecos",sinPagina:true,t:"Enlazar los módulos",lineas:LINEAS_INT,anchos:[0,1,1,0],
  ref:["module","./scripts/main.js","./configuracion.js","export"],
  req:["Completa la etiqueta para cargar <code>main.js</code> como módulo según la estructura real.","Completa la ruta del <code>import</code> (sin Vite: con extensión).","Haz pública la constante."],
  pista:"<code>src</code> es relativo a <code>index.html</code>; la ruta del <code>import</code>, relativa a <code>main.js</code>.",chk:chkInt},
 {id:"int",b:"integracion",tipo:"test",t:"Integración de JavaScript",
  req:["Responde a las tres preguntas (apartados 8.1 a 8.3)."],
  preguntas:[
   ["Un script en <code>&lt;head&gt;</code> sin atributos hace <code>document.querySelector(\"#comprar\")</code> y obtiene <code>null</code>. ¿Por qué?",["Se ejecuta antes de que el navegador haya analizado el botón.","El selector está mal escrito.","Los botones no se pueden seleccionar."],0,
    "Un script convencional se ejecuta al encontrarlo. Con <code>defer</code> o <code>type=\"module\"</code> se espera a tener el documento completo."],
   ["Abres <code>index.html</code> con doble clic y el módulo no se carga. ¿Qué falta?",["Un servidor web: los módulos no funcionan con <code>file://</code>.","Escribir el código dentro del HTML.","Añadir <code>async</code>."],0,
    "Por eso trabajamos siempre con el servidor de Vite, <code>npm run dev</code>."],
   ["¿Por qué no se recomienda <code>&lt;button onclick=\"…\"&gt;</code>?",["Mezcla estructura y comportamiento en el HTML y dificulta el mantenimiento.","Porque no funciona en ningún navegador.","Porque es más lento."],0,
    "HTML para la estructura, CSS para la presentación y JavaScript, en su archivo, para el comportamiento."]
  ]},
 {id:"panel",b:"herramientas",tipo:"clasificar",t:"¿Qué panel de las DevTools?",
  req:["Elige el panel para cada tarea (apartado 9.2)."],
  opciones:["Elementos","Consola","Fuentes","Red","Aplicación"],
  items:[["Ver por qué un cartel aparece con el código 404",3],["Probar un color nuevo en un botón sin tocar el archivo",0],["Poner un punto de interrupción en <code>main.js</code>",2],
         ["Leer el mensaje de error «totl is not defined»",1],["Consultar qué hay guardado en el almacenamiento local",4],["Ver cuánto tarda en descargarse la hoja de estilos",3]],
  pista:"Red: peticiones · Elementos: HTML y CSS · Fuentes: depurar · Consola: mensajes · Aplicación: almacenamiento."},
 {id:"npm",b:"herramientas",tipo:"clasificar",t:"Comandos del proyecto",
  req:["Relaciona cada comando con lo que hace (apartado 9.4)."],
  opciones:["Crea un proyecto nuevo de Vite","Descarga las dependencias en node_modules","Arranca el servidor de desarrollo","Genera la versión para publicar en dist","Sirve la versión generada para comprobarla"],
  items:[["<code>npm create vite@latest festweb -- --template vanilla</code>",0],["<code>npm install</code>",1],["<code>npm run dev</code>",2],["<code>npm run build</code>",3],["<code>npm run preview</code>",4]],
  pista:"Los comandos <code>npm run …</code> ejecutan los scripts definidos en <code>package.json</code>."},
 {id:"dep",b:"herramientas",tipo:"test",t:"Depuración",
  req:["Responde a las tres preguntas (apartado 9.3)."],
  preguntas:[
   ["El programa muestra 205 en lugar de 25. Detenido en el <code>return</code>, ¿qué ves en Ámbito?",["<code>subtotal: \"20\"</code>, una cadena.","<code>subtotal: 20</code>, un número.","<code>subtotal: undefined</code>."],0,
    "Las comillas en el panel Ámbito delatan que el valor es una cadena: <code>+</code> concatena."],
   ["Estás detenido en una línea que llama a <code>calcularConEnvio()</code> y quieres ver qué pasa dentro de la función. ¿Qué botón usas?",["Paso a paso dentro (<i>Step into</i>).","Paso por encima (<i>Step over</i>).","Reanudar (<i>Resume</i>)."],0,
    "<i>Step over</i> ejecuta la llamada entera sin entrar; <i>Step into</i> entra en la función."],
   ["¿Cuál es el orden correcto para depurar?",["Reproducir, formular una causa, detener e inspeccionar, corregir la causa y volver a probar.","Cambiar líneas hasta que funcione.","Borrar el código y escribirlo de nuevo."],0,
    "Depurar no es cambiar al azar: hay que entender el fallo antes de corregirlo."]
  ]},
 {id:"msg",b:"git",tipo:"clasificar",t:"Mensajes de commit",
  req:["Decide si cada mensaje es útil (apartado 10.2)."],
  opciones:["Útil: dice qué se ha hecho","Poco útil"],
  items:[["<code>cambios</code>",1],["<code>Añadir el precio a las tarjetas</code>",0],["<code>arreglado</code>",1],["<code>Corregir la suma del precio con gastos de envío</code>",0],
         ["<code>asdf</code>",1],["<code>Cargar main.js como módulo</code>",0]],
  pista:"Un buen mensaje se entiende sin abrir el código: un verbo en infinitivo y lo que se ha cambiado."},
 {id:"ramas",b:"git",tipo:"clasificar",t:"¿Qué rama de Git Flow?",
  req:["Elige la rama donde se hace cada cosa (apartado 10.4)."],
  opciones:["main","develop","feature/…","release/…","hotfix/…"],
  items:[["Programar el buscador de eventos",2],["Probar y corregir lo que se va a publicar como v0.2.0",3],["Corregir con urgencia un fallo de la versión publicada",4],
         ["Contiene todas las funcionalidades terminadas, pendientes de publicar",1],["Contiene solo las versiones publicadas, cada una con su etiqueta",0]],
  pista:"Las funcionalidades nuevas van en <code>feature/</code>; las versiones se preparan en <code>release/</code>; los arreglos urgentes de lo publicado, en <code>hotfix/</code>."},
 {id:"ver",b:"git",tipo:"test",t:"Reglas y versiones",
  req:["Responde a las tres preguntas (apartados 10.1, 10.4 y 10.5)."],
  preguntas:[
   ["¿Qué hace <code>git add .</code>?",["Prepara los cambios para el próximo commit.","Guarda los cambios en el historial.","Sube los cambios a Internet."],0,
    "<code>add</code> prepara; <code>commit</code> confirma en el historial."],
   ["Terminas la funcionalidad del buscador. ¿Dónde se integra?",["En develop.","En main.","En release/."],0,
    "A <code>main</code> solo llegan versiones, a través de <code>release/</code>."],
   ["FestWeb está en <code>v0.2.0</code> y corriges un fallo sin añadir nada. ¿Cuál es la versión nueva?",["v0.2.1","v0.3.0","v1.0.0"],0,
    "MAYOR.MENOR.PARCHE: una corrección sin funcionalidades nuevas solo incrementa el parche."]
  ]},
 {id:"sim",b:"gitflow",tipo:"texto",t:"El historial de FestWeb",alto:330,esq:ESQ_GIT,ref:REF_GIT,sinPagina:true,
  texto:"Escribe, en orden, los comandos de Git de la actividad. El simulador admite <code>init</code>, <code>add</code>, <code>commit -m</code>, <code>switch</code> (y <code>switch -c</code>), <code>checkout</code>, <code>merge</code> (con <code>--no-ff</code> y <code>-m</code>), <code>branch -d</code>, <code>tag</code>, <code>status</code> y <code>log</code>. No admite <code>git flow</code>: escribe los comandos equivalentes de la tabla del apartado 10.6.",
  req:["Crea el repositorio y confirma el proyecto inicial en <code>main</code>.","Crea <code>develop</code> y, desde ella, la rama <code>feature/a01-03-…</code>, con al menos un commit.","Integra la funcionalidad en <code>develop</code> con <code>--no-ff</code> y borra su rama.","Crea <code>release/up01</code>, intégrala en <code>main</code> con <code>--no-ff</code>, etiqueta <code>v0.1.0</code>, devuélvela a <code>develop</code> y bórrala.","Ningún commit directo en <code>main</code> ni en <code>develop</code>; termina en <code>develop</code>."],
  pista:"Sigue las dos tablas del apartado 10.6: primero la de cada actividad (empezar, commits, terminar) y después la de cierre de la unidad. Antes de cada <code>commit</code> hace falta un <code>git add .</code>.",
  chk:chkGitFlow}
];
