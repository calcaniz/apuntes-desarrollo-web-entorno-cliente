/* ================= A07.02 · Crear y borrar sin recargar ================= */
const LAB={id:"A07.02",parte:"a0702",unidad:"UP07",titulo:"Laboratorio de envío de datos",subtitulo:"Crear y borrar sin recargar",KEY:"dwec-a0702-lab-v1",
  necesita:["a0701"],cadena:["ea","pe","lj7"],propias:["ej","ne","ga","br"],bloqueFinal:"integracion",siguiente:"A07.03",ejemploLibre:'enviarJson("PATCH", "/eventos/1", { precioEntrada: 30 })'};
OPC={alta:true,resenas:true};
const CTE=CTE_API+CTE_MENSAJE+'const eliminarResena = async (id) => { await pedir(`/resenas/${id}`, { method: "DELETE" }); };\n';
programa=montar7(CTE,'const accion = () => {};');

const L_POST=['const respuesta = await fetch(`${URL_API}/eventos`, {','  '+H+': "'+H+'",','  headers: { "'+H+'": "application/json" },','  '+H+': JSON.'+H+'(datos),','});','',
 'const creado = await respuesta.json();','console.log(`${respuesta.status} · id ${creado.id}`);'];
const REF_POST=["method","POST","Content-Type","body","stringify"];
const montarPOST=v=>{let k=0; return "(async () => {\n"+L_POST.join("\n").replace(new RegExp(H,"g"),()=>v[k++])+"\n})().catch((e) => console.log(e.name + \": \" + e.message));";};
const NUEVO={nombre:"Fira del Llibre",categoria:"Teatro",localidad:"Xest",fecha:"2027-05-01",precioEntrada:0,aforoTotal:200,destacado:false};
const REPETIDO={nombre:"Jazz al Port",categoria:"Música",localidad:"València",fecha:"2027-07-10",precioEntrada:22,aforoTotal:800,destacado:false};
const CREADO={id:9,nombre:"Fira del Llibre",categoria:"Teatro",localidad:"Xest",fecha:"2027-05-01",imagen:"/imagenes/mediterranea.svg",textoAlternativo:"Cartel de Fira del Llibre",destacado:false,precioEntrada:0,aforoTotal:200,entradasVendidas:0};
const M_REP="Ya hay un evento con ese nombre en esa fecha.";

CASOS_AS.ej=[
 {desc:"enviarJson(\"POST\", \"/eventos\", datos) se cumple con el evento creado, con id 9",red:api(),llamar:F=>F.enviarJson("POST","/eventos",NUEVO),ver:cumple(CREADO)},
 {desc:"Usa el método que recibe",red:api(),llamar:F=>F.enviarJson("PATCH","/eventos/1",{precioEntrada:30}),ver:ver1(p=>p.metodo==="PATCH",p=>"método "+p.metodo)},
 {desc:"Indica el formato del cuerpo: Content-Type: application/json",red:api(),llamar:F=>F.enviarJson("POST","/eventos",NUEVO),ver:ver1(p=>p.cab["content-type"]==="application/json",p=>"Content-Type: "+(p.cab["content-type"]||"(sin cabecera)"))},
 {desc:"El cuerpo es texto JSON",red:api(),llamar:F=>F.enviarJson("POST","/eventos",NUEVO),ver:ver1(p=>p.cuerpo===JSON.stringify(NUEVO),p=>"cuerpo: "+(typeof p.cuerpo==="string"?p.cuerpo:describir(p.cuerpo)))},
 {desc:"Si el servidor rechaza los datos, el ErrorApi llega a quien llama",red:api(),llamar:F=>F.enviarJson("POST","/eventos",REPETIDO),ver:esErrorApi("Hay datos que no son correctos.",400,{nombre:M_REP})}
];
AYUDA_AS.ej=(l,v)=>{
 if(/\bfetch\s*\(/.test(v))return "Usa <code>pedir()</code>: ya añade la dirección de la API y comprueba la respuesta.";
 if(!l[3].ok&&!/stringify/.test(v))return "Un objeto no puede viajar tal cual: <code>body</code> necesita texto. Conviértelo con <code>JSON.stringify(datos)</code>.";
 if(l[3].ok&&!l[2].ok)return "Sin la cabecera <code>Content-Type: application/json</code>, el servidor no sabe que le envías JSON y responde con un 415.";
 if(!l[1].ok)return "El método llega en el parámetro <code>metodo</code>: <code>method: metodo</code>.";
 if(l[2].ok&&l[3].ok&&!l[0].ok)return "Devuelve los datos que envía el servidor: <code>return respuesta.json();</code>.";
 return "";
};
CASOS_AS.ne=[
 {desc:"Envía un POST a /eventos y se cumple con el evento que devuelve el servidor",red:api(),llamar:F=>F.crearEvento(NUEVO),ver:(r,env)=>{const p=env.peticiones[0]||{}; return {ok:r.estado==="cumplida"&&iguales(r.valor,CREADO)&&p.metodo==="POST"&&p.url===U("/eventos"),obt:(p.url?p.metodo+" "+p.url+" · ":"sin peticiones · ")+describirRes(r)};}},
 {desc:"Si el servidor devuelve otra cosa: «El evento recibido no tiene el formato esperado.»",red:{[U("/eventos")]:{ms:600,status:201,json:{ok:true}}},llamar:F=>F.crearEvento(NUEVO),ver:rechaza("El evento recibido no tiene el formato esperado.")},
 {desc:"Si los datos no son válidos, deja pasar el ErrorApi",red:api(),llamar:F=>F.crearEvento(REPETIDO),ver:esErrorApi("Hay datos que no son correctos.",400)}
];
AYUDA_AS.ne=(l,v)=>/return\s+datos|\.\.\.datos/.test(v)?"Devuelve lo que responde el <b>servidor</b>, no lo que has enviado: él asigna el <code>id</code>, la imagen y las entradas vendidas.":l[0].ok&&!l[1].ok?"<code>enviarJson()</code> devuelve <code>unknown</code>: compruébalo con <code>esEventoValido()</code> antes de devolverlo.":"";

const rell=d=>()=>rellenar(Object.assign({nombre:"Fira del Llibre",categoria:"Teatro",localidad:"Xest",fecha:"2027-05-01",precio:"0",aforo:"200"},d));
const resul=()=>nb(doc().querySelector("#resultado-formulario").textContent), botonF=()=>doc().querySelector("#formulario-evento .boton-formulario");
const posts=env=>env.peticiones.filter(p=>p.metodo==="POST").length;
const CASOS_GA=[
 {desc:"Al enviar, el botón se desactiva hasta que llega la respuesta",red:api(),pasos:[[700,rell()],[710,enviar],[800,()=>({ok:botonF().disabled,obt:"el botón sigue activo"})],[1500,()=>({ok:!botonF().disabled,obt:"el botón sigue desactivado después de la respuesta"})]]},
 {desc:"La tarjeta nueva aparece con el id del servidor y el formulario se vacía",red:api(),pasos:[[700,rell()],[710,enviar],[1500,()=>{const t=tarjetaDe("Fira del Llibre"); return {ok:!!t&&t.dataset.eventoId==="9"&&campo("nombre").value===""&&/se ha añadido/.test(resul()),obt:t?"id "+t.dataset.eventoId+", nombre «"+campo("nombre").value+"», mensaje «"+resul()+"»":"no aparece la tarjeta; mensaje «"+resul()+"»"};}]]},
 {desc:"Enviar dos veces seguidas solo crea un evento",red:api(),pasos:[[700,rell()],[710,enviar],[720,enviar],[2000,(c,env)=>({ok:posts(env)===1,obt:posts(env)+" peticiones POST"})]]},
 {desc:"Si el servidor rechaza el nombre, su mensaje se ve en el campo y los datos no se pierden",red:api(),pasos:[[700,rell({nombre:"Jazz al Port",fecha:"2027-07-10"})],[710,enviar],[1500,()=>{const e=campo("nombre").parentElement.querySelector(".error-campo").textContent; return {ok:e===M_REP&&campo("nombre").value==="Jazz al Port"&&tarjetas().length===8,obt:"error del campo «"+e+"», nombre «"+campo("nombre").value+"», "+tarjetas().length+" tarjetas"};}]]},
 {desc:"Si el servidor falla, se ve su mensaje y se puede volver a enviar",red:api(),pasos:[[700,rell()],[705,(c,env)=>{env.red.op.fallo=500;}],[710,enviar],[1500,()=>({ok:resul()===M500A&&!botonF().disabled,obt:"mensaje «"+resul()+"», botón "+(botonF().disabled?"desactivado":"activo")})],[1510,(c,env)=>{env.red.op.fallo=0;}],[1520,enviar],[2300,seVe("listo",9)]]}
];
const AYUDA_GA=(l,v)=>{
 if(!/enviando\.value\s*=\s*true/.test(v))return "Pon <code>enviando.value = true</code> antes de la petición: la plantilla desactiva el botón mientras vale <code>true</code>.";
 if(!l[2].ok&&l[1].ok)return "Con un doble clic se crean dos eventos. Si <code>enviando.value</code> ya es <code>true</code>, sal de la función antes de pedir nada.";
 if(!/finally/.test(v)&&(!l[0].ok||!l[4].ok))return "El botón debe volver a activarse siempre, también cuando falla: pon <code>enviando.value = false</code> en <code>finally</code>.";
 if(l[1].ok&&!l[3].ok)return "Los errores de cada campo llegan en <code>error.campos</code>. Guárdalos en <code>erroresServidor.value</code> si el error es un <code>ErrorApi</code>, y no vacíes el formulario.";
 return "";
};
const listaR=()=>Array.from(doc().querySelectorAll("#lista-resenas li")).map(x=>+x.dataset.resenaId);
const borraR=id=>()=>{doc().querySelector('#lista-resenas li[data-resena-id="'+id+'"] button').click();};
const CASOS_BR=[
 {desc:"La reseña desaparece al momento, sin esperar al servidor",red:api(),pasos:[[700,borraR(2)],[710,()=>({ok:!listaR().includes(2),obt:"la reseña sigue en la lista"})]]},
 {desc:"El servidor la borra: DELETE /resenas/2",red:api(),pasos:[[700,borraR(2)],[1500,(c,env)=>({ok:env.red.bd.resenas.length===2&&JSON.stringify(listaR())==="[1,3]",obt:"quedan "+env.red.bd.resenas.length+" en el servidor y "+listaR().length+" en la página"})]]},
 {desc:"Si falla, la reseña vuelve a su sitio y se avisa",red:api(),pasos:[[690,(c,env)=>{env.red.op.fallo=500;}],[700,borraR(2)],[1500,()=>({ok:JSON.stringify(listaR())==="[1,2,3]"&&/^No se ha podido borrar la reseña\./.test(mensajeTxt()),obt:"reseñas ["+listaR()+"], mensaje «"+mensajeTxt()+"»"})]]}
];
const CASOS_FIN=[CASOS_GA[1],CASOS_GA[2],CASOS_GA[3],CASOS_GA[4],...CASOS_BR];
const BLOQUES=[
 {id:"partida",titulo:"0. Punto de partida",partida:true,intro:"Este laboratorio continúa el proyecto de la A07.01. (Paso 2.)"},
 {id:"enviar",titulo:"1. Enviar datos",intro:"Qué lleva una petición que envía datos y qué ocurre si se repite. (Apartado 4.)",nota:false},
 {id:"servicio",titulo:"2. El servicio",intro:"Las funciones que envían datos a la API. (Pasos 3 y 4.)"},
 {id:"pagina",titulo:"3. La página",intro:"Actualiza la página con lo que responde el servidor. Cuando resuelvas cada reto, pruébalo a la izquierda. (Pasos 5 y 7.)"},
 {id:"integracion",titulo:"4. Integración",intro:"Con los retos resueltos, da de alta un evento y borra una reseña en la página. Después, elige <b>El servidor falla</b> en <b>Red simulada</b> y repítelo. (Paso 8.)"}
];
const RETOS=[
 {id:"idem",b:"enviar",tipo:"test",t:"¿Y si se envía dos veces?",
  req:["Responde a las cinco preguntas (apartados 4 y 5)."],
  preguntas:[
   ["La red falla justo después de enviar un <code>POST /eventos</code> y se repite. ¿Qué puede pasar?",["Que el evento se cree dos veces.","Nada: POST se puede repetir sin efectos.","Que se borre el primero."],0,"No sabemos si el primero llegó. POST no es idempotente: cada petición crea un recurso."],
   ["¿Cuál de estas peticiones se puede repetir sin cambiar el resultado?",["<code>DELETE /resenas/7</code>","<code>POST /resenas</code>","<code>POST /reservas</code>"],0,"Después de la primera, la reseña ya no está. Repetirla deja los datos igual, aunque el código sea 404."],
   ["Se envía <code>body: datos</code>, con un objeto. ¿Qué recibe el servidor?",["El texto <code>[object Object]</code>.","El objeto, en JSON.","Nada: <code>fetch()</code> lanza un error."],0,"<code>fetch()</code> convierte el objeto en texto. Hay que usar <code>JSON.stringify()</code>."],
   ["En la pestaña Red aparece una petición OPTIONS antes del DELETE. ¿Qué es?",["La comprobación previa de CORS, que hace el navegador.","Un error de nuestro código.","Una petición de Vue."],0,"Con otro origen, el navegador pregunta antes de enviar ciertas peticiones."],
   ["¿Por qué se añade a la lista el evento que <b>devuelve</b> el servidor y no el que hemos enviado?",["Porque incluye lo que decide el servidor: el <code>id</code>, la imagen…","Porque es más rápido.","Porque el nuestro está en JSON."],0,"El servidor es quien guarda los datos: lo que responde es lo que ha quedado."]
  ],pista:"Idempotente: hacerlo una vez o varias deja los datos en el mismo estado."},
 {id:"post",b:"enviar",tipo:"huecos",sinPagina:true,t:"Un POST completo",lineas:L_POST,ref:REF_POST,
  req:["Completa los cinco huecos para crear un evento. El programa se ejecuta de verdad.","Sin comillas: ya están escritas."],
  pista:"Tres opciones: el método, la cabecera que indica el formato del cuerpo y el cuerpo, convertido en texto.",
  chk:chkProgAsync({montar:montarPOST,casos:[{nombre:"Crear la Fira del Llibre",antes:'const URL_API = "'+URL_BASE+'";\nconst datos = '+JSON.stringify(NUEVO)+';\n',red:api(),espera:[[600,"201 · id 9"]]}],
   ayuda:(c,f,e)=>{const t=e[0].r.salida.map(x=>x.txt).join(" "); if(/415/.test(t))return "415: el servidor no reconoce el formato. La cabecera que lo indica es <code>Content-Type</code>; <code>Accept</code> es lo que esperamos recibir."; if(/400/.test(t))return "400: el cuerpo no ha llegado bien. Convierte el objeto en texto con <code>JSON.stringify()</code>."; return "";}})},
 {id:"ej",b:"servicio",tipo:"editor",t:"enviarJson()",
  esq:'// 1. Envía los datos con pedir(): método, cabeceras y cuerpo.\n\n// 2. Devuelve los datos de la respuesta.\n',
  req:["Usa el método recibido y envía <code>datos</code> como JSON.","Envía <code>Content-Type</code> y <code>Accept</code>, las dos con <code>application/json</code>.","Devuelve los datos de la respuesta. No captura los errores."],
  pista:"<code>pedir(ruta, { method: metodo, headers: { … }, body: JSON.stringify(datos) })</code>",
  casos:()=>CASOS_AS.ej,chk:chkAsync("ej")},
 {id:"ne",b:"servicio",tipo:"editor",t:"crearEvento()",
  esq:'// 1. Envía los datos a "/eventos" con enviarJson().\n\n// 2. Comprueba que la respuesta es un evento.\n\n// 3. Devuelve el evento creado.\n',
  req:["Envía un <code>POST</code> a <code>/eventos</code>.","Si la respuesta no supera <code>esEventoValido()</code>, lanza un <code>Error</code>: <code>El evento recibido no tiene el formato esperado.</code>","Devuelve el evento que envía el servidor."],
  pista:"<code>const creado = await enviarJson(\"POST\", \"/eventos\", datos);</code>",
  casos:()=>CASOS_AS.ne,chk:chkAsync("ne")},
 {id:"ga",b:"pagina",tipo:"editor",t:"gestionarAltaEvento(), con el servidor",alto:520,
  antes:["const enviando = ref(false);","const erroresServidor = ref<Record<string, string>>({});","// obtenerDatosEvento() prepara los datos del formulario para enviarlos."],
  esq:'intentoEnvio.value = true;\n\nif (!formularioValido.value) {\n  return;\n}\n\n// 1. Si ya se está enviando, no sigas. Si no, indícalo.\n//    Borra los errores y el mensaje anteriores.\n\n// 2. Crea el evento con obtenerDatosEvento() y añádelo.\n//    Muestra el mensaje y vacía el formulario.\n//    Pon intentoEnvio a false.\n\n// 3. Si falla, guarda los errores de los campos\n//    y muestra el mensaje.\n\n// 4. En los dos casos, ya no se está enviando.\n',
  req:["Mientras espera, <code>enviando</code> es <code>true</code>, y un segundo envío no hace nada.","Si va bien: añade el evento, muestra <code>El evento \"…\" se ha añadido correctamente.</code> y vacía el formulario.","Si falla: guarda <code>error.campos</code> en <code>erroresServidor</code> (si es un <code>ErrorApi</code>), muestra <code>mensajeDeError(error)</code> y conserva lo escrito."],
  pista:"Estructura: <code>enviando.value = true; try { … } catch (error) { … } finally { enviando.value = false; }</code>. El formulario se vacía dentro de <code>try</code>, después de recibir el evento.",
  casos:()=>CASOS_GA,chk:chkPagina("ga",CASOS_GA,AYUDA_GA,v=>/=\s*crearEvento\(/.test(v)?"Falta <code>await</code> delante de <code>crearEvento()</code>: sin él, <code>creado</code> es una promesa.":"")},
 {id:"br",b:"pagina",tipo:"editor",t:"borrarResena(), optimista",alto:300,
  esq:'// 1. Guarda la lista actual.\n\n// 2. Quita la reseña de la página.\n\n// 3. Pide al servidor que la borre con eliminarResena().\n\n// 4. Si falla, recupera la lista y avisa.\n',
  req:["La reseña desaparece de la página <b>antes</b> de que responda el servidor.","Si el servidor falla, vuelve a aparecer en el mismo sitio y <code>mensaje</code> muestra <code>No se ha podido borrar la reseña.</code> seguido del motivo."],
  pista:"<code>const anteriores = resenas.value;</code> Como <code>filter()</code> crea una lista nueva, <code>anteriores</code> no cambia y sirve para deshacer.",
  casos:()=>CASOS_BR,chk:chkPagina("br",CASOS_BR,(l,v)=>{
   if(!l[0].ok&&l[1].ok)return "Funciona, pero espera al servidor. Quita la reseña de la lista <b>antes</b> de <code>await eliminarResena()</code>.";
   if(l[0].ok&&l[1].ok&&!l[2].ok)return /catch/.test(v)?"En <code>catch</code>, devuelve a <code>resenas.value</code> la lista que habías guardado y escribe el mensaje.":"Si la petición falla, la página y el servidor dejan de coincidir. Captura el error y deshaz el cambio.";
   if(l[0].ok&&!l[1].ok)return "La reseña se quita de la página, pero el servidor no se entera: falta <code>await eliminarResena(resenaId)</code>.";
   return "";})},
 {id:"fin",b:"integracion",tipo:"auto",t:"Pruebas del paso 8",req:["Se ejecutan las pruebas sobre <b>tus</b> funciones juntas."],pista:"Revisa qué prueba falla y vuelve al reto correspondiente.",casos:()=>CASOS_FIN,chk:chkPagina(null,CASOS_FIN)}
];
