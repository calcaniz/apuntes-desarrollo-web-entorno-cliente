/* ================= A07.03 · Carteles, programas y exportación ================= */
const LAB={id:"A07.03",parte:"a0703",unidad:"UP07",titulo:"Laboratorio de formatos",subtitulo:"Carteles, programas y exportación",KEY:"dwec-a0703-lab-v1",
  necesita:["a0702"],cadena:["ea","pe","lj7"],propias:["cr","sc","lp","de"],bloqueFinal:"integracion",siguiente:"A07.04",ejemploLibre:'construirRuta("/eventos", { categoria: "Música", texto: "" })'};
OPC={barra:[["csv","Descargar los eventos de música (CSV)"]],botones:[["programa","Programa"],["cartel","Cambiar cartel"]],panel:"Programa del evento"};
const CTE=CTE_API+CTE_MENSAJE;
programa=montar7(CTE,[
 'async function accion(tipo, id, archivo) {','  try {',
 '    if (tipo === "programa") { const r = await pedir(`/eventos/${id}/programa`, { headers: { Accept: "application/xml" } }); const l = leerPrograma(await r.text()); panel.value = l.length === 0 ? ["Este evento todavía no tiene programa."] : l.map((a) => `${a.hora} · ${a.titulo} (${a.escenario})`); }',
 '    if (tipo === "cartel") { const nuevo = await subirCartel(id, archivo); eventos.value = eventos.value.map((e) => e.id === nuevo.id ? nuevo : e); mensaje.value = "Cartel actualizado."; }',
 '    if (tipo === "csv") { const r = await pedir(construirRuta("/eventos", { texto: "", categoria: "Música" }), { headers: { Accept: "text/csv" } }); descargar(await r.blob(), "festweb-eventos.csv"); }',
 '  } catch (error) { mensaje.value = mensajeDeError(error); }','}'].join("\n"));

const S1=(d,f,e)=>({desc:d+" → \""+e+"\"",red:api(),llamar:f,ver:r=>({ok:r.valor===e,obt:r.estado==="valor"?describir(r.valor):describirRes(r)})});
CASOS_AS.cr=[
 S1('construirRuta("/eventos", { categoria: "Teatro" })',F=>F.construirRuta("/eventos",{categoria:"Teatro"}),"/eventos?categoria=Teatro"),
 S1('construirRuta("/eventos", { texto: "jazz", categoria: "Música" })',F=>F.construirRuta("/eventos",{texto:"jazz",categoria:"Música"}),"/eventos?texto=jazz&categoria=M%C3%BAsica"),
 S1('construirRuta("/eventos", { texto: "  ", categoria: "Teatro" })',F=>F.construirRuta("/eventos",{texto:"  ",categoria:"Teatro"}),"/eventos?categoria=Teatro"),
 S1('construirRuta("/eventos", { texto: "", categoria: "" })',F=>F.construirRuta("/eventos",{texto:"",categoria:""}),"/eventos"),
 S1('construirRuta("/eventos", { texto: "rock & roll" })',F=>F.construirRuta("/eventos",{texto:"rock & roll"}),"/eventos?texto=rock+%26+roll")
];
AYUDA_AS.cr=(l,v)=>{
 if(l[0].ok&&!l[4].ok)return "El carácter <code>&amp;</code> separa parámetros: si no se codifica, rompe la dirección. <code>URLSearchParams</code> lo hace por ti.";
 if(l[0].ok&&!l[2].ok)return "Los parámetros vacíos o con solo espacios no se añaden: compruébalos con <code>trim()</code>.";
 if(l[2].ok&&!l[3].ok)return "Sin parámetros, la ruta queda sola, sin la interrogación.";
 return "";
};
const archivo=(n,t)=>new (win().File)(["contenido"],n,{type:t});
CASOS_AS.sc=[
 {desc:"Envía un POST a /eventos/4/cartel y se cumple con el evento actualizado",red:api(),llamar:F=>F.subirCartel(4,archivo("jazz.png","image/png")),ver:(r,env)=>{const p=env.peticiones[0]||{}; return {ok:r.estado==="cumplida"&&r.valor&&r.valor.id===4&&/carteles/.test(r.valor.imagen)&&p.metodo==="POST"&&p.url===U("/eventos/4/cartel"),obt:(p.url?p.metodo+" "+p.url+" · ":"sin peticiones · ")+describirRes(r)};}},
 {desc:"El cuerpo es un FormData con el archivo en «cartel»",red:api(),llamar:F=>F.subirCartel(4,archivo("jazz.png","image/png")),ver:ver1(p=>p.cuerpo&&typeof p.cuerpo.get==="function"&&p.cuerpo.get("cartel")&&p.cuerpo.get("cartel").name==="jazz.png",p=>p.cuerpo&&typeof p.cuerpo.keys==="function"?"FormData con: "+([...p.cuerpo.keys()].join(", ")||"(vacío)"):"cuerpo: "+describir(p.cuerpo))},
 {desc:"La cabecera Content-Type la pone el navegador, con su separador (boundary)",red:api(),llamar:F=>F.subirCartel(4,archivo("jazz.png","image/png")),ver:ver1(p=>/^multipart\/form-data; boundary=/.test(p.cab["content-type"]),p=>"Content-Type: "+(p.cab["content-type"]||"(ninguna)"))},
 {desc:"Con un PDF, se rechaza con el mensaje del servidor",red:api(),llamar:F=>F.subirCartel(4,archivo("jazz.pdf","application/pdf")),ver:esErrorApi("El cartel debe ser una imagen PNG, JPEG o WebP.",415)}
];
AYUDA_AS.sc=(l,v)=>{
 if(/content-type/i.test(v))return "No escribas la cabecera <code>Content-Type</code>: con <code>FormData</code>, el navegador la añade junto con el separador de las partes. Si la pones tú, el servidor no puede leer el formulario.";
 if(/stringify/.test(v))return "Un archivo no se puede convertir a JSON. Envía el <code>FormData</code> directamente en <code>body</code>.";
 if(!l[1].ok&&/FormData/.test(v))return "Añade el archivo con el nombre que espera la API: <code>formulario.append(\"cartel\", archivo)</code>, y envíalo en <code>body</code>.";
 if(l[1].ok&&!l[0].ok)return "Lee el evento que devuelve el servidor, con <code>await respuesta.json()</code>, y devuélvelo.";
 return "";
};
const ACT=[{hora:"19:00",escenario:"Playa",titulo:"Apertura de puertas"},{hora:"20:30",escenario:"Principal",titulo:"Orquesta del Grau"},{hora:"22:00",escenario:"Playa",titulo:"Marea & Amigos"}];
CASOS_AS.lp=[
 {desc:"El programa del Festival Mediterránea: un array con 3 actuaciones",llamar:F=>F.leerPrograma(PROGRAMA_XML),ver:r=>({ok:iguales(r.valor,ACT),obt:r.estado==="valor"?recorta(describir(r.valor)):describirRes(r)})},
 {desc:"Un programa sin actuaciones → []",llamar:F=>F.leerPrograma('<programa evento="3"></programa>'),ver:r=>({ok:Array.isArray(r.valor)&&r.valor.length===0,obt:r.estado==="valor"?describir(r.valor):describirRes(r)})},
 {desc:"Un XML mal escrito lanza «El programa recibido no es un XML válido.»",llamar:F=>F.leerPrograma('<programa><actuacion hora="20:00">Sin cerrar</programa>'),ver:r=>({ok:r.estado==="lanza"&&r.error.message==="El programa recibido no es un XML válido.",obt:r.estado==="valor"?"devuelve "+recorta(describir(r.valor)):describirRes(r)})}
];
AYUDA_AS.lp=(l,v)=>{
 if(l[0].ok&&!l[2].ok)return "<code>DOMParser</code> no lanza ningún error: si el XML está mal, el documento contiene un elemento <code>parsererror</code>. Búscalo.";
 if(/text\/html/.test(v))return "Indica el tipo <code>\"application/xml\"</code>: con <code>text/html</code>, el navegador aplica las reglas de HTML.";
 if(!l[0].ok&&/\.(hora|escenario)\b/.test(v)&&!/getAttribute/.test(v))return "La hora y el escenario son <b>atributos</b> del elemento: se leen con <code>getAttribute()</code>.";
 if(!l[0].ok&&/documento\.querySelectorAll[^\n]*\)\s*\.map/.test(v))return "<code>querySelectorAll()</code> no devuelve un array. Conviértelo: <code>[...documento.querySelectorAll(\"actuacion\")]</code>.";
 return "";
};
const descargaCon=f=>({red:api(),llamar:F=>{const b=new (win().Blob)(["id;nombre"],{type:"text/csv"}); F.descargar(b,"eventos.csv");},ver:f});
CASOS_AS.de=[
 Object.assign({desc:"Descarga un archivo con el nombre «eventos.csv»"},descargaCon((r,env)=>({ok:r.estado==="valor"&&env.descargas.length===1&&env.descargas[0].nombre==="eventos.csv",obt:r.estado==="lanza"?describirRes(r):env.descargas.length?"descarga «"+env.descargas[0].nombre+"»":"no se ha descargado nada"}))),
 Object.assign({desc:"El enlace apunta a la dirección creada con URL.createObjectURL()"},descargaCon((r,env)=>({ok:env.descargas.length===1&&!!env.urls[env.descargas[0].href],obt:env.descargas.length?"href: "+env.descargas[0].href:"sin descarga"}))),
 Object.assign({desc:"Después de pulsar el enlace, libera la dirección con URL.revokeObjectURL()"},descargaCon((r,env)=>({ok:env.pasos.join(" ")==="crear clic revocar blob:festweb/1",obt:env.pasos.join(" → ")||"nada"})))
];
AYUDA_AS.de=(l,v)=>{
 if(!l[0].ok&&!/download/.test(v))return "El atributo <code>download</code> indica que se guarde el archivo, y con qué nombre: <code>enlace.download = nombre</code>.";
 if(!l[0].ok&&!/\.click\s*\(/.test(v))return "Falta activar el enlace desde el código: <code>enlace.click()</code>.";
 if(l[1].ok&&!l[2].ok)return "La dirección ocupa memoria hasta que se libera. Llama a <code>URL.revokeObjectURL(url)</code> <b>después</b> de <code>click()</code>.";
 return "";
};
const boton=(n,a)=>()=>{const t=tarjetaDe(n), b=t&&t.querySelector('[data-accion="'+a+'"]'); if(!b)return {ok:false,obt:"no aparece el botón"}; b.click();};
const panelTxt=()=>Array.from(doc().querySelectorAll("#panel li")).map(x=>nb(x.textContent)).join(" | ");
const CASOS_FIN=[
 {desc:"El botón «Programa» del Festival Mediterránea muestra sus actuaciones",red:api(),pasos:[[700,boton("Festival Mediterránea","programa")],[1400,()=>({ok:panelTxt()==="19:00 · Apertura de puertas (Playa) | 20:30 · Orquesta del Grau (Principal) | 22:00 · Marea & Amigos (Playa)",obt:"se ve «"+panelTxt()+"»"})]]},
 {desc:"Nits al Castell todavía no tiene programa, y se indica",red:api(),pasos:[[700,boton("Nits al Castell","programa")],[1400,()=>({ok:/todavía no tiene programa/.test(panelTxt()),obt:"se ve «"+panelTxt()+"»"})]]},
 {desc:"El CSV se pide con Accept: text/csv y solo con los eventos de música",red:api(),pasos:[[700,accionar("csv")],[1500,(c,env)=>{const p=env.peticiones.find(x=>/text\/csv/.test(x.cab.accept||"")); return {ok:!!p&&p.url===U("/eventos?categoria=M%C3%BAsica")&&env.descargas.length===1,obt:(p?p.url:"sin petición de CSV")+" · "+env.descargas.length+" descargas"};}]]},
 {desc:"Al cambiar el cartel de Jazz al Port, su tarjeta muestra la imagen nueva",red:api(),pasos:[[700,()=>{const W=win(), i=tarjetaDe("Jazz al Port").querySelector('input[type="file"]'), d=new W.DataTransfer(); d.items.add(archivo("jazz.png","image/png")); i.files=d.files; i.dispatchEvent(new W.Event("change"));}],[1400,()=>{const s=tarjetaDe("Jazz al Port").querySelector("img").getAttribute("src"); return {ok:/carteles\/4-/.test(s),obt:"imagen: "+s};}]]}
];
const BLOQUES=[
 {id:"partida",titulo:"0. Punto de partida",partida:true,intro:"Este laboratorio continúa el proyecto de la A07.02. (Paso 2.)"},
 {id:"formatos",titulo:"1. Elegir el formato",intro:"Qué formato conviene en cada caso y qué cabecera lo indica. (Apartado 6.)",nota:false},
 {id:"enviar",titulo:"2. Enviar",intro:"Parámetros en la dirección y archivos en un formulario. (Pasos 3 y 4.)",nota:false},
 {id:"recibir",titulo:"3. Recibir",intro:"Leer un documento XML y guardar un archivo en el ordenador. (Pasos 5 y 6.)",nota:false},
 {id:"integracion",titulo:"4. Integración",intro:"Prueba en la página los botones <b>Programa</b>, <b>Cambiar cartel</b> y <b>Descargar</b>. El laboratorio anota las descargas en la consola, sin guardar ningún archivo. (Paso 7.)"}
];
const RETOS=[
 {id:"form",b:"formatos",tipo:"clasificar",t:"¿Qué formato?",opciones:["JSON","FormData","CSV","XML"],
  req:["Elige el formato más adecuado para cada caso."],
  items:[["Enviar los datos de una reserva a la API",0],["Subir la foto de una reseña",1],["Descargar el listado para abrirlo en una hoja de cálculo",2],["Leer el programa de un proveedor que solo ofrece documentos con etiquetas",3],["Recibir el catálogo para mostrarlo en la página",0],["Enviar un PDF junto con un comentario",1]],
  pista:"JSON, para datos entre programas. FormData, cuando hay archivos. CSV, para tablas que se abrirán fuera."},
 {id:"cab",b:"formatos",tipo:"test",t:"Las cabeceras del formato",
  req:["Responde a las cinco preguntas (apartados 6 y 7)."],
  preguntas:[
   ["¿Qué cabecera indica el formato que queremos <b>recibir</b>?",["<code>Accept</code>","<code>Content-Type</code>","<code>Origin</code>"],0,"<code>Accept</code> es lo que aceptamos; <code>Content-Type</code> describe lo que se envía en ese mensaje."],
   ["Se envía un <code>FormData</code>. ¿Qué se pone en <code>Content-Type</code>?",["Nada: la añade el navegador.","<code>application/json</code>","<code>multipart/form-data</code>"],0,"La cabecera lleva un separador que solo conoce el navegador."],
   ["El servidor responde <b>415</b>. ¿Qué ha fallado?",["El formato de lo que hemos enviado.","El formato que hemos pedido recibir.","El tamaño del archivo."],0,"415: formato no admitido. El 406 es para lo que pedimos recibir y el 413, para el tamaño."],
   ["¿Cómo se lee una respuesta que es un archivo CSV para guardarlo?",["<code>await respuesta.blob()</code>","<code>await respuesta.json()</code>","<code>respuesta.body.csv</code>"],0,"<code>blob()</code> entrega el contenido como archivo, sin interpretarlo."],
   ["¿Qué ventaja tiene JSON sobre XML para el catálogo?",["Se convierte directamente en objetos y ocupa menos.","Es el único que entiende el navegador.","Permite comentarios y atributos."],0,"XML se lee con <code>DOMParser</code> y hay que recorrerlo para obtener objetos."]
  ],pista:"Piensa en quién escribe la cabecera y sobre qué mensaje habla."},
 {id:"cr",b:"enviar",tipo:"editor",t:"construirRuta()",
  esq:'const consulta = new URLSearchParams();\n\n// 1. Añade cada parámetro que no esté vacío.\n\n// 2. Devuelve la ruta y, si hay parámetros, «?» y los parámetros.\n',
  req:["Añade los parámetros con <code>URLSearchParams</code>, que codifica los caracteres especiales.","Omite los que estén vacíos o solo tengan espacios.","Sin parámetros, devuelve la ruta sola."],
  pista:"Recorre <code>Object.entries(parametros)</code> con <code>for...of</code> y usa <code>consulta.set(nombre, valor)</code>. <code>consulta.toString()</code> devuelve el texto.",
  casos:()=>CASOS_AS.cr,chk:chkAsync("cr")},
 {id:"sc",b:"enviar",tipo:"editor",t:"subirCartel()",alto:300,
  esq:'// 1. Crea un FormData y añade el archivo con el nombre "cartel".\n\n// 2. Envíalo con pedir() a /eventos/…/cartel.\n\n// 3. Comprueba que la respuesta es un evento y devuélvelo.\n',
  req:["Envía un <code>POST</code> a <code>/eventos/4/cartel</code>, con el id que corresponda.","El cuerpo es un <code>FormData</code>, sin indicar <code>Content-Type</code>.","Valida el evento recibido con <code>esEventoValido()</code> y lo devuelve."],
  pista:"<code>const formulario = new FormData(); formulario.append(\"cartel\", archivo);</code> y <code>pedir(ruta, { method: \"POST\", body: formulario })</code>.",
  casos:()=>CASOS_AS.sc,chk:chkAsync("sc")},
 {id:"lp",b:"recibir",tipo:"editor",t:"leerPrograma()",alto:300,
  antes:["// <programa evento=\"1\">","//   <actuacion hora=\"19:00\" escenario=\"Playa\">Apertura de puertas</actuacion>","//   …","// </programa>"],
  esq:'// 1. Convierte el texto en un documento con DOMParser.\n\n// 2. Si contiene un elemento parsererror, lanza un Error.\n\n// 3. Devuelve un objeto { hora, escenario, titulo } por cada actuación.\n',
  req:["Si el XML no es válido, lanza un <code>Error</code>: <code>El programa recibido no es un XML válido.</code>","Cada <code>&lt;actuacion&gt;</code> se convierte en <code>{ hora, escenario, titulo }</code>."],
  pista:"<code>new DOMParser().parseFromString(xml, \"application/xml\")</code> devuelve un documento: se consulta con <code>querySelectorAll()</code>, <code>getAttribute()</code> y <code>textContent</code>, como la página.",
  casos:()=>CASOS_AS.lp,chk:chkAsync("lp")},
 {id:"de",b:"recibir",tipo:"editor",t:"descargar()",
  esq:'// 1. Crea una dirección para el contenido.\n\n// 2. Crea un enlace con esa dirección y el nombre del archivo, y púlsalo.\n\n// 3. Libera la dirección.\n',
  req:["Crea la dirección con <code>URL.createObjectURL()</code> y, al final, la libera.","Usa un elemento <code>a</code> con <code>href</code> y <code>download</code>. No hace falta añadirlo a la página."],
  pista:"<code>const enlace = document.createElement(\"a\");</code>, <code>enlace.href</code>, <code>enlace.download</code>, <code>enlace.click()</code> y <code>URL.revokeObjectURL(url)</code>.",
  casos:()=>CASOS_AS.de,chk:chkAsync("de")},
 {id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 7",req:["Se ejecutan las pruebas sobre <b>tus</b> cuatro funciones juntas."],pista:"Revisa qué prueba falla y vuelve al reto correspondiente.",casos:()=>CASOS_FIN,chk:chkPagina(null,CASOS_FIN)}
];
