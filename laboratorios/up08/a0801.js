/* ================= A08.01 · Piezas reutilizables ================= */
const LAB={id:"A08.01",parte:"a0801",unidad:"UP08",titulo:"Laboratorio de componentes",subtitulo:"Piezas reutilizables",KEY:"dwec-a0801-lab-v1",
  cadena:[],propias:["be","pc","up","pp"],bloqueFinal:"integracion",siguiente:"A08.02",ejemploLibre:'usePeticion(cargarCatalogo)'};
const MONTAJE={fijos:{App:"App1",EventoCard:"EventoCard1",EstadoCarga:"EstadoCarga"}};
programa=montar8(MONTAJE); const prueba=montarPrueba(MONTAJE);

const CASOS_BE=[
 {desc:"Al escribir «port» se ve 1 tarjeta",red:api(),pasos:[[700,hayTarjetas(8)],[710,escribirEn("#busqueda","port")],[720,hayTarjetas(1)]]},
 {desc:"Al elegir la categoría Teatro se ven 2 tarjetas",red:api(),pasos:[[700,escribirEn("#filtro-categoria","Teatro")],[720,hayTarjetas(2)]]},
 {desc:"«Solo con entradas» oculta los eventos agotados",red:api(),pasos:[[700,escribirEn("#solo-disponibles",true)],[720,hayTarjetas(6)]]},
 {desc:"Al ordenar por precio, de mayor a menor, el primero es Medusa Festival",red:api(),pasos:[[700,escribirEn("#orden","precio-desc")],[720,()=>({ok:titulos()[0]==="Medusa Festival",obt:"el primero es "+titulos()[0]})]]},
 {desc:"Si el componente padre vacía la búsqueda, el campo también se vacía",app:'<script setup lang="ts">\nconst t = ref("jazz"), c = ref(""), o = ref("fecha"), s = ref(false);\n</'+'script>\n<template>\n  <BuscadorEventos v-model:texto="t" v-model:categoria="c" v-model:orden="o" v-model:solo-disponibles="s" :categorias="[]" />\n  <button @click="t = \'\'">Vaciar</button>\n</template>',
  pasos:[[10,()=>({ok:(qs("#busqueda")||{}).value==="jazz",obt:"el campo muestra «"+((qs("#busqueda")||{}).value??"")+"» en lugar de «jazz»"})],[20,pinchar("Vaciar")],[30,()=>({ok:qs("#busqueda").value==="",obt:"el campo sigue con «"+qs("#busqueda").value+"»"})]]}
];
const APP_PANEL=(dentro,attrs)=>'<script setup lang="ts">\nconst abierto = ref(true);\n</'+'script>\n<template>\n  <PanelContenido v-if="abierto" titulo="Programa de Jazz al Port"'+(attrs||"")+' @cerrar="abierto = false">'+dentro+'</PanelContenido>\n  <p v-else>Panel cerrado</p>\n</template>';
const CASOS_PC=[
 {desc:"Muestra el título que recibe, en un <h2>",app:APP_PANEL("<p>20:00 · Apertura</p>"),pasos:[[10,seLee("Programa de Jazz al Port","h2")]]},
 {desc:"Muestra el contenido que se escribe entre sus etiquetas",app:APP_PANEL("<p>20:00 · Apertura</p>"),pasos:[[10,seLee("20:00 · Apertura")]]},
 {desc:"Sin contenido, se lee «No hay nada que mostrar.»",app:APP_PANEL(""),pasos:[[10,seLee("No hay nada que mostrar.")]]},
 {desc:"El botón de cerrar avisa al componente padre con el evento «cerrar»",app:APP_PANEL("<p>x</p>"),pasos:[[10,()=>{const b=qs(".panel__cerrar, [aria-label=Cerrar]"); if(!b)return {ok:false,obt:"no aparece el botón de cerrar"}; pincharEl(b);}],[20,seLee("Panel cerrado")]]},
 {desc:"El slot «acciones» aparece al pie del panel",app:APP_PANEL("<p>x</p><template #acciones><button>Reintentar</button></template>"),pasos:[[10,seLee("Reintentar",".panel__acciones")]]},
 {desc:"Si nadie usa el slot «acciones», no hay pie",app:APP_PANEL("<p>x</p>"),pasos:[[10,()=>({ok:!qs(".panel__acciones"),obt:"aparece un pie vacío"})]]}
];
const enAmbito=(F,env,f,limite)=>{const W=win(), amb=W.Vue.effectScope(); env.ambito=amb; let x; amb.run(()=>{x=F.usePeticion(f,limite);}); env.x=x; return x;};
const faltaEnRetorno=x=>["datos","estado","mensaje","cargar","cancelar"].filter(k=>!x||x[k]===undefined);
const retardo=(env,ms,v,signal)=>new Promise((res,rej)=>{env.poner(()=>res(v),ms,[],false); if(signal)signal.addEventListener("abort",()=>rej(signal.reason));});
const foto=(x)=>x.estado.value+" · datos: "+describir(x.datos.value)+" · mensaje: «"+x.mensaje.value+"»";
const conEstado=(e,d,m)=>(r,env)=>{const x=env.x, f=faltaEnRetorno(x); if(f.length)return {ok:false,obt:"no devuelve "+f.join(", ")}; return {ok:x.estado.value===e&&(d===undefined||JSON.stringify(x.datos.value)===JSON.stringify(d))&&(m===undefined||x.mensaje.value===m),obt:foto(x)};};
CASOS_AS.up=[
 {desc:"Antes de terminar, el estado es «cargando»",llamar:(F,env)=>{const x=enAmbito(F,env,s=>retardo(env,600,[1,2],s)); x.cargar(); return undefined;},ver:conEstado("cargando",null)},
 {desc:"Cuando llega la respuesta: «listo», con los datos",llamar:(F,env)=>enAmbito(F,env,s=>retardo(env,600,[1,2],s)).cargar(),ver:conEstado("listo",[1,2],"")},
 {desc:"Si la petición falla: «error», con el texto de mensajeDeError()",llamar:(F,env)=>enAmbito(F,env,()=>win().Promise.reject(new (win().Error)("El servidor ha tenido un problema."))).cargar(),ver:conEstado("error",undefined,"El servidor ha tenido un problema.")},
 {desc:"Con limite = 2000, a los 2 segundos: «La petición ha tardado demasiado.»",llamar:(F,env)=>enAmbito(F,env,s=>retardo(env,5000,[1],s),2000).cargar(),ver:(r,env)=>{const a=conEstado("error",undefined,"La petición ha tardado demasiado.")(r,env); return {ok:a.ok&&r.t===2000,obt:a.obt+(r.t===undefined?"":" a los "+r.t+" ms")};}},
 {desc:"Dos cargas seguidas: se queda la respuesta de la última",llamar:(F,env)=>{let n=0; const x=enAmbito(F,env,()=>{n++; return retardo(env,n===1?900:300,"respuesta "+n);}); x.cargar(); return Promise.resolve().then(()=>x.cargar()).then(()=>retardo(env,2000));},ver:conEstado("listo","respuesta 2")},
 {desc:"Al desmontar el componente, cancela la petición pendiente",llamar:(F,env)=>{const x=enAmbito(F,env,s=>{env.senal=s; return retardo(env,600,1,s);}); x.cargar(); return retardo(env,100).then(()=>{env.ambito.stop();});},ver:(r,env)=>({ok:!!env.senal&&env.senal.aborted,obt:env.senal?"la señal no se ha cancelado":"la función que pide los datos no recibe la señal"})}
];
AYUDA_AS.up=(l,v)=>{
 if(l[0].ok&&!l[1].ok&&!/await\s+pedirDatos|pedirDatos\([^)]*\)\s*\.then/.test(v))return "Espera la respuesta: <code>const recibidos = await pedirDatos(actual.signal);</code>.";
 if(l[1].ok&&!l[2].ok)return "Captura el error, guarda <code>mensajeDeError(error)</code> en <code>mensaje</code> y cambia el estado.";
 if(l[1].ok&&!l[3].ok)return "Programa con <code>setTimeout()</code> la cancelación a los <code>limite</code> milisegundos, con <code>new Error(\"La petición ha tardado demasiado.\")</code> como motivo.";
 if(l[1].ok&&!l[4].ok)return "La respuesta antigua llega la última y pisa a la nueva. Antes de guardar, comprueba que tu control sigue siendo el actual: <code>if (actual === control)</code>.";
 if(l[4].ok&&!l[5].ok)return "Falta <code>onScopeDispose(cancelar)</code>: se ejecuta cuando desaparece el componente que usa el composable.";
 return "";
};
const CASOS_PP=[
 {desc:"«Programa» en Festival Mediterránea muestra sus actuaciones",red:api(),pasos:[[700,pinchar("Programa",enTarjeta("Festival Mediterránea"))],[1400,seLee("20:30 · Orquesta del Grau (Principal)",".panel")],[1410,seLee("Programa de Festival Mediterránea",".panel h2")]]},
 {desc:"Mientras llega, se lee «Cargando el programa…»",red:api(),pasos:[[700,pinchar("Programa",enTarjeta("Festival Mediterránea"))],[900,seLee("Cargando el programa…",".panel")]]},
 {desc:"Si el evento no tiene programa, se avisa",red:api(),pasos:[[700,pinchar("Programa",enTarjeta("Jazz al Port"))],[1400,seLee("Este evento todavía no tiene programa.",".panel")]]},
 {desc:"Con el panel abierto, al elegir otro evento se carga su programa",red:api(),pasos:[[700,pinchar("Programa",enTarjeta("Jazz al Port"))],[1400,pinchar("Programa",enTarjeta("Festival Mediterránea"))],[2100,seLee("Apertura de puertas",".panel")]]},
 {desc:"Si el servidor falla, se ve el error y «Reintentar» lo soluciona",red:api(),pasos:[[700,(c,env)=>{env.red.op.fallo=500; return pinchar("Programa",enTarjeta("Festival Mediterránea"))();}],[1400,seLee("El servidor ha tenido un problema.",".panel")],[1410,(c,env)=>{env.red.op.fallo=0; return pinchar("Reintentar",".panel__acciones")();}],[2100,seLee("Orquesta del Grau",".panel")]]},
 {desc:"Al cerrarlo, desaparece",red:api(),pasos:[[700,pinchar("Programa",enTarjeta("Jazz al Port"))],[1400,()=>pincharEl(qs(".panel__cerrar"))],[1410,()=>({ok:!qs(".panel"),obt:"el panel sigue abierto"})]]}
];
const CABECERA_SFC='<script setup lang="ts">\n', FIN_S='</'+'script>\n\n';
const BLOQUES=[
 {id:"ideas",titulo:"1. Cinco vías",intro:"Qué herramienta corresponde a cada necesidad de comunicación entre componentes. (Apartados 2, 3 y 4.)",nota:false},
 {id:"modelo",titulo:"2. v-model",intro:"El buscador sale de <code>App.vue</code> y se convierte en un componente. Escribes el archivo <code>.vue</code> completo: el laboratorio lo ejecuta con Vue de verdad. (Paso 3.)",nota:false},
 {id:"slots",titulo:"3. Slots",intro:"Un panel que sirve para cualquier contenido. (Paso 4.)",nota:false},
 {id:"composable",titulo:"4. Composable",intro:"La lógica de las peticiones, en un solo sitio. (Pasos 5 y 6.)"},
 {id:"integracion",titulo:"5. Integración",intro:"Todas las piezas juntas. Cambia la situación en <b>Red simulada</b> y comprueba cómo responde el panel del programa. (Paso 7.)"}
];
const RETOS=[
 {id:"via",b:"ideas",tipo:"clasificar",t:"¿Qué herramienta?",opciones:["Prop","Evento (emit)","v-model","Slot","Composable"],
  req:["Elige la herramienta más adecuada para cada caso."],
  items:[["La tarjeta necesita saber qué evento muestra",0],["El panel avisa de que se ha pulsado «Cerrar»",1],["Un campo del buscador lee y cambia el texto que guarda el componente padre",2],["Cada página decide qué contenido va dentro del panel",3],["Dos componentes repiten el mismo código para pedir datos y controlar el estado",4],["El formulario comunica el evento que se acaba de crear",1],["La tarjeta recibe si el evento es favorito, para mostrar la estrella",0],["La página añade sus propios botones al pie de un diálogo genérico",3]],
  pista:"Baja un dato: prop. Sube un aviso: evento. Las dos cosas a la vez: <code>v-model</code>. Baja un trozo de plantilla: slot. Se comparte lógica, sin plantilla: composable."},
 {id:"con",b:"ideas",tipo:"test",t:"Antes de escribir",
  req:["Responde a las cinco preguntas (apartados 2, 3 y 4)."],
  preguntas:[
   ["¿A qué equivale <code>&lt;BuscadorEventos v-model:texto=\"busqueda\" /&gt;</code>?",["A la prop <code>:texto</code> y al evento <code>@update:texto</code>.","A la prop <code>:texto</code>, sin eventos.","A una variable global compartida."],0,"<code>defineModel(\"texto\")</code> declara por dentro esa prop y ese evento."],
   ["¿Qué pasa si un componente hace <code>props.evento = otro</code>?",["No cambia nada y Vue avisa: las props son de solo lectura.","Cambia el dato también en el componente padre.","Se crea una copia local."],0,"Quien tiene el dato es el padre: el hijo le pide el cambio con un evento."],
   ["¿Cuándo se ve lo que hay escrito dentro de <code>&lt;slot&gt;…&lt;/slot&gt;</code>?",["Cuando quien usa el componente no envía contenido.","Siempre, antes del contenido recibido.","Nunca: es un comentario."],0,"Es el contenido por defecto."],
   ["Dos componentes llaman a <code>usePeticion()</code>. ¿Comparten el estado?",["No: cada llamada crea sus propias referencias.","Sí: es la misma función.","Solo si están en la misma página."],0,"Las <code>ref()</code> se crean dentro de la función, en cada llamada. Para compartir estado se usa un store."],
   ["¿Dónde se puede llamar a un composable que usa <code>onScopeDispose()</code>?",["Al principio de <code>&lt;script setup&gt;</code>, de forma síncrona.","Dentro de un <code>setTimeout()</code>.","En la plantilla, en cada repintado."],0,"Vue tiene que saber qué componente lo usa para limpiar cuando desaparezca."]
  ],pista:"Las props bajan, los eventos suben. Un composable es una función normal: cada llamada empieza de cero."},
 {id:"be",b:"modelo",tipo:"editor",t:"BuscadorEventos.vue",alto:560,
  esq:CABECERA_SFC+'const props = defineProps<{ categorias: readonly string[] }>();\n\n// 1. Declara los cuatro modelos: texto, categoria, orden y soloDisponibles.\n'+FIN_S+
   FUENTES["BuscadorEventos.vue"].split("</script>\n\n")[1].replace(/ v-model="\w+"/g,""),
  req:["Declara cuatro modelos con <code>defineModel()</code>: <code>texto</code> y <code>categoria</code> (<code>string</code>), <code>orden</code> (<code>CriterioOrden</code>) y <code>soloDisponibles</code> (<code>boolean</code>).","Conecta cada campo de la plantilla con su modelo. El componente no filtra ni guarda nada: eso sigue en el padre."],
  pista:"<code>const texto = defineModel&lt;string&gt;(\"texto\", { required: true });</code> y, en la plantilla, <code>&lt;input id=\"busqueda\" v-model=\"texto\" … /&gt;</code>.",
  casos:()=>CASOS_BE,chk:chkVue("be",CASOS_BE,(l,v)=>{const m=[...v.matchAll(/defineModel[^(]*\(\s*["'](\w+)/g)].map(x=>x[1]), f=["texto","categoria","orden","soloDisponibles"].filter(x=>!m.includes(x));
    if(/defineModel[^(]*\(\s*[{)]/.test(v))return "Con varios modelos, cada uno necesita su nombre: <code>defineModel&lt;string&gt;(\"texto\")</code>.";
    if(f.length)return "Falta declarar: <code>"+f.join("</code>, <code>")+"</code>."; if((v.match(/v-model/g)||[]).length<4)return "Hay campos sin <code>v-model</code> en la plantilla."; return "";},null,prueba)},
 {id:"pc",b:"slots",tipo:"editor",t:"PanelContenido.vue",alto:400,
  esq:CABECERA_SFC+'import { useId } from "vue";\n\n// 1. Declara la prop titulo y el evento cerrar.\n\nconst idTitulo = useId();\n'+FIN_S+'<template>\n  <section class="panel" :aria-labelledby="idTitulo">\n    <header class="panel__cabecera">\n      <h2 :id="idTitulo"></h2>\n      <button class="panel__cerrar" type="button" aria-label="Cerrar">✕</button>\n    </header>\n\n    <!-- 2. Contenido del panel. Por defecto: <p>No hay nada que mostrar.</p> -->\n\n    <!-- 3. Pie con el slot «acciones», solo si alguien lo usa. -->\n    <footer class="panel__acciones">\n    </footer>\n  </section>\n</template>',
  req:["Recibe <code>titulo</code> y emite <code>cerrar</code>.","Tiene un slot por defecto, con un texto para cuando no llega contenido, y otro con nombre: <code>acciones</code>.","El pie solo existe si alguien usa el slot <code>acciones</code>."],
  pista:"Slot con contenido por defecto: <code>&lt;slot&gt;&lt;p&gt;…&lt;/p&gt;&lt;/slot&gt;</code>. Con nombre: <code>&lt;slot name=\"acciones\"&gt;&lt;/slot&gt;</code>. Para saber si se usa: <code>v-if=\"$slots.acciones\"</code>.",
  casos:()=>CASOS_PC,chk:chkVue("pc",CASOS_PC,l=>l.slice(0,5).every(x=>x.ok)?"El pie debe depender de que exista el slot: <code>v-if=\"$slots.acciones\"</code>.":"",null,prueba)},
 {id:"up",b:"composable",tipo:"editor",t:"usePeticion()",alto:520,
  antes:['import { onScopeDispose, ref, shallowRef } from "vue";','export type EstadoPeticion = "cargando" | "listo" | "error";'],
  esq:'const datos = shallowRef<T | null>(null);\nconst estado = ref<EstadoPeticion>("cargando");\nconst mensaje = ref("");\nlet control: AbortController | null = null;\n\nasync function cargar(): Promise<void> {\n  control?.abort();\n\n  const actual = new AbortController();\n  control = actual;\n\n  // 1. Cancela la petición cuando pasen «limite» milisegundos.\n\n  // 2. Pide los datos con la señal y actualiza datos, estado y mensaje.\n  //    Si mientras tanto ha empezado otra carga, no cambies nada.\n\n}\n\nfunction cancelar(): void {\n  control?.abort();\n}\n\n// 3. Cancela la petición cuando desaparezca el componente.\n\nreturn { datos, estado, mensaje, cargar, cancelar };',
  req:["<code>cargar()</code> pasa por «cargando» y termina en «listo» o en «error».","Si tarda más que <code>limite</code>, cancela con <code>new Error(\"La petición ha tardado demasiado.\")</code>.","Solo la última carga puede cambiar el estado.","Al desaparecer el componente, cancela lo pendiente."],
  pista:"Es <code>iniciarCatalogo()</code> de la UP07, sin nada propio de los eventos. La comprobación <code>if (actual === control)</code> va antes de guardar los datos y antes de guardar el error.",
  casos:()=>CASOS_AS.up,chk:chkAsync("up")},
 {id:"pp",b:"composable",tipo:"editor",t:"PanelPrograma.vue",alto:560,
  esq:CABECERA_SFC+'import { watch } from "vue";\n\nimport { usePeticion } from "../composables/usePeticion";\nimport type { IEvento } from "../domain/IEvento";\nimport { cargarPrograma } from "../services/catalogo";\nimport PanelContenido from "./PanelContenido.vue";\n\nconst props = defineProps<{ evento: IEvento }>();\nconst emit = defineEmits<{ cerrar: [] }>();\n\n// 1. Prepara la petición del programa con usePeticion().\n\n// 2. Cárgalo ahora y cada vez que cambie props.evento.id.\n'+FIN_S+'<template>\n  <PanelContenido :titulo="`Programa de ${props.evento.nombre}`" @cerrar="emit(\'cerrar\')">\n    <!-- 3. Según el estado: aviso de carga, error, aviso de que no hay programa o lista. -->\n\n    <!-- 4. Si hay error, botón «Reintentar» en el slot «acciones». -->\n  </PanelContenido>\n</template>',
  req:["Usa <code>usePeticion()</code> con <code>cargarPrograma(id, signal)</code>.","Textos: <code>Cargando el programa…</code>, <code>Este evento todavía no tiene programa.</code> y, en cada elemento de la lista, <code>20:30 · Orquesta del Grau (Principal)</code>.","Si falla, muestra el mensaje y un botón <code>Reintentar</code> en el slot <code>acciones</code>."],
  pista:"<code>watch(() =&gt; props.evento.id, cargar, { immediate: true });</code>. El slot con nombre y con condición: <code>&lt;template v-if=\"estado === 'error'\" #acciones&gt;</code>.",
  casos:()=>CASOS_PP,chk:chkVue("pp",CASOS_PP,(l,v)=>{
   if(/onMounted\(/.test(v)&&!l[3].ok)return "<code>onMounted()</code> solo se ejecuta una vez: si el panel sigue abierto y cambia el evento, no vuelve a cargar. Usa <code>watch</code> con <code>immediate: true</code>.";
   if(/watch\(\s*props\.evento\.id/.test(v))return "<code>watch</code> necesita una función que lea la prop: <code>() =&gt; props.evento.id</code>.";
   if(l[0].ok&&!l[2].ok)return "Distingue «sin datos todavía» de «lista vacía»: <code>datos?.length === 0</code>."; return "";})},
 {id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 7",req:["Se ejecutan las pruebas de la página sobre <b>tus</b> cuatro piezas juntas."],pista:"Revisa qué prueba falla y vuelve al reto correspondiente.",
  casos:()=>CASOS_BE.slice(0,4).concat(CASOS_PP),chk:chkVue(null,CASOS_BE.slice(0,4).concat(CASOS_PP))}
];
