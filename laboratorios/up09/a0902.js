/* ================= A09.02 · Patrones para validar ================= */
const LAB={id:"A09.02",parte:"a0902",unidad:"UP09",titulo:"Laboratorio de expresiones regulares",subtitulo:"Patrones para validar",KEY:"dwec-a0902-lab-v1",
  necesita:["a0901"],cadena:["rg","uf","cf"],propias:["loc","pre","cor","cod","pf","cq"],bloqueFinal:"integracion",siguiente:"",ejemploLibre:'"FW-0001".match(CODIGO_RESERVA)'};
const MONTAJE={fijos:{FormularioEvento:"FormularioEvento2",CatalogoView:"CatalogoView4"},codigo:FILTRAR_CONSULTA};
programa=montar9(MONTAJE);

/* [textos que debe aceptar, textos que debe rechazar] */
const TEXTOS={
 loc:[["Gandia","Gandia, Valencia","L'Alcúdia","Xàtiva, València","Vila-real","La Vila Joiosa, Alacant"],["","123","Gandia,Valencia","Gandia, ","Gandia, Valencia, España","-Gandia","Gandia 2"]],
 pre:[["0","35","35,5","35.50","1200"],["","35,","35,505","-5","35 €","12345",",5","35,5,0"]],
 cor:[["ana@correo.es","a.b+c@mail.correo.es","ANA@CORREO.ES"],["ana","ana@","ana@correo","ana pons@correo.es","ana@@correo.es","@correo.es","ana@correo.e"]],
 cod:[["FW-0001","FW-12345"],["FW-1","fw-0001","FW0001","FW-0001 ","código FW-0001","FW-00a1"]]
};
const NOMBRE_PATRON={loc:"LOCALIDAD",pre:"PRECIO",cor:"CORREO",cod:"CODIGO_RESERVA"};
Object.entries(TEXTOS).forEach(([id,[si,no]])=>{
  const n=NOMBRE_PATRON[id], caso=debe=>t=>({desc:(debe?"Acepta":"Rechaza")+" «"+t+"»",llamar:F=>{const e=F[n]; if(Object.prototype.toString.call(e)!=="[object RegExp]")throw new (win().TypeError)(n+" no es una expresión regular: escríbela entre barras, /…/"); return e.test(t);},ver:r=>({ok:r.estado==="valor"&&r.valor===debe,obt:r.error?r.error.message:r.valor?"lo acepta":"lo rechaza"})});
  CASOS_AS[id]=si.map(caso(true)).concat(no.map(caso(false)),{desc:"Dos comprobaciones seguidas de «"+si[0]+"» dan el mismo resultado",llamar:F=>F[n].test(si[0])&&F[n].test(si[0]),ver:r=>({ok:r.estado==="valor"&&r.valor===true,obt:r.error?r.error.message:"la primera vez lo acepta y la segunda, no"})});
  AYUDA_AS[id]=(l,v)=>{
    const mal=d=>{const x=l.find(y=>y.desc.includes("«"+d+"»")); return x&&!x.ok;};
    if(/\/[a-z]*g[a-z]*\s*$/.test(v.trim()))return "Quita la opción <code>g</code>: con ella, <code>test()</code> recuerda dónde terminó la última vez y el mismo texto unas veces pasa y otras no.";
    if(!/^\s*\/\^/.test(v)||!/\$\/[a-z]*\s*;?\s*$/.test(v))return "Sin <code>^</code> al principio y <code>$</code> al final, basta con que una parte del texto cumpla el patrón.";
    if(id==="loc"&&mal("Gandia")&&!mal("Xàtiva, València"))return "La provincia es opcional: encierra en un grupo la coma, el espacio y la provincia, y añade <code>?</code> detrás.";
    if(id==="loc"&&(mal("L'Alcúdia")||mal("Xàtiva, València")))return "<code>[a-z]</code> no incluye las letras con tilde. Usa <code>\\p{L}</code>, con la opción <code>u</code> detrás de la barra final, y admite el apóstrofo.";
    if(id==="pre"&&mal("35"))return "La parte decimal es opcional y va entera: <code>(separador y cifras)?</code>.";
    if(id==="pre"&&(mal("35 €")||mal("35,505")))return "Cuenta las cifras con llaves: <code>{1,4}</code> y <code>{1,2}</code>. El punto, fuera de los corchetes, significa «cualquier carácter».";
    if(id==="cor"&&(mal("ana pons@correo.es")||mal("ana@@correo.es")))return "Un trozo sin espacios ni arrobas se escribe <code>[^\\s@]+</code>.";
    if(id==="cor"&&mal("ana@correo"))return "El punto del dominio se escribe con barra: <code>\\.</code>. Sin ella significa «cualquier carácter».";
    if(id==="cod"&&mal("fw-0001"))return "El código va en mayúsculas: no uses la opción <code>i</code>.";
    return "";
  };
});
CASOS_AS.pf=[
 dev('patron(/^\\d+$/, "Solo cifras.")("12")',F=>F.patron(/^\d+$/,"Solo cifras.")("12"),""),
 dev('patron(/^\\d+$/, "Solo cifras.")(" 12 ")',F=>F.patron(/^\d+$/,"Solo cifras.")(" 12 "),""),
 dev('patron(/^\\d+$/, "Solo cifras.")("x")',F=>F.patron(/^\d+$/,"Solo cifras.")("x"),"Solo cifras."),
 dev('patron(/^\\d+$/, "Solo cifras.")("")',F=>F.patron(/^\d+$/,"Solo cifras.")(""),""),
 dev('limpiarEspacios("  Nits   al  Castell ")',F=>F.limpiarEspacios("  Nits   al  Castell "),"Nits al Castell"),
 dev('leerPrecio("35,50")',F=>F.leerPrecio("35,50"),35.5),
 dev('leerPrecio(" 35.5 ")',F=>F.leerPrecio(" 35.5 "),35.5),
 dev('ocultarCorreo("ana@correo.es")',F=>F.ocultarCorreo("ana@correo.es"),"a•••@correo.es"),
 dev('ocultarCorreo("b@mail.com")',F=>F.ocultarCorreo("b@mail.com"),"b•••@mail.com"),
 dev('ocultarCorreo("sin arroba")',F=>F.ocultarCorreo("sin arroba"),"sin arroba")
];
AYUDA_AS.pf=(l,v)=>{
 if(l[0].ok&&!l[3].ok)return "Un campo vacío no es asunto de <code>patron()</code>: de eso se ocupa <code>obligatorio()</code>. Así se puede validar un campo opcional.";
 if(!l[4].ok&&/replace\(\s*" "/.test(v))return "<code>replace(\" \", …)</code> solo cambia el primer espacio. Usa <code>/\\s+/g</code>: uno o más espacios, todas las veces.";
 if(!l[4].ok)return "Quita los extremos con <code>trim()</code> y sustituye cada grupo de espacios, <code>/\\s+/g</code>, por uno solo.";
 if(!l[7].ok||!l[9].ok)return "Guarda en un grupo la primera letra y en otro la arroba y el dominio: <code>$1</code> y <code>$2</code> los recuperan. Si el texto no cumple el patrón, <code>replace()</code> lo devuelve igual.";
 return "";
};
const CQ=(t,x)=>dev("interpretarBusqueda("+JSON.stringify(t).replace(/\\"/g,"'")+")",F=>{const r=F.interpretarBusqueda(t); return r&&{texto:r.texto,lugar:r.lugar,precioMaximo:Number.isNaN(r.precioMaximo)?"NaN":r.precioMaximo};},x);
CASOS_AS.cq=[
 CQ("jazz",{texto:"jazz",lugar:"",precioMaximo:null}),
 CQ("en:gandia",{texto:"",lugar:"gandia",precioMaximo:null}),
 CQ("port en:valència hasta:20",{texto:"port",lugar:"valència",precioMaximo:20}),
 CQ("hasta:12,5 teatre",{texto:"teatre",lugar:"",precioMaximo:12.5}),
 CQ('en:"la vila" fira',{texto:"fira",lugar:"la vila",precioMaximo:null}),
 CQ("EN:Gandia Hasta:40",{texto:"",lugar:"Gandia",precioMaximo:40}),
 CQ("hasta:gratis",{texto:"",lugar:"",precioMaximo:null}),
 CQ("almacen:3",{texto:"almacen:3",lugar:"",precioMaximo:null})
];
AYUDA_AS.cq=(l,v)=>{
 if(l.some(x=>/non-global|must be called with a global/.test(x.obt||"")))return "<code>matchAll()</code> exige la opción <code>g</code>.";
 if(l[0].ok&&!l[1].ok)return "Recorre las coincidencias: <code>for (const { groups } of escrito.matchAll(FILTRO))</code>. En <code>groups?.clave</code> y <code>groups?.valor</code> tienes las dos partes.";
 if(l[2].ok&&!l[3].ok)return "El precio puede llevar coma: conviértelo con <code>leerPrecio()</code>.";
 if(l[2].ok&&!l[4].ok)return "El valor puede ir entre comillas: <code>\"[^\"]+\"|\\S+</code>. Después, quita las comillas.";
 if(l[2].ok&&!l[5].ok)return "Falta la opción <code>i</code>, y comparar la clave en minúsculas.";
 if(l[2].ok&&!l[6].ok)return "<code>leerPrecio(\"gratis\")</code> da <code>NaN</code>: en ese caso no hay precio máximo.";
 if(l[2].ok&&!l[7].ok)return "«almacen:» contiene «en:». Añade <code>\\b</code> al principio: el filtro debe empezar donde empieza una palabra.";
 return "";
};
const alta=(desc,pasos)=>({desc,ruta:"/alta",red:api(),pasos});
const buscar=(desc,t,n)=>({desc,red:api(),pasos:[[700,escribirEn("#busqueda",t)],[720,hayTarjetas(n)]]});
const CASOS_FIN=[
 alta("«Gandia, Valencia» es una localidad válida",[[700,teclear("Localidad","Gandia, Valencia")],[710,salirDe("Localidad")],[720,marcado("Localidad",false)]]),
 alta("«Gandia 2» no lo es, y se explica cómo escribirla",[[700,teclear("Localidad","Gandia 2")],[710,salirDe("Localidad")],[720,conNota("Localidad","Escribe la localidad o la localidad y la provincia")]]),
 alta("El precio «35 €» no se admite",[[700,teclear("Precio","35 €")],[710,salirDe("Precio")],[720,conNota("Precio","Escribe un precio como 35 o 35,50.")]]),
 alta("El precio «12,50» se envía como el número 12.5 y el nombre, sin espacios de más",[[700,rellenarAlta({Nombre:" Fira   del Llibre ",Precio:"12,50"})],[710,enviarAlta],[1500,seEnvia({nombre:"Fira del Llibre",precioEntrada:12.5})]]),
 buscar("Buscar «en:gandia» deja 1 tarjeta","en:gandia",1),
 buscar("Buscar «hasta:20» deja 4 tarjetas","hasta:20",4),
 buscar("Buscar «a en:valència hasta:20» deja 2 tarjetas","a en:valència hasta:20",2),
 buscar("Buscar «port», sin filtros, sigue funcionando","port",1)
];
const patronReto=(id,t,req,pista,esq)=>({id,b:"patrones",tipo:"editor",t,alto:60,esq:esq||"/^$/",req,pista,casos:()=>CASOS_AS[id],chk:chkAsync(id)});
const BLOQUES=[
 {id:"partida",titulo:"0. Punto de partida",partida:true,intro:"Este laboratorio continúa el proyecto de la A09.01. (Paso 2.)"},
 {id:"ideas",titulo:"1. Leer un patrón",intro:"Antes de escribir expresiones regulares hay que saber leerlas. (Apartados 4 y 5.)",nota:false},
 {id:"patrones",titulo:"2. Cuatro patrones",intro:"Escribe solo la expresión, entre barras: <code>/…/</code>. Las pruebas la comparan con textos que debe aceptar y con textos que debe rechazar. (Paso 3.)",nota:false},
 {id:"funciones",titulo:"3. Funciones",intro:"Validar, limpiar, convertir y ocultar: lo mismo que hace falta en cualquier formulario. (Paso 4.)",nota:false},
 {id:"busqueda",titulo:"4. La búsqueda",intro:"El cuadro de búsqueda entiende filtros: <code>port en:valència hasta:20</code>. (Paso 6.)"},
 {id:"integracion",titulo:"5. Integración",intro:"El formulario de alta usa tus patrones y el catálogo, tu búsqueda. Pruébalo a la izquierda. (Paso 7.)"}
];
const RETOS=[
 {id:"lee",b:"ideas",tipo:"clasificar",t:"¿Qué texto cumple el patrón entero?",opciones:["/^\\d{3}$/","/^[A-Z]{2}\\d?$/","/^\\w+\\.pdf$/","/^(sí|no)$/i","Ninguno"],
  req:["Elige la expresión que acepta cada texto."],
  items:[["<code>046</code>",0],["<code>FW</code>",1],["<code>cartel.pdf</code>",2],["<code>NO</code>",3],["<code>46</code>",4],["<code>FW7</code>",1],["<code>cartelpdf</code>",4],["<code>sí</code>",3],["<code>mi cartel.pdf</code>",4]],
  pista:"<code>{3}</code> es exactamente tres. <code>?</code> hace opcional lo anterior. <code>\\w</code> no incluye el espacio. <code>\\.</code> es un punto de verdad."},
 {id:"teo",b:"ideas",tipo:"test",t:"Detalles que cambian el resultado",
  req:["Responde a las cinco preguntas (apartados 4 y 5)."],
  preguntas:[
   ["¿Qué devuelve <code>/\\d{5}/.test(\"tel. 612345678\")</code>?",["<code>true</code>: hay cinco cifras seguidas en alguna parte.","<code>false</code>: hay nueve cifras.","Un error."],0,"Sin <code>^</code> y <code>$</code> basta con que una parte del texto cumpla el patrón."],
   ["¿Qué acepta <code>/^35.50$/</code>?",["«35.50», «35,50» y también «35x50».","Solo «35.50».","Solo «35,50»."],0,"El punto es cualquier carácter. El punto de verdad se escribe <code>\\.</code>."],
   ["<code>const p = /a/g;</code> y se llama dos veces a <code>p.test(\"a\")</code>. ¿Qué devuelve?",["<code>true</code> y, después, <code>false</code>.","<code>true</code> las dos veces.","<code>false</code> las dos veces."],0,"Con <code>g</code>, la expresión guarda en <code>lastIndex</code> dónde seguir buscando. Para validar no se usa <code>g</code>."],
   ["¿Qué comprueba un patrón de correo?",["Que el texto tiene forma de correo.","Que la dirección existe.","Que pertenece a quien la escribe."],0,"Para saber si existe y es suyo hay que enviar un mensaje de confirmación."],
   ["En <code>replace(/(\\d+)-(\\d+)/, \"$2-$1\")</code>, ¿qué es <code>$2</code>?",["Lo que ha encontrado el segundo grupo.","La segunda coincidencia del texto.","El texto «$2»."],0,"Los paréntesis guardan lo que encuentran, en orden."]
  ],pista:"Anclas para validar el texto entero. Barra delante de los símbolos que quieres buscar tal cual."},
 patronReto("pre","PRECIO",["De una a cuatro cifras y, si quieres, una coma o un punto con una o dos cifras más."],"<code>\\d{1,4}</code> para la parte entera. Para la decimal, un grupo opcional: <code>([.,]\\d{1,2})?</code>."),
 patronReto("cod","CODIGO_RESERVA",["<code>FW-</code> en mayúsculas y, detrás, cuatro cifras o más."],"Cuatro o más: <code>{4,}</code>."),
 patronReto("cor","CORREO",["Algo, una arroba, un dominio, un punto y dos caracteres o más.","Ninguna de las partes contiene espacios ni otra arroba."],"Tres trozos <code>[^\\s@]+</code> unidos por <code>@</code> y <code>\\.</code>. El último tiene dos caracteres o más."),
 patronReto("loc","LOCALIDAD",["Una localidad o una localidad y su provincia, separadas por una coma y un espacio.","Empieza por una letra. Admite letras de cualquier idioma, espacios, apóstrofos y guiones."],"Un nombre es <code>\\p{L}[\\p{L}' -]*</code>, con la opción <code>u</code> después de la barra final. La provincia es ese mismo nombre, en un grupo opcional.","/^$/u"),
 {id:"pf",b:"funciones",tipo:"editor",t:"utils/patrones.ts",alto:420,
  esq:'export const patron =\n  (expresion: RegExp, mensaje: string): Regla =>\n  (valor) =>\n    ""; // 1. Vacío o correcto, sin contar los espacios de los extremos: "". Si no, el mensaje.\n\nexport const limpiarEspacios = (texto: string): string => texto; // 2.\n\nexport const leerPrecio = (texto: string): number => Number(texto); // 3. Admite la coma.\n\nexport const ocultarCorreo = (correo: string): string => correo; // 4. «ana@correo.es» → «a•••@correo.es»',
  antes:['import type { Regla } from "./reglas";'],
  req:["<code>patron()</code> es una regla más: se combina con <code>obligatorio()</code> en el esquema.","<code>ocultarCorreo()</code> siempre enseña tres puntos, tenga las letras que tenga: así no se sabe cuántas faltan."],
  pista:"<code>correo.replace(/^(.)[^@]*(@.+)$/, \"$1•••$2\")</code>: el primer grupo es una letra y el segundo, la arroba y el dominio.",
  casos:()=>CASOS_AS.pf,chk:chkAsync("pf")},
 {id:"cq",b:"busqueda",tipo:"editor",t:"utils/consulta.ts",alto:520,
  antes:['import { leerPrecio, limpiarEspacios } from "./patrones";','export interface Consulta { texto: string; lugar: string; precioMaximo: number | null }'],
  esq:'// 1. Un filtro es una clave (en o hasta), dos puntos y un valor: una palabra o un texto entre comillas.\n//    Dos grupos con nombre: clave y valor.\nconst FILTRO = /…/gi;\n\nexport const interpretarBusqueda = (escrito: string): Consulta => {\n  const consulta: Consulta = {\n    texto: limpiarEspacios(escrito.replace(FILTRO, " ")),\n    lugar: "",\n    precioMaximo: null,\n  };\n\n  // 2. Recorre los filtros con matchAll() y completa lugar y precioMaximo.\n\n  return consulta;\n};',
  req:["<code>en:</code> filtra por lugar y <code>hasta:</code>, por precio máximo. Mayúsculas y minúsculas valen igual.","Lo que no es un filtro se sigue buscando como texto."],
  pista:"<code>/\\b(?&lt;clave&gt;en|hasta):(?&lt;valor&gt;\"[^\"]+\"|\\S+)/gi</code>. El precio: <code>const precio = leerPrecio(valor);</code> y, si es <code>NaN</code>, <code>null</code>.",
  casos:()=>CASOS_AS.cq,chk:chkAsync("cq")},
 {id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 7",req:["Se ejecutan las pruebas del formulario y del catálogo con <b>tus</b> patrones."],pista:"Revisa qué prueba falla y vuelve al reto correspondiente.",
  casos:()=>CASOS_FIN,chk:chkVue(null,CASOS_FIN)}
];
