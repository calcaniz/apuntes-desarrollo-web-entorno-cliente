/* ================= A08.03 · Un estado para toda la aplicación ================= */
const LAB={id:"A08.03",parte:"a0803",unidad:"UP08",titulo:"Laboratorio de Pinia",subtitulo:"Un estado para toda la aplicación",KEY:"dwec-a0803-lab-v1",
  necesita:["a0802"],cadena:["be","pc","up","pp","ru","ca","ti"],propias:["fa","cs","ap","cv"],bloqueFinal:"integracion",siguiente:"A08.04",ejemploLibre:'recuperarFavoritos()'};
const CSS_LAB=".contador{font-weight:700;color:#b5490f}";
const MONTAJE={fijos:{EventoView:"EventoView3",AltaView:"AltaView3",NoEncontradaView:"NoEncontradaView",EstadoCarga:"EstadoCarga",FormularioEvento:"FormularioEvento"},
  antes:ROUTER+"const pinia = createPinia();\n",usar:["pinia","router"]};
programa=montar8(MONTAJE); const prueba=montarPrueba({fijos:MONTAJE.fijos,usarPrueba:["createPinia()"]});

const APP_FAV='<script setup lang="ts">\nconst a = useFavoritosStore();\nconst b = useFavoritosStore();\nconst { total } = storeToRefs(a);\n</'+'script>\n<template>\n  <button @click="a.alternar(3)">Cambiar</button>\n  <p id="total">total {{ total }}</p>\n  <p id="es">{{ b.esFavorito(3) ? "es favorito" : "no es favorito" }}</p>\n</template>';
const guardado=()=>CASO_ALM.local.getItem("festweb-favoritos");
let CASO_ALM=null; const conAlm=f=>alm=>{CASO_ALM=alm; if(f)f(alm);};
const CASOS_FA=[
 {desc:"alternar(3) añade el 3: total 1",app:APP_FAV,preparar:conAlm(),pasos:[[10,seLee("total 0","#total")],[20,pinchar("Cambiar")],[30,seLee("total 1","#total")]]},
 {desc:"Otro componente que usa el store ve el cambio",app:APP_FAV,preparar:conAlm(),pasos:[[10,pinchar("Cambiar")],[20,seLee("es favorito","#es")],[25,noSeLee("no es favorito","#es")]]},
 {desc:"Al repetir, lo quita: total 0",app:APP_FAV,preparar:conAlm(),pasos:[[10,pinchar("Cambiar")],[20,pinchar("Cambiar")],[30,seLee("total 0","#total")]]},
 {desc:"Empieza con los favoritos guardados en localStorage",app:APP_FAV,preparar:conAlm(a=>a.local.setItem("festweb-favoritos","[1,3]")),pasos:[[10,seLee("total 2","#total")]]},
 {desc:"Cada cambio se guarda en localStorage",app:APP_FAV,preparar:conAlm(),pasos:[[10,pinchar("Cambiar")],[30,()=>({ok:guardado()==="[3]",obt:"se ha guardado "+guardado()})]]}
];
const APP_CAT='<script setup lang="ts">\nconst c = useCatalogoStore();\nconst aviso = ref("");\nasync function borrar() { try { await c.borrarResena(1); aviso.value = "borrada"; } catch (e) { aviso.value = "fallo: " + e.message; } }\n</'+'script>\n<template>\n  <button @click="c.iniciar()">Iniciar</button> <button @click="c.agregar({ id: 50, nombre: \'Prueba\' })">Agregar</button> <button @click="borrar">Borrar</button>\n  <p id="est">{{ c.estado }} · {{ c.eventos.length }} eventos · {{ c.mensaje }}</p>\n  <p id="jazz">{{ c.buscarEvento(4)?.nombre ?? "sin datos" }}</p>\n  <p id="res">{{ c.resenasDe(1).length }} reseñas</p>\n  <p id="aviso">{{ aviso }}</p>\n</template>';
const CASOS_CS=[
 {desc:"iniciar() carga los 8 eventos",app:APP_CAT,red:api(),pasos:[[10,pinchar("Iniciar")],[700,seLee("listo · 8 eventos","#est")]]},
 {desc:"Llamar tres veces a iniciar() solo pide los eventos una vez",app:APP_CAT,red:api(),pasos:[[10,pinchar("Iniciar")],[20,pinchar("Iniciar")],[700,pinchar("Iniciar")],[1500,peticionesA(/^GET \/eventos$/,1)]]},
 {desc:"buscarEvento(4) encuentra Jazz al Port y resenasDe(1) devuelve 2",app:APP_CAT,red:api(),pasos:[[10,pinchar("Iniciar")],[700,seLee("Jazz al Port","#jazz")],[710,seLee("2 reseñas","#res")]]},
 {desc:"agregar() añade un evento, sin volver a pedir la lista",app:APP_CAT,red:api(),pasos:[[10,pinchar("Iniciar")],[700,pinchar("Agregar")],[710,seLee("9 eventos","#est")],[1400,peticionesA(/^GET \/eventos$/,1)]]},
 {desc:"borrarResena(1) la quita de la página antes de que responda el servidor",app:APP_CAT,red:api(),pasos:[[10,pinchar("Iniciar")],[700,pinchar("Borrar")],[750,seLee("1 reseñas","#res")],[1500,seLee("borrada","#aviso")]]},
 {desc:"Si el servidor falla, la reseña vuelve y quien llama recibe el error",app:APP_CAT,red:api(),pasos:[[10,pinchar("Iniciar")],[700,(c,env)=>{env.red.op.fallo=500; return pinchar("Borrar")();}],[1500,seLee("2 reseñas","#res")],[1510,seLee("fallo: El servidor ha tenido un problema.","#aviso")]]}
];
const contador=n=>seLee("★ "+n,"header");
const CASOS_AP=[
 {desc:"La cabecera muestra cuántos favoritos hay guardados",red:api(),preparar:conAlm(a=>a.local.setItem("festweb-favoritos","[1,4]")),pasos:[[50,contador(2)]]},
 {desc:"El catálogo se carga al arrancar, sea cual sea la dirección",ruta:"/alta",red:api(),pasos:[[700,peticionesA(/^GET \/eventos$/,1)]]},
 {desc:"Al marcar un favorito en la ficha, cambia el contador de la cabecera",ruta:"/eventos/4",red:api(),pasos:[[700,contador(0)],[710,pinchar("☆ Favorito",".ficha")],[720,contador(1)]]}
];
const CASOS_CV=[
 {desc:"Se ven las 8 tarjetas cuando llega el catálogo",red:api(),pasos:[[200,seLee("Cargando los eventos…")],[700,hayTarjetas(8)]]},
 {desc:"La tarjeta marca y desmarca el favorito",red:api(),pasos:[[700,pinchar("☆ Favorito",enTarjeta("Jazz al Port"))],[710,contador(1)],[720,pinchar("★ En favoritos",enTarjeta("Jazz al Port"))],[730,contador(0)]]},
 {desc:"La búsqueda sigue funcionando",red:api(),pasos:[[700,escribirEn("#busqueda","port")],[720,hayTarjetas(1)]]},
 {desc:"Si el servidor falla, «Reintentar» carga el catálogo",red:api({fallo:500}),pasos:[[700,seLee("El servidor ha tenido un problema.")],[710,(c,env)=>{env.red.op.fallo=0; return pinchar("Reintentar")();}],[1400,hayTarjetas(8)]]}
];
const CASOS_FIN=[CASOS_CV[0],CASOS_CV[1],
 {desc:"Ir a una ficha y volver no repite la petición de los eventos",red:api(),pasos:[[700,pinchar("Jazz al Port","#catalogo")],[800,seLee("Jazz al Port","h1")],[900,pinchar("← Volver")],[950,hayTarjetas(8)],[1600,peticionesA(/^GET \/eventos$/,1)]]},
 {desc:"El favorito marcado en el catálogo aparece marcado en la ficha",red:api(),pasos:[[700,pinchar("☆ Favorito",enTarjeta("Jazz al Port"))],[710,pinchar("Jazz al Port","#catalogo")],[800,()=>({ok:!!botonDe("★ En favoritos",qs(".ficha")||doc()),obt:"en la ficha no está marcado"})]]},
 {desc:"El evento que se da de alta aparece en el catálogo sin volver a pedirlo",ruta:"/alta",red:api(),pasos:[[700,()=>{escribirEn("#nombre","Fira del Llibre")(); const s=qs("#categoria"); s.value="Teatro"; s.dispatchEvent(new (win().Event)("change",{bubbles:true})); escribirEn("#localidad","Xest")(); escribirEn("#fecha","2027-05-01")();}],[710,pinchar("Añadir evento","form")],[1500,seLee("Fira del Llibre","h1")],[1510,pinchar("← Volver")],[1560,hayTarjetas(9)],[1570,peticionesA(/^GET \/eventos$/,1)]]},
 {desc:"Si no se puede borrar una reseña, vuelve a su sitio y se avisa",ruta:"/eventos/1",red:api(),pasos:[[700,(c,env)=>{env.red.op.fallo=500; return pinchar("Borrar","#resenas")();}],[1500,()=>({ok:doc().querySelectorAll("#resenas li").length===2,obt:"se ven "+doc().querySelectorAll("#resenas li").length+" reseñas"})],[1510,seLee("No se ha podido borrar la reseña.")]]},
 CASOS_AP[0]];
const ayudaStore=(l,v)=>/return\s*\{/.test(v)?"":"Falta devolver lo que el store comparte: <code>return { … };</code>.";
const desestructura=v=>/const\s*\{[^}]*\b(eventos|estado|total|mensaje)\b[^}]*\}\s*=\s*(use\w+Store\(\)|catalogo|favoritos)\s*;/.test(v)?"Al desestructurar el store, los datos dejan de ser reactivos: se copia el valor de ese momento. Usa <code>storeToRefs()</code>.":"";
const S2='</'+'script>';
const BLOQUES=[
 {id:"partida",titulo:"0. Punto de partida",partida:true,intro:"Este laboratorio continúa el proyecto de la A08.02. (Paso 2.)"},
 {id:"ideas",titulo:"1. ¿Dónde vive cada dato?",intro:"No todo va en un store. (Apartados 7 y 8.)",nota:false},
 {id:"stores",titulo:"2. Los stores",intro:"Dos stores: los favoritos y el catálogo. Escribes la función de configuración: lo que devuelve es lo que comparte. (Pasos 3 y 4.)"},
 {id:"uso",titulo:"3. Usar los stores",intro:"La cabecera y el catálogo leen el mismo estado. (Pasos 3 a 5.)"},
 {id:"integracion",titulo:"4. Integración",intro:"Cambia de vista, marca favoritos y mira en <b>Red simulada</b> cuántas veces se piden los eventos. (Paso 7.)"}
];
const RETOS=[
 {id:"don",b:"ideas",tipo:"clasificar",t:"¿Dónde vive?",opciones:["En el componente (ref)","En un store","En la dirección","Solo en el servidor"],
  req:["Elige dónde guardar cada dato."],
  items:[["Los favoritos, que se ven en la cabecera, en el catálogo y en la ficha",1],["Si el panel del programa está abierto",0],["Qué evento se está viendo",2],["La lista de eventos que usan tres vistas",1],["El texto que se está escribiendo en el formulario de alta",0],["Las contraseñas de otras personas usuarias",3],["La página 2 de los resultados, para poder compartir el enlace",2],["La cesta, que se ve en la cabecera y en su página",1]],
  pista:"¿Lo usa un solo componente? <code>ref</code>. ¿Varias vistas? Store. ¿Debe conservarse en un enlace? Dirección."},
 {id:"teo",b:"ideas",tipo:"test",t:"Cómo funciona un store",
  req:["Responde a las cinco preguntas (apartados 7 y 8)."],
  preguntas:[
   ["Tres componentes llaman a <code>useFavoritosStore()</code>. ¿Cuántos estados hay?",["Uno: todos reciben el mismo store.","Tres: uno por componente.","Depende del orden."],0,"La función de configuración se ejecuta una sola vez, la primera."],
   ["¿Qué problema tiene <code>const { total } = useFavoritosStore();</code>?",["<code>total</code> es una copia del valor actual y no se actualiza.","No compila.","Vacía el store."],0,"Hay que usar <code>storeToRefs()</code>. Las funciones sí se pueden desestructurar."],
   ["En un store escrito con función, ¿qué hace de <i>getter</i>?",["Un <code>computed()</code>","Un <code>watch()</code>","Una función asíncrona"],0,"<code>ref()</code> es el estado, <code>computed()</code> los getters y las funciones son las acciones."],
   ["¿Qué ocurre con el estado de Pinia al recargar la página?",["Se pierde, salvo que se guarde aparte.","Se conserva siempre.","Se envía al servidor."],0,"Está en memoria. Por eso los favoritos se guardan en <code>localStorage</code>."],
   ["¿Por qué <code>borrarResena()</code> vuelve a lanzar el error después de deshacer el cambio?",["Para que la vista que la ha llamado pueda avisar.","Para que se vea en rojo en la consola.","Porque <code>catch</code> lo exige."],0,"El store se ocupa de los datos; el mensaje depende de cada pantalla."]
  ],pista:"Un store se crea una vez y lo comparten todos. Lo que se desestructura deja de seguir los cambios."},
 {id:"fa",b:"stores",tipo:"editor",t:"stores/favoritos.ts",alto:320,
  antes:['import { defineStore } from "pinia";','import { computed, ref, watch } from "vue";'],
  esq:'// 1. Estado: ids, con los favoritos guardados (recuperarFavoritos).\n\n// 2. total (computed) y esFavorito(id).\n\n// 3. alternar(id), con la función alternarFavorito(lista, id).\n\n// 4. Guarda los ids cada vez que cambien (guardarFavoritos).\n\n// 5. Devuelve lo que se comparte.\n',
  req:["Comparte <code>ids</code>, <code>total</code>, <code>esFavorito</code> y <code>alternar</code>.","Se guarda solo: ningún componente llama a <code>guardarFavoritos()</code>."],
  pista:"<code>alternarFavorito()</code> devuelve una lista nueva: <code>ids.value = alternarFavorito(ids.value, id);</code>. Para guardar: <code>watch(ids, guardarFavoritos);</code>.",
  casos:()=>CASOS_FA,chk:chkVue("fa",CASOS_FA,(l,v)=>ayudaStore(l,v)||(l[0].ok&&!l[4].ok?"Falta guardar los cambios con <code>watch(ids, guardarFavoritos)</code>.":l[0].ok&&!l[3].ok?"El valor inicial debe ser <code>recuperarFavoritos()</code>.":""),v=>/alternarFavorito\(/.test(v)&&!/ids\.value\s*=/.test(v)?"<code>alternarFavorito()</code> no cambia la lista que recibe: devuelve otra. Guárdala en <code>ids.value</code>.":"",prueba)},
 {id:"cs",b:"stores",tipo:"editor",t:"stores/catalogo.ts",alto:640,
  antes:['import { defineStore } from "pinia";','import { ref } from "vue";'],
  esq:'const eventos = ref<IEvento[]>([]);\nconst resenas = ref<IResena[]>([]);\nlet iniciado = false;\n\nconst { estado, mensaje, cargar, cancelar } = usePeticion(async (signal) => {\n  const catalogo = await cargarCatalogo(signal);\n  eventos.value = catalogo.eventos;\n  resenas.value = catalogo.resenas;\n});\n\nfunction iniciar(): void {\n  // 1. Carga el catálogo solo la primera vez.\n}\n\n// 2. buscarEvento(id) y resenasDe(eventoId).\n\nfunction agregar(evento: IEvento): void {\n  // 3. Añade el evento a la lista.\n}\n\nasync function borrarResena(id: number): Promise<void> {\n  // 4. Borrado optimista: quítala, avisa al servidor con eliminarResena(id)\n  //    y, si falla, recupera la lista y vuelve a lanzar el error.\n}\n\n// 5. Devuelve lo que se comparte.\n',
  req:["Comparte <code>eventos</code>, <code>resenas</code>, <code>estado</code>, <code>mensaje</code>, <code>iniciar</code>, <code>cargar</code>, <code>cancelar</code>, <code>buscarEvento</code>, <code>resenasDe</code>, <code>agregar</code> y <code>borrarResena</code>.","<code>iniciar()</code> se puede llamar desde varios sitios: solo pide los datos una vez.","El borrado es optimista, como en la A07.02."],
  pista:"En <code>catch (error)</code>: primero <code>resenas.value = anteriores;</code> y después <code>throw error;</code>.",
  casos:()=>CASOS_CS,chk:chkVue("cs",CASOS_CS,(l,v)=>ayudaStore(l,v)||(l[0].ok&&!l[1].ok?"Usa la variable <code>iniciado</code>: si ya es <code>true</code>, no cargues otra vez.":l[4].ok&&!l[5].ok?"Falta volver a lanzar el error con <code>throw error</code> después de recuperar la lista.":""),null,prueba)},
 {id:"ap",b:"uso",tipo:"editor",t:"App.vue",alto:420,
  esq:FUENTES["App3.vue"].replace(/const catalogo[\s\S]*?iniciar\);\n/,'// 1. Obtén «total» del store de favoritos, sin perder la reactividad.\n\n// 2. Inicia el catálogo cuando se monte la aplicación.\n').replace("★ {{ total }}","★"),
  req:["La cabecera muestra <code>★ 2</code> si hay dos favoritos.","El catálogo se inicia en <code>onMounted()</code>: así está disponible en todas las vistas."],
  pista:"<code>const { total } = storeToRefs(useFavoritosStore());</code> y <code>onMounted(catalogo.iniciar);</code>",
  casos:()=>CASOS_AP,chk:chkVue("ap",CASOS_AP,null,desestructura)},
 {id:"cv",b:"uso",tipo:"editor",t:"CatalogoView.vue",alto:620,
  esq:FUENTES["CatalogoView3.vue"].replace(/const catalogo = [\s\S]*?storeToRefs\(catalogo\);\n/,'// 1. Los dos stores: catalogo y favoritos.\n\n// 2. eventos, estado y mensaje, como referencias.\n').replace(' :es-favorito="favoritos.esFavorito(evento.id)" @favorito="favoritos.alternar"',' :es-favorito="false"').replace("<template v-else>",'<template v-else>\n      <!-- 3. Conecta en la tarjeta :es-favorito y @favorito con el store. -->'),
  req:["La vista ya no pide datos: los lee del store del catálogo.","La tarjeta muestra si el evento es favorito y, al pulsar, lo cambia en el store."],
  pista:"<code>const { eventos, estado, mensaje } = storeToRefs(catalogo);</code>. En la plantilla: <code>:es-favorito=\"favoritos.esFavorito(evento.id)\" @favorito=\"favoritos.alternar\"</code>.",
  casos:()=>CASOS_CV,chk:chkVue("cv",CASOS_CV,null,desestructura)},
 {id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 7",req:["Se ejecutan las pruebas sobre <b>tu</b> código."],pista:"Revisa qué prueba falla y vuelve al reto correspondiente.",
  casos:()=>CASOS_FIN,chk:chkVue(null,CASOS_FIN)}
];
