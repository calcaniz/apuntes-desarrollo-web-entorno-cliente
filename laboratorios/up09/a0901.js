/* ================= A09.01 · Reglas que se reutilizan ================= */
const LAB={id:"A09.01",parte:"a0901",unidad:"UP09",titulo:"Laboratorio de formularios",subtitulo:"Reglas que se reutilizan",KEY:"dwec-a0901-lab-v1",
  cadena:[],propias:["rg","uf","cf","fe"],bloqueFinal:"integracion",siguiente:"A09.02",ejemploLibre:'enteroEntre(1, 100)("101")'};
const MONTAJE={fijos:{CatalogoView:"CatalogoView3"}};
programa=montar9(MONTAJE); const prueba=montarPrueba9(MONTAJE);
rutaInicial="/alta";   // la página de la izquierda empieza en el formulario

CASOS_AS.rg=[
 dev('obligatorio()("   ")',F=>F.obligatorio()("   "),"Este dato es obligatorio."),
 dev('obligatorio("Elige una categoría.")("")',F=>F.obligatorio("Elige una categoría.")(""),"Elige una categoría."),
 dev('longitudMinima(3)("ab")',F=>F.longitudMinima(3)("ab"),"Escribe al menos 3 caracteres."),
 dev('longitudMinima(3)("  ab  ")',F=>F.longitudMinima(3)("  ab  "),"Escribe al menos 3 caracteres."),
 dev('longitudMinima(3)("abc")',F=>F.longitudMinima(3)("abc"),""),
 dev('enteroEntre(1, 100)("1")',F=>F.enteroEntre(1,100)("1"),""),
 dev('enteroEntre(1, 100)("100")',F=>F.enteroEntre(1,100)("100"),""),
 dev('enteroEntre(1, 100)("101")',F=>F.enteroEntre(1,100)("101"),"Escribe un número entero entre 1 y 100."),
 conError('enteroEntre(1, 100)("2.5")',F=>F.enteroEntre(1,100)("2.5"),true),
 conError('enteroEntre(1, 100)("abc")',F=>F.enteroEntre(1,100)("abc"),true),
 conError("desdeHoy() con la fecha de hoy",F=>F.desdeHoy()(fechaLocal(0)),false),
 conError("desdeHoy() con la fecha de mañana",F=>F.desdeHoy()(fechaLocal(1)),false),
 dev("desdeHoy() con la fecha de ayer",F=>F.desdeHoy()(fechaLocal(-1)),"La fecha no puede ser anterior a hoy."),
 dev('primerError("", [obligatorio(), longitudMinima(3)])',F=>F.primerError("",[F.obligatorio(),F.longitudMinima(3)]),"Este dato es obligatorio."),
 dev('primerError("ab", [obligatorio(), longitudMinima(3)])',F=>F.primerError("ab",[F.obligatorio(),F.longitudMinima(3)]),"Escribe al menos 3 caracteres."),
 dev('primerError("abc", [obligatorio(), longitudMinima(3)])',F=>F.primerError("abc",[F.obligatorio(),F.longitudMinima(3)]),""),
 dev("primerError() no ejecuta las reglas que siguen a la que falla: reglas ejecutadas",F=>{let n=0; F.primerError("",[()=>{n++; return "x";},()=>{n++; return "y";}]); return n;},1)
];
AYUDA_AS.rg=(l,v)=>{
 const x=l.filter(y=>!y.ok).map(y=>y.obt).join(" ");
 if(/undefined/.test(x))return "Una regla siempre devuelve un texto: el mensaje del error o <code>\"\"</code>. Si usas llaves en la función flecha, no olvides <code>return</code>.";
 if(l[2].ok&&!l[3].ok)return "Los espacios de los extremos no cuentan: usa <code>valor.trim().length</code>.";
 if(!l[8].ok&&l[5].ok)return "<code>Number(\"2.5\")</code> es un número, pero no entero: usa <code>Number.isInteger()</code>.";
 if(!l[10].ok)return "Hoy es válido. Compara el texto <code>AAAA-MM-DD</code> con <code>new Date().toLocaleDateString(\"sv-SE\")</code>, que da la fecha local en ese formato.";
 if(!l[16].ok&&l[13].ok)return "Sal de la función en cuanto encuentres un error: <code>return</code> dentro de <code>for…of</code>. Con <code>forEach()</code> o <code>map()</code> se ejecutan todas.";
 return "";
};

/* useFormulario: dentro de un ámbito de Vue, como en un componente */
const INICIALES=()=>({nombre:"",localidad:""});
const usando=f=>async(F,env)=>{const W=win(), amb=W.Vue.effectScope(); let x; amb.run(()=>{x=F.useFormulario(INICIALES(),{nombre:[F.obligatorio(),F.longitudMinima(3)]});});
  const falta=["datos","errores","esValido","errorDe","tocar","validar","ponerErrores","reiniciar"].filter(k=>!x||x[k]===undefined); if(falta.length)throw new Error("no devuelve "+falta.join(", "));
  try{return await f(x,W.Vue.nextTick);}finally{amb.stop();}};
CASOS_AS.uf=[
 dev("Al empezar: esValido",usando(x=>x.esValido.value),false),
 dev('Al empezar, sin tocar nada: errorDe("nombre")',usando(x=>x.errorDe("nombre")),""),
 dev('Después de tocar("nombre"): errorDe("nombre")',usando(x=>{x.tocar("nombre"); return x.errorDe("nombre");}),"Este dato es obligatorio."),
 dev('Al corregirlo, el error desaparece: errorDe("nombre")',usando(x=>{x.tocar("nombre"); x.datos.nombre="Nits"; return x.errorDe("nombre");}),""),
 dev("validar() con errores",usando(x=>x.validar()),false),
 dev('Después de validar(), se ven todos los errores: errorDe("nombre")',usando(x=>{x.validar(); return x.errorDe("nombre");}),"Este dato es obligatorio."),
 dev("validar() con datos correctos",usando(x=>{x.datos.nombre="Nits"; return x.validar();}),true),
 dev('Error del servidor, sin tocar el campo: errorDe("nombre")',usando(x=>{x.datos.nombre="Nits"; x.ponerErrores({nombre:"Ya existe."}); return x.errorDe("nombre");}),"Ya existe."),
 dev("Al cambiar ese campo, se borra el error del servidor",usando(async(x,tic)=>{x.datos.nombre="Nits"; await tic(); x.ponerErrores({nombre:"Ya existe."}); x.datos.nombre="Nits al Castell"; await tic(); return x.errorDe("nombre");}),""),
 dev("reiniciar() recupera los valores iniciales",usando(x=>{x.datos.nombre="Nits"; x.datos.localidad="Xàtiva"; x.reiniciar(); return Object.assign({},x.datos);}),{nombre:"",localidad:""}),
 dev("Después de reiniciar(), no se ven errores",usando(x=>{x.validar(); x.reiniciar(); return x.errorDe("nombre");}),"")
];
AYUDA_AS.uf=(l,v)=>{
 if(l[0].ok&&!l[1].ok)return "El error existe, pero todavía no se enseña: comprueba en <code>errorDe()</code> si <code>tocados.value</code> incluye el campo.";
 if(l[4].ok&&!l[5].ok)return "<code>validar()</code> tiene que marcar como tocados todos los campos: <code>campos.forEach(tocar);</code>.";
 if(l[6].ok&&!l[7].ok)return "Si el campo no tiene un error propio, <code>errorDe()</code> debe devolver el del servidor: <code>propio ?? delServidor.value[campo] ?? \"\"</code>.";
 if(l[7].ok&&!l[8].ok)return "Falta el <code>watch</code> de cada campo: cuando cambia, se borra <code>delServidor.value[campo]</code>.";
 if(!l[9].ok)return "<code>datos</code> es un objeto reactivo: no lo sustituyas por otro. Copia los valores con <code>Object.assign(datos, iniciales)</code>.";
 return "";
};

const APP_CAMPO='<script setup lang="ts">\nconst error = ref("");\nconst valor = ref("");\n</'+'script>\n<template>\n  <CampoFormulario v-slot="{ atributos }" etiqueta="Nombre" ayuda="Como en el cartel" :error="error"><input v-bind="atributos" v-model="valor" /></CampoFormulario>\n  <CampoFormulario v-slot="{ atributos }" etiqueta="Localidad" error=""><input v-bind="atributos" /></CampoFormulario>\n  <button @click="error = \'Falta el nombre.\'">Poner error</button>\n</template>';
const CASOS_CF=[
 {desc:"La etiqueta «Nombre» está unida a su campo",app:APP_CAMPO,pasos:[[10,()=>campoDe("Nombre")?{ok:true}:SIN_CAMPO("Nombre")]]},
 {desc:"Cada campo tiene un identificador distinto",app:APP_CAMPO,pasos:[[10,()=>{const a=campoDe("Nombre"), b=campoDe("Localidad"); return {ok:!!a&&!!b&&a!==b&&a.id!==b.id,obt:a&&b?"los dos campos tienen el mismo id":"falta unir una etiqueta con su campo"};}]]},
 {desc:"Sin error, se lee la ayuda y aria-invalid es false",app:APP_CAMPO,pasos:[[10,conNota("Nombre","Como en el cartel")],[20,marcado("Nombre",false)]]},
 {desc:"Con error, se lee el error en lugar de la ayuda",app:APP_CAMPO,pasos:[[10,pinchar("Poner error")],[20,conNota("Nombre","Falta el nombre.")],[30,noSeLee("Como en el cartel")]]},
 {desc:"Con error, aria-invalid es true y la nota tiene la clase error-campo",app:APP_CAMPO,pasos:[[10,pinchar("Poner error")],[20,marcado("Nombre",true)],[30,seLee("Falta el nombre.",".error-campo")]]},
 {desc:"Una sola nota por campo: no aparecen errores vacíos",app:APP_CAMPO,pasos:[[10,numErrores(0)],[20,pinchar("Poner error")],[30,numErrores(1)]]}
];
const alta=(desc,pasos,red)=>({desc,ruta:"/alta",red:red||api(),pasos});
const CASOS_FE=[
 alta("Al abrir el formulario no se ve ningún error",[[700,()=>campoDe("Nombre")?{ok:true}:SIN_CAMPO("Nombre")],[710,numErrores(0)]]),
 alta("Al salir del nombre sin escribir, se ve solo su error",[[700,salirDe("Nombre")],[710,conNota("Nombre","Este dato es obligatorio.")],[720,numErrores(1)]]),
 alta("Al enviarlo vacío se ven los 6 errores y no se hace ninguna petición",[[700,enviarAlta],[720,numErrores(6)],[1400,peticionesA(/^POST/,0)]]),
 alta("El foco va al primer campo con error",[[700,()=>teclear("Nombre","Fira del Llibre")()],[710,enviarAlta],[740,focoEn("Categoría")]]),
 alta("La categoría vacía tiene su propio mensaje",[[700,salirDe("Categoría")],[710,conNota("Categoría","Elige una categoría.")]]),
 alta("Un aforo de 0 no es válido",[[700,rellenarAlta({Aforo:"0"})],[710,enviarAlta],[720,conNota("Aforo","Escribe un número entero entre 1 y 100000.")],[1400,peticionesA(/^POST/,0)]]),
 alta("Con datos correctos, envía números y textos sin espacios sobrantes",[[700,rellenarAlta({Nombre:"  Fira del Llibre "})],[710,enviarAlta],[1500,seEnvia({nombre:"Fira del Llibre",categoria:"Teatro",localidad:"Xest, Valencia",fecha:"2099-05-01",precioEntrada:12,aforoTotal:200})],[1510,seLee("Fira del Llibre","h1")]]),
 alta("El error de un campo que envía el servidor aparece junto a ese campo",[[700,rellenarAlta({Nombre:"Nits al Castell",Fecha:"2099-08-21"})],[705,(c,env)=>{env.red.bd.eventos[2].fecha="2099-08-21";}],[710,enviarAlta],[1500,conNota("Nombre","Ya hay un evento con ese nombre en esa fecha.")],[1510,marcado("Nombre",true)]]),
 alta("Si el servidor falla, se avisa y se puede volver a intentar",[[700,rellenarAlta()],[705,(c,env)=>{env.red.op.fallo=500;}],[710,enviarAlta],[1500,seLee("El servidor ha tenido un problema.")],[1510,(c,env)=>{env.red.op.fallo=0; const b=qs("form button"); return {ok:!!b&&!b.disabled,obt:"el botón sigue desactivado"};}]])
];
const S1='<script setup lang="ts">\n', S2='</'+'script>\n\n';
const ESQ_FE=(()=>{
  let t=FUENTES["FormularioEvento1.vue"];
  const campos=t.slice(t.indexOf("    <CampoFormulario v-slot=\"{ atributos }\" etiqueta=\"Categoría\""),t.indexOf("    <button class=\"boton-formulario\""));
  t=t.replace(campos,"    <!-- 3. Los otros cinco campos: Categoría, Localidad, Fecha, Precio y Aforo. -->\n\n");
  t=t.replace(/    categoria: \[obligatorio[\s\S]*?aforoTotal: \[[^\n]*\n/,"    // 1. Reglas de categoria, localidad, fecha, precioEntrada (de 0 a 1000) y aforoTotal (de 1 a 100000).\n");
  return t.replace(/  if \(!validar\(\)\) \{[\s\S]*?\n  \}\n/,"  // 2. Si hay errores, lleva el foco al primer campo con aria-invalid=\"true\" y no envíes nada.\n").replace(/    ponerErrores\([^\n]*\n/,"    // 4. Si es un ErrorApi, muestra los errores de cada campo.\n");
})();
const BLOQUES=[
 {id:"ideas",titulo:"1. ¿Qué error y cuándo?",intro:"Antes de escribir: qué comprueba cada regla y en qué momento se enseña el error. (Apartados 2 y 3.)",nota:false},
 {id:"reglas",titulo:"2. Las reglas",intro:"Funciones pequeñas que devuelven el mensaje del error, o un texto vacío. No saben nada de Vue ni de la página. (Paso 3.)",nota:false},
 {id:"composable",titulo:"3. useFormulario",intro:"El estado de cualquier formulario: datos, errores y cuándo se enseñan. (Paso 4.)"},
 {id:"pantalla",titulo:"4. Los componentes",intro:"Un campo accesible que se repite y el formulario que lo usa. A la izquierda puedes rellenar el formulario de alta. (Pasos 5 y 6.)"},
 {id:"integracion",titulo:"5. Integración",intro:"Las cuatro piezas juntas. Prueba también a enviar el formulario con <b>Red simulada</b> en «El servidor falla». (Paso 7.)"}
];
const RETOS=[
 {id:"cuando",b:"ideas",tipo:"clasificar",t:"¿Cuándo se enseña el error?",opciones:["Al salir del campo","Al pulsar «Enviar»","Cuando responde el servidor","Nunca: no es un error"],
  req:["Elige el primer momento en que conviene enseñar cada mensaje."],
  items:[["Una persona escribe «ab» en el nombre y pasa al campo siguiente",0],["Se envía el formulario sin haber entrado en el campo de la fecha",1],["Ya existe un evento con ese nombre y esa fecha",2],["Se acaba de abrir el formulario y todos los campos están vacíos",3],["El aforo tiene letras y se pasa al campo siguiente",0],["El código de invitación ya se ha usado",2],["El campo «Observaciones», que es opcional, está vacío",3]],
  pista:"No se riñe a quien todavía no ha escrito. Lo que solo se sabe mirando los datos guardados lo dice el servidor."},
 {id:"tip",b:"ideas",tipo:"test",t:"Reglas y tipos",
  req:["Responde a las cinco preguntas (apartados 2 y 3)."],
  preguntas:[
   ["¿Qué devuelve <code>longitudMinima(3)</code>?",["Una función que comprueba un valor.","<code>true</code> o <code>false</code>.","El mensaje «Escribe al menos 3 caracteres.»"],0,"Es una función que fabrica reglas: hay que llamarla con un mínimo y, después, con un valor."],
   ["¿Por qué <code>Regla</code> devuelve un texto y no un booleano?",["Porque el texto dice qué ocurre y cómo corregirlo.","Porque TypeScript no admite booleanos.","Porque así el servidor no valida."],0,"Con <code>true</code> o <code>false</code> habría que buscar el mensaje en otro sitio."],
   ["El esquema tiene la clave <code>nombr</code> y los datos, <code>nombre</code>. ¿Qué pasa?",["TypeScript avisa: esa clave no existe en los datos.","El campo se valida igual.","Falla al enviar el formulario."],0,"<code>Esquema&lt;T&gt;</code> solo admite las claves de <code>T</code>: es lo que aporta <code>[C in keyof T]</code>."],
   ["El formulario ya valida en el navegador. ¿Puede dejar de validar el servidor?",["No: cualquiera puede enviar una petición sin pasar por el formulario.","Sí, si se usa TypeScript.","Sí, si el botón está desactivado."],0,"La validación en el navegador ayuda a la persona; la del servidor protege los datos."],
   ["¿Para qué sirve <code>aria-describedby</code>?",["Para que un lector de pantalla lea el mensaje al entrar en el campo.","Para pintar el borde de color rojo.","Para que el navegador valide el campo."],0,"Une el campo con el texto que lo explica. <code>aria-invalid</code> dice que el valor no es correcto."]
  ],pista:"Una fábrica de reglas devuelve una función. Los tipos se comprueban al escribir; los datos, al ejecutar."},
 {id:"rg",b:"reglas",tipo:"editor",t:"utils/reglas.ts",alto:600,
  esq:REF_REGLAS.split("export const longitudMinima")[0]+'// 1. longitudMinima(minimo): «Escribe al menos N caracteres.», sin contar los espacios de los extremos.\n\n// 2. enteroEntre(minimo, maximo): «Escribe un número entero entre N y M.»\n\n// 3. desdeHoy(): «La fecha no puede ser anterior a hoy.»\n\n// 4. primerError(valor, reglas): el primer mensaje que no esté vacío.\n',
  req:["Cada regla recibe el valor y devuelve el mensaje del error, o <code>\"\"</code> si es correcto.","<code>obligatorio()</code> ya está hecha: úsala como modelo.","<code>primerError()</code> deja de comprobar en cuanto encuentra un error."],
  pista:"La forma es siempre la misma: <code>(minimo: number): Regla =&gt; (valor) =&gt; condición ? mensaje : \"\"</code>. La fecha de hoy, en el formato del campo: <code>new Date().toLocaleDateString(\"sv-SE\")</code>.",
  casos:()=>CASOS_AS.rg,chk:chkAsync("rg")},
 {id:"uf",b:"composable",tipo:"editor",t:"useFormulario()",alto:640,
  antes:['import { computed, reactive, ref, watch } from "vue";','import { primerError } from "../utils/reglas";','import type { Esquema } from "../utils/reglas";'],
  esq:'type Campo = keyof T & string;\ntype Textos = Partial<Record<Campo, string>>;\n\nconst datos = reactive({ ...iniciales }) as T;\nconst tocados = ref<string[]>([]);\nconst delServidor = ref<Record<string, string>>({});\nconst campos = Object.keys(iniciales) as Campo[];\n\nconst errores = computed(() => {\n  const encontrados: Textos = {};\n\n  // 1. Guarda el primer error de cada campo que tenga alguno.\n\n  return encontrados;\n});\n\nconst esValido = computed(() => Object.keys(errores.value).length === 0);\n\nfunction errorDe(campo: Campo): string {\n  // 2. El error propio, si el campo se ha tocado; si no, el del servidor; si no, un texto vacío.\n}\n\nfunction tocar(campo: Campo): void {\n  if (!tocados.value.includes(campo)) {\n    tocados.value.push(campo);\n  }\n}\n\nfunction validar(): boolean {\n  // 3. Marca todos los campos como tocados y responde si el formulario es válido.\n}\n\nfunction ponerErrores(recibidos: Record<string, string>): void {\n  delServidor.value = { ...recibidos };\n}\n\nfunction reiniciar(): void {\n  // 4. Recupera los valores iniciales y olvida los errores.\n}\n\n// 5. Cuando cambie un campo, borra su error del servidor.\n\nreturn { datos, errores, esValido, errorDe, tocar, validar, ponerErrores, reiniciar };',
  req:["Los errores se calculan siempre, pero <code>errorDe()</code> solo los enseña si el campo se ha tocado.","Los errores del servidor se enseñan aunque el campo no se haya tocado, y desaparecen cuando el campo cambia.","No sabe nada de eventos ni de localidades: sirve para cualquier formulario."],
  pista:"<code>primerError(datos[campo], esquema[campo] ?? [])</code>. Para el punto 5, un <code>watch</code> por campo: <code>for (const campo of campos) { watch(() =&gt; datos[campo], () =&gt; { delete delServidor.value[campo]; }); }</code>.",
  casos:()=>CASOS_AS.uf,chk:chkAsync("uf")},
 {id:"cf",b:"pantalla",tipo:"editor",t:"CampoFormulario.vue",alto:420,
  esq:S1+'import { computed, useId } from "vue";\n\nconst props = defineProps<{ etiqueta: string; error: string; ayuda?: string }>();\n\nconst id = useId();\nconst atributos = computed(() => ({\n  id,\n  // 1. aria-invalid y aria-describedby.\n}));\n'+S2+'<template>\n  <div class="campo">\n    <!-- 2. Etiqueta unida al campo, slot con los atributos y nota con el error o la ayuda. -->\n  </div>\n</template>',
  req:["El campo llega por el slot y recibe sus atributos con <code>v-bind=\"atributos\"</code>.","La nota es un <code>&lt;p&gt;</code> con un id propio. Muestra el error con la clase <code>error-campo</code> o, si no hay, la ayuda con la clase <code>ayuda-campo</code>."],
  pista:"Slot con datos: <code>&lt;slot :atributos=\"atributos\"&gt;&lt;/slot&gt;</code>. Nota: <code>&lt;p :id=\"`${id}-nota`\" :class=\"props.error !== '' ? 'error-campo' : 'ayuda-campo'\"&gt;</code>.",
  casos:()=>CASOS_CF,chk:conImports(chkVue("cf",CASOS_CF,(l,v)=>!/<slot/.test(v)?"Falta el slot: sin él, el campo que escribe el formulario no aparece.":!/:atributos=/.test(v)?"El slot debe enviar los atributos: <code>&lt;slot :atributos=\"atributos\"&gt;&lt;/slot&gt;</code>.":!l[0].ok?"La etiqueta necesita <code>:for=\"id\"</code>.":"",null,prueba))},
 {id:"fe",b:"pantalla",tipo:"editor",t:"FormularioEvento.vue",alto:760,esq:ESQ_FE,
  req:["Las reglas se escriben en un solo sitio: el esquema.","Cada campo usa <code>CampoFormulario</code>, <code>v-model</code> con su dato y <code>@blur=\"tocar('…')\"</code>.","Todos los datos del formulario son textos: se convierten en números al enviar.","Etiquetas: Nombre, Categoría, Localidad, Fecha, Precio y Aforo."],
  pista:"Primer campo con error, cuando la página ya se ha actualizado: <code>await nextTick(); formulario.value?.querySelector&lt;HTMLElement&gt;('[aria-invalid=\"true\"]')?.focus();</code>. Errores del servidor: <code>ponerErrores(error instanceof ErrorApi ? error.campos : {});</code>.",
  casos:()=>CASOS_FE,chk:conImports(chkVue("fe",CASOS_FE,(l,v)=>{
    if(/type="number"/.test(v)&&!l[6].ok)return "Con <code>type=\"number\"</code>, <code>v-model</code> guarda un número y las reglas esperan un texto. Usa <code>type=\"text\"</code> con <code>inputmode=\"numeric\"</code>.";
    if(!l[1].ok&&l[2].ok)return "Falta <code>@blur=\"tocar('nombre')\"</code>: marca el campo cuando se sale de él.";
    if(l[2].ok&&!l[3].ok)return "El foco se mueve después de que Vue actualice la página: <code>await nextTick()</code> antes de buscar el campo.";
    if(l[6].ok&&!l[7].ok)return "En <code>catch</code>, envía a <code>ponerErrores()</code> los errores de <code>error.campos</code>."; return "";}))},
 {id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 7",req:["Se ejecutan las pruebas del formulario sobre <b>tus</b> cuatro piezas juntas."],pista:"Revisa qué prueba falla y vuelve al reto correspondiente.",
  casos:()=>CASOS_FE,chk:chkVue(null,CASOS_FE)}
];
