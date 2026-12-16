/* ================= A08.02 · Una dirección para cada vista ================= */
const LAB={id:"A08.02",parte:"a0802",unidad:"UP08",titulo:"Laboratorio de rutas",subtitulo:"Una dirección para cada vista",KEY:"dwec-a0802-lab-v1",
  necesita:["a0801"],cadena:["be","pc","up","pp"],propias:["ru","ca","ev","al","ti"],bloqueFinal:"integracion",siguiente:"A08.03",ejemploLibre:'rutas().map((ruta) => ruta.path)'};
const MONTAJE={fijos:{App:"App2",CatalogoView:"CatalogoView2",NoEncontradaView:"NoEncontradaView",EstadoCarga:"EstadoCarga",FormularioEvento:"FormularioEvento"},antes:ROUTER,usar:["router"]};
programa=montar8(MONTAJE);

const titulo=t=>()=>({ok:doc().title===t,obt:"el título es «"+doc().title+"»"});
const CASOS_RU=[
 {desc:"En «/» se ve el catálogo, con 8 tarjetas",ruta:"/",red:api(),pasos:[[700,hayTarjetas(8)]]},
 {desc:"En «/eventos/4» se ve la ficha de Jazz al Port",ruta:"/eventos/4",red:api(),pasos:[[700,seLee("Jazz al Port","h1")]]},
 {desc:"La vista recibe el id como número, no como texto",ruta:"/eventos/4",red:api(),pasos:[[700,()=>{const r=win().__router.currentRoute.value, m=r.matched[0]; if(!m||r.name!=="evento")return {ok:false,obt:"la dirección no llega a la ruta «evento»"}; const p=m.props&&m.props.default, x=typeof p==="function"?p(r):p===true?r.params:{}; return {ok:x.id===4,obt:"id recibe "+describir(x.id)+(x.id===undefined?"":" ("+typeof x.id+")")};}]]},
 {desc:"En «/alta» se ve el formulario",ruta:"/alta",red:api(),pasos:[[100,seLee("Añadir un evento","h1")]]},
 {desc:"En «/eventos/abc» se ve «No encontramos esta página»",ruta:"/eventos/abc",red:api(),pasos:[[100,seLee("No encontramos esta página","#app")]]},
 {desc:"En «/cualquier/otra» también",ruta:"/cualquier/otra",red:api(),pasos:[[100,seLee("No encontramos esta página","#app")]]}
];
const CASOS_CA=[
 {desc:"El nombre de la tarjeta enlaza con /eventos/4",red:api(),pasos:[[700,()=>{const t=enTarjeta("Jazz al Port")(), a=t&&t.querySelector(".evento__titulo a"); if(!t)return hayTarjetas(8)(); return {ok:!!a&&a.getAttribute("href")==="/eventos/4",obt:a?"el enlace va a "+a.getAttribute("href"):"el nombre no es un enlace"};}]]},
 {desc:"Al pulsarlo se abre la ficha, sin recargar la página",red:api(),pasos:[[700,pinchar("Jazz al Port","#catalogo")],[750,enRuta("/eventos/4")],[1500,seLee("Jazz al Port","h1")]]},
 {desc:"La tarjeta conserva el botón de favorito",red:api(),pasos:[[700,pinchar("☆ Favorito",enTarjeta("Jazz al Port"))],[710,()=>({ok:!!botonDe("★ En favoritos",enTarjeta("Jazz al Port")()),obt:"el botón no cambia"})]]}
];
const CASOS_EV=[
 {desc:"La ficha de /eventos/1 muestra el nombre y las entradas",ruta:"/eventos/1",red:api(),pasos:[[700,seLee("Festival Mediterránea","h1")],[710,seLee("1800 entradas disponibles")]]},
 {desc:"Mientras llega el evento, se lee «Cargando el evento…»",ruta:"/eventos/1",red:api(),pasos:[[200,seLee("Cargando el evento…")]]},
 {desc:"Al pasar de /eventos/1 a /eventos/4, cambia la ficha",ruta:"/eventos/1",red:api(),pasos:[[700,()=>{win().__router.push("/eventos/4");}],[1500,seLee("Jazz al Port","h1")]]},
 {desc:"En /eventos/99 se lee el mensaje del servidor",ruta:"/eventos/99",red:api(),pasos:[[700,seLee("No existe el evento 99.",'[role="alert"]')]]},
 {desc:"El botón «Programa» abre el panel de la A08.01",ruta:"/eventos/1",red:api(),pasos:[[700,pinchar("Programa",".ficha")],[1400,seLee("Orquesta del Grau",".panel")]]}
];
const rellenarAlta=()=>{escribirEn("#nombre","Fira del Llibre")(); const s=qs("#categoria"); if(!s)return {ok:false,obt:"no aparece el formulario"}; s.value="Teatro"; s.dispatchEvent(new (win().Event)("change",{bubbles:true})); escribirEn("#localidad","Xest")(); escribirEn("#fecha","2027-05-01")();};
const CASOS_AL=[
 {desc:"Al crear un evento se abre su ficha: /eventos/9",ruta:"/alta",red:api(),pasos:[[50,rellenarAlta],[60,pinchar("Añadir evento","form")],[800,enRuta("/eventos/9")],[1600,seLee("Fira del Llibre","h1")]]},
 {desc:"Si el servidor rechaza los datos, se sigue en /alta",ruta:"/alta",red:api({fallo:500}),pasos:[[50,rellenarAlta],[60,pinchar("Añadir evento","form")],[800,enRuta("/alta")],[810,seLee("El servidor ha tenido un problema.")]]}
];
const CASOS_TI=[
 {desc:"En «/»: «Próximos eventos · FestWeb»",ruta:"/",red:api(),pasos:[[50,titulo("Próximos eventos · FestWeb")]]},
 {desc:"Al pasar a «/alta»: «Añadir un evento · FestWeb»",ruta:"/",red:api(),pasos:[[50,pinchar("Añadir un evento","nav")],[100,titulo("Añadir un evento · FestWeb")]]},
 {desc:"Si la ruta no tiene título: «Inicio · FestWeb»",ruta:"/",red:api(),pasos:[[50,()=>{win().__router.addRoute({path:"/prueba",component:{template:"<p>Prueba</p>"}}); win().__router.push("/prueba");}],[100,titulo("Inicio · FestWeb")]]}
];
const S1='<script setup lang="ts">\n', S2='</'+'script>\n\n';
const BLOQUES=[
 {id:"partida",titulo:"0. Punto de partida",partida:true,intro:"Este laboratorio continúa el proyecto de la A08.01. (Paso 2.)"},
 {id:"ideas",titulo:"1. Direcciones",intro:"Qué parte de una dirección guarda cada dato y cómo se navega. (Apartados 5 y 6.)",nota:false},
 {id:"rutas",titulo:"2. Las rutas",intro:"La tabla que relaciona cada dirección con su vista. Usa la <b>barra de direcciones</b> de la izquierda para probarla. (Paso 3.)"},
 {id:"vistas",titulo:"3. Vistas y navegación",intro:"Enlaces, vista de detalle y navegación desde el código. (Pasos 4, 5 y 6.)"},
 {id:"integracion",titulo:"4. Integración",intro:"La aplicación completa: prueba los botones ← y → y escribe direcciones a mano. (Paso 7.)"}
];
const RETOS=[
 {id:"dir",b:"ideas",tipo:"clasificar",t:"¿Dónde va en la dirección?",opciones:["Ruta fija","Parámetro (/:id)","Consulta (?clave=valor)","No va en la dirección"],
  req:["Elige dónde guardar cada dato."],
  items:[["La página del formulario de alta",0],["Qué evento se está viendo",1],["El texto buscado, para poder compartir la búsqueda",2],["Si el menú del móvil está abierto",3],["La página 3 de un listado",2],["La ficha de una persona usuaria",1],["La contraseña que se escribe en un formulario",3],["La página «Contacto»",0]],
  pista:"Si identifica <b>qué</b> se ve, parámetro. Si matiza <b>cómo</b> se ve (filtros, orden, página), consulta. Si no tiene sentido compartirlo, fuera."},
 {id:"nav",b:"ideas",tipo:"test",t:"Navegar sin recargar",
  req:["Responde a las cinco preguntas (apartados 5 y 6)."],
  preguntas:[
   ["¿Qué diferencia hay entre <code>&lt;a href=\"/alta\"&gt;</code> y <code>&lt;RouterLink to=\"/alta\"&gt;</code>?",["El primero recarga la página y se pierde el estado; el segundo solo cambia la vista.","Ninguna: los dos son enlaces.","El segundo no se puede abrir en otra pestaña."],0,"RouterLink genera un <code>&lt;a&gt;</code> normal, pero Vue Router atiende el clic."],
   ["Se pasa de <code>/eventos/1</code> a <code>/eventos/4</code>. ¿Qué hace Vue con <code>EventoView</code>?",["Reutiliza el componente y cambia sus props: <code>onMounted()</code> no se repite.","Lo destruye y crea otro.","Recarga la página."],0,"Por eso la vista debe observar el parámetro con <code>watch</code>."],
   ["¿De qué tipo es <code>ruta.params.id</code>?",["<code>string</code> (o una lista de textos)","<code>number</code>","Depende de lo que se escriba"],0,"Todo lo que llega en una dirección es texto. Hay que convertirlo."],
   ["¿Qué consigue <code>component: () =&gt; import(\"../views/AltaView.vue\")</code>?",["El código de la vista se descarga la primera vez que se visita.","La vista se carga dos veces.","La vista solo funciona sin conexión."],0,"Es la carga diferida: la primera página pesa menos."],
   ["En el servidor publicado, al recargar <code>/eventos/4</code> aparece un 404. ¿Por qué?",["El servidor busca un archivo con ese nombre: hay que configurarlo para que devuelva <code>index.html</code>.","Vue Router no permite recargar.","Falta el evento 4."],0,"Con el modo historial, las direcciones solo existen dentro de la aplicación."]
  ],pista:"Vue Router cambia la dirección sin pedir otra página al servidor."},
 {id:"ru",b:"rutas",tipo:"editor",t:"La tabla de rutas",alto:360,
  antes:['import CatalogoView from "../views/CatalogoView.vue";'],
  esq:'  { path: "/", name: "catalogo", component: CatalogoView, meta: { titulo: "Próximos eventos" } },\n\n  // 1. Ficha: /eventos/ y un id numérico. Nombre: evento. Envía el id como número.\n\n  // 2. Formulario: /alta. Nombre: alta. Título: Añadir un evento.\n\n  // 3. Cualquier otra dirección: NoEncontradaView. Nombre: no-encontrada.\n',
  req:["<code>evento</code>: solo acepta identificadores con cifras y la vista recibe <code>id</code> como número, con <code>props</code>. Título: <code>Evento</code>.","<code>alta</code> y <code>no-encontrada</code> (título: <code>Página no encontrada</code>).","Las tres vistas se cargan de forma diferida, con <code>() =&gt; import(\"../views/….vue\")</code>."],
  pista:"Solo cifras: <code>\"/eventos/:id(\\\\d+)\"</code>. Conversión: <code>props: (ruta) =&gt; ({ id: Number(ruta.params.id) })</code>. Cualquier dirección: <code>\"/:ruta(.*)*\"</code>.",
  casos:()=>CASOS_RU,chk:chkVue("ru",CASOS_RU,(l,v)=>{
   if(!/import\(/.test(v))return "Las vistas se cargan con una función: <code>component: () =&gt; import(\"../views/AltaView.vue\")</code>.";
   if(l[3].ok&&!/\(\.\*\)/.test(v))return "Falta la ruta que recoge todo lo demás: <code>path: \"/:ruta(.*)*\"</code>.";
   if(l[1].ok&&!l[2].ok)return "Con <code>props: true</code> el id llega como texto. Usa una función que lo convierta con <code>Number()</code>.";
   if(l[1].ok&&!l[4].ok)return "La ruta de la ficha acepta cualquier texto: añade <code>(\\\\d+)</code> detrás de <code>:id</code>.";
   if(l[3].ok&&!l[5].ok)return "Falta la ruta que recoge todo lo demás: <code>path: \"/:ruta(.*)*\"</code>."; return "";})},
 {id:"ca",b:"vistas",tipo:"editor",t:"EventoCard.vue",alto:460,
  esq:FUENTES["EventoCard.vue"].replace(/<h3 class="evento__titulo">[\s\S]*?<\/h3>/,'<!-- 1. Convierte el nombre en un enlace a la ficha del evento. -->\n      <h3 class="evento__titulo">{{ props.evento.nombre }}</h3>'),
  req:["El nombre del evento es un <code>RouterLink</code> a la ruta <code>evento</code>, con su <code>id</code>.","El enlace usa el nombre de la ruta, no la dirección escrita a mano."],
  pista:"<code>&lt;RouterLink :to=\"{ name: 'evento', params: { id: props.evento.id } }\"&gt;</code>. Fíjate en los dos puntos delante de <code>to</code>.",
  casos:()=>CASOS_CA,chk:chkVue("ca",CASOS_CA,null,(v,l)=>{
   if(/<a\s/.test(v))return "Con <code>&lt;a&gt;</code> el navegador pide otra página y se pierde el estado. Usa <code>RouterLink</code>.";
   if(/\sto="\{/.test(v))return "Faltan los dos puntos: <code>:to</code>. Sin ellos, Vue envía el texto tal cual."; return "";})},
 {id:"ev",b:"vistas",tipo:"editor",t:"EventoView.vue",alto:560,
  esq:FUENTES["EventoView2.vue"].replace(/const \{ datos: evento[\s\S]*?\);\n/,'// 1. Prepara la petición del evento con usePeticion() y cargarEvento(id, signal).\n//    En la plantilla, los datos se llaman «evento».\n').replace(/watch\(\(\)[^\n]*\n/,'// 2. Cárgalo ahora y cada vez que cambie el id.\n'),
  req:["La petición usa <code>usePeticion()</code>; al desestructurar, <code>datos</code> pasa a llamarse <code>evento</code>.","La ficha se actualiza cuando cambia la dirección, aunque el componente sea el mismo."],
  pista:"<code>const { datos: evento, estado, mensaje, cargar } = usePeticion((signal) =&gt; cargarEvento(props.id, signal));</code>",
  casos:()=>CASOS_EV,chk:chkVue("ev",CASOS_EV,(l,v)=>l[0].ok&&!l[2].ok?"Al cambiar de evento, Vue reutiliza la vista y <code>onMounted()</code> no se repite. Observa el id: <code>watch(() =&gt; props.id, cargar, { immediate: true })</code>.":/watch\(\s*props\.id/.test(v)?"<code>watch</code> necesita una función: <code>() =&gt; props.id</code>.":"")},
 {id:"al",b:"vistas",tipo:"editor",t:"AltaView.vue",alto:320,
  esq:S1+'import FormularioEvento from "../components/FormularioEvento.vue";\nimport type { IEvento } from "../domain/IEvento";\n\n// 1. Obtén el enrutador.\n\nfunction alCrear(evento: IEvento): void {\n  // 2. Abre la ficha del evento creado.\n}\n'+S2+'<template>\n  <section class="seccion-formulario">\n    <h1>Añadir un evento</h1>\n    <FormularioEvento @creado="alCrear" />\n  </section>\n</template>',
  req:["Usa <code>useRouter()</code> para ir a la ruta <code>evento</code> con el <code>id</code> que ha asignado el servidor."],
  pista:"<code>const router = useRouter();</code> se escribe en <code>&lt;script setup&gt;</code>, fuera de la función. Después: <code>router.push({ name: \"evento\", params: { id: evento.id } });</code>",
  casos:()=>CASOS_AL,chk:chkVue("al",CASOS_AL,(l,v)=>/useRoute\(/.test(v)?"<code>useRoute()</code> da la dirección actual. Para navegar hace falta <code>useRouter()</code>.":/location/.test(v)?"<code>location</code> recargaría la página. Usa <code>router.push()</code>.":"")},
 {id:"ti",b:"vistas",tipo:"editor",t:"El título de la página",
  esq:'// Título de la ruta y «FestWeb». Si la ruta no tiene título: «Inicio».\n',
  req:["Después de cada navegación, <code>document.title</code> es el título de la ruta seguido de <code> · FestWeb</code>."],
  pista:"El título está en <code>destino.meta.titulo</code>. Para el valor por defecto, <code>??</code>.",
  casos:()=>CASOS_TI,chk:chkVue("ti",CASOS_TI)},
 {id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 7",req:["Se ejecutan las pruebas sobre <b>tu</b> código."],pista:"Revisa qué prueba falla y vuelve al reto correspondiente.",
  casos:()=>CASOS_FIN,chk:(v)=>chkVue(null,CASOS_FIN)(v)}
];
const CASOS_FIN=[CASOS_RU[0],CASOS_CA[1],
 {desc:"El botón Atrás vuelve del evento al catálogo",red:api(),pasos:[[700,pinchar("Jazz al Port","#catalogo")],[1500,()=>{win().__router.back();}],[1510,enRuta("/")],[2300,hayTarjetas(8)]]},
 CASOS_EV[2],CASOS_EV[3],CASOS_EV[4],CASOS_AL[0],CASOS_RU[4],CASOS_TI[1]];
