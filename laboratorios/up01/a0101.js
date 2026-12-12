/* ================= A01.01 · Anatomía de FestWeb ================= */
const LAB={id:"A01.01",parte:"a0101",unidad:"UP01",titulo:"Laboratorio de arquitectura",subtitulo:"Anatomía de FestWeb",KEY:"dwec-a0101-lab-v1",
  propias:[],cadena:[],bloqueFinal:"caso",siguiente:"A01.02",ejemploLibre:'document.querySelectorAll(".tarjeta").length'};

const PASOS_PETICION=["La persona escribe festweb.es en la barra de direcciones",
  "El navegador averigua qué servidor corresponde al dominio (DNS)",
  "El navegador establece una conexión cifrada con el servidor",
  "El navegador envía la petición del documento",
  "El servidor procesa la petición y devuelve index.html con el código 200",
  "El navegador analiza el HTML y descubre que necesita estilos, scripts e imágenes",
  "El navegador pide esos recursos adicionales",
  "El navegador construye la página y queda lista para la interacción"];
const ORDEN=PASOS_PETICION.map((_,i)=>"Paso "+(i+1));
/* los pasos se muestran desordenados */
const MEZCLA=[5,2,7,0,4,1,6,3];

const URL_A="https://festweb.es/eventos?categoria=musica&orden=fecha#resultados";
const LINEAS_URL=[
 "// "+URL_A,
 "Protocolo:              "+H,
 "Dominio:                "+H,
 "Puerto que se usa:      "+H,
 "Ruta:                   "+H,
 "Número de parámetros:   "+H,
 "Valor del parámetro orden: "+H,
 "Parte que NO se envía al servidor: "+H
];
const chkURL=chkHuecos([
 {desc:"Protocolo",acepta:["https"]},
 {desc:"Dominio",acepta:["festweb.es"]},
 {desc:"Puerto",acepta:["443"]},
 {desc:"Ruta",acepta:["/eventos"]},
 {desc:"Número de parámetros",acepta:["2","dos"]},
 {desc:"Valor de orden",acepta:["fecha"]},
 {desc:"Parte que no se envía",acepta:["#resultados","resultados","fragmento","el fragmento","#resultados (fragmento)"]}
],(l,v)=>{
  if(!l[2].ok)return "El puerto no aparece en la URL, pero existe: HTTPS usa por defecto el <b>443</b> (apartado 3.4).";
  if(!l[3].ok&&/\?/.test(v[3]))return "La ruta termina donde empiezan los parámetros, en el signo <code>?</code>.";
  if(!l[6].ok)return "El fragmento (lo que va detrás de <code>#</code>) solo lo usa el navegador para situarse en la página.";
  return "";
});

const BLOQUES=[
 {id:"tipos",titulo:"1. Aplicaciones web",intro:"¿Qué es estático y qué es dinámico en FestWeb? ¿En qué se diferencia una aplicación web de una de escritorio? (Apartado 2.)"},
 {id:"peticiones",titulo:"2. Peticiones y URL",intro:"Ordena el recorrido de una petición, analiza una URL y comprueba lo que has visto en el panel Red. (Apartado 3.)"},
 {id:"reparto",titulo:"3. Cliente y servidor",intro:"Decide dónde debe ejecutarse cada tarea de FestWeb con las tres preguntas del apartado 4.3."},
 {id:"caso",titulo:"4. Caso: la inscripción",intro:"Una inscripción en FestWeb recorre todo lo que has visto en la sesión. Responde a las preguntas sobre el caso. (Apartados 2 a 4.)"}
];

const RETOS=[
 {id:"est",b:"tipos",tipo:"clasificar",t:"Estático o dinámico",
  req:["Clasifica cada parte de FestWeb (apartado 2.3)."],
  opciones:["Estático: igual para todo el mundo","Dinámico: depende de los datos o de la persona"],
  items:[["El aviso legal",0],["El listado de próximos eventos",1],["El logotipo de FestWeb",0],["El perfil de la persona que ha iniciado sesión",1],
         ["La política de privacidad",0],["El número de entradas disponibles de un evento",1],["El historial de inscripciones",1],["La página «Quiénes somos»",0]],
  pista:"Pregúntate: si dos personas distintas abren esa parte a la vez, ¿ven exactamente lo mismo? Si depende de quién eres o de lo que hay en la base de datos, es dinámico."},
 {id:"tip",b:"tipos",tipo:"test",t:"Páginas, sitios y aplicaciones",
  req:["Responde a las cuatro preguntas (apartados 2.1, 2.2 y 2.4)."],
  preguntas:[
   ["¿Por qué FestWeb es una <b>aplicación</b> web y no solo un sitio web?",["Porque permite buscar, filtrar, inscribirse y gestionar información, no solo leerla.","Porque tiene muchas páginas.","Porque usa imágenes y estilos."],0,
    "Lo que define una aplicación es el peso de la interacción y el procesamiento. Un sitio con muchas páginas puede ser solo informativo."],
   ["FestWeb corrige un fallo en el servidor. ¿Quién recibe la corrección?",["Todo el mundo, la próxima vez que abra la aplicación.","Solo quien reinstale la aplicación.","Nadie hasta que actualice su navegador."],0,
    "La actualización centralizada es una de las grandes ventajas de las aplicaciones web: el navegador descarga siempre la versión del servidor."],
   ["¿Cuál de estas es una <b>desventaja</b> habitual de una aplicación web frente a una de escritorio?",["Su acceso a los archivos y dispositivos del equipo está limitado por el navegador.","Hay que instalarla en cada equipo.","Solo funciona en un sistema operativo."],0,
    "El navegador protege a la persona limitando lo que puede hacer el código. Las otras dos opciones son desventajas de las aplicaciones de escritorio."],
   ["Visual Studio Code está construido con tecnologías web, pero se instala en el equipo. ¿Qué demuestra?",["Que la frontera entre aplicaciones web y de escritorio es cada vez menos rígida.","Que es una aplicación web.","Que las tecnologías web solo sirven para páginas."],0,
    "Muchas aplicaciones de escritorio usan HTML, CSS y JavaScript, y muchas aplicaciones web se pueden instalar o funcionar sin conexión."]
  ]},
 {id:"ord",b:"peticiones",tipo:"clasificar",t:"El recorrido de una petición",mostrarElegido:false,
  texto:"Los pasos están desordenados. Indica qué número de paso es cada uno.",
  req:["Asigna a cada paso su posición en la secuencia (apartado 3.6). Cada número se usa una vez."],
  opciones:ORDEN,
  items:MEZCLA.map(i=>[PASOS_PETICION[i],i]),
  pista:"Sin saber qué servidor es, el navegador no puede conectarse; y sin analizar el HTML no sabe qué otros recursos necesita."},
 {id:"url",b:"peticiones",tipo:"huecos",sinPagina:true,t:"Las partes de una URL",lineas:LINEAS_URL,anchos:[0,1,0,1,0,0,1],
  ref:["https","festweb.es","443","/eventos","2","fecha","#resultados"],
  req:["Escribe cada parte de la URL tal como aparece (apartado 3.4).","Para el número de parámetros, escribe un número."],
  pista:"Separa la URL por sus símbolos: <code>://</code> tras el protocolo, <code>/</code> antes de la ruta, <code>?</code> antes de los parámetros, <code>&amp;</code> entre parámetros y <code>#</code> antes del fragmento.",
  chk:chkURL},
 {id:"red",b:"peticiones",tipo:"test",t:"Lo que muestra el panel Red",
  req:["Responde a las tres preguntas (apartados 3.3 y 3.5). Te ayudará haber hecho la práctica guiada del apartado 3.3."],
  preguntas:[
   ["Abres la página de FestWeb y el panel Red muestra 14 peticiones. ¿Por qué tantas?",["Porque el navegador pide primero el HTML y después cada hoja de estilos, script, imagen y fuente que el HTML necesita.","Porque el servidor envía la página en 14 trozos.","Porque cada pestaña abierta hace su propia petición."],0,
    "Cada recurso es una petición distinta. Por eso optimizar el número y el tamaño de los recursos acelera la carga."],
   ["Una imagen aparece en el panel Red con el código <code>404</code>. ¿Qué significa?",["Que el servidor no ha encontrado el recurso: la ruta de la imagen es incorrecta o el archivo no existe.","Que la imagen se ha cargado bien.","Que el servidor ha tenido un error interno."],0,
    "<code>200</code>: correcto · <code>404</code>: no encontrado · <code>500</code>: error del servidor."],
   ["FestWeb aplica un filtro de categoría y solo pide al servidor los datos de los eventos, sin recargar la página. ¿Qué tipo de recurso pide?",["Datos, por ejemplo en formato JSON.","Un documento HTML completo.","Una hoja de estilos."],0,
    "Las aplicaciones actuales pueden pedir solo los datos y actualizar una parte de la interfaz. Lo veremos con <code>fetch</code> más adelante."]
  ]},
 {id:"cs",b:"reparto",tipo:"clasificar",t:"¿Dónde se ejecuta cada tarea?",
  req:["Clasifica cada tarea (apartado 4.3): ¿necesita datos protegidos o quedar registrada? ¿Solo afecta a la interfaz de esta persona? ¿Conviene comprobarla al momento y garantizarla?"],
  opciones:["Cliente","Servidor","Ambos"],
  items:[["Abrir y cerrar el menú de navegación",0],["Comprobar la contraseña al iniciar sesión",1],["Avisar de que el campo «Correo» no tiene @",2],
         ["Guardar la inscripción para que se vea desde otro dispositivo",1],["Ordenar por fecha los eventos que ya se han descargado",0],["Comprobar que quedan entradas antes de cobrar",1],
         ["Cambiar al modo oscuro",0],["Comprobar que la fecha de un evento nuevo no es anterior a hoy",2],["Enviar el correo de confirmación",1],["Mostrar el total provisional mientras se eligen entradas",0]],
  pista:"Si algo debe quedar registrado o usa datos que no pueden llegar al navegador (contraseñas, entradas vendidas), es del servidor. Las comprobaciones de formulario se hacen en el cliente para avisar al momento, pero el servidor las repite."},
 {id:"seg",b:"reparto",tipo:"test",t:"Confianza en el cliente",
  req:["Responde a las tres preguntas (apartados 4.1, 4.2 y 4.4)."],
  preguntas:[
   ["Un compañero propone guardar la contraseña de la base de datos en <code>main.js</code> para que el navegador consulte los eventos directamente. ¿Qué le dices?",["Que no: el código del cliente se puede leer desde las DevTools y cualquiera obtendría la contraseña.","Que sí, si el archivo se llama de forma poco evidente.","Que sí, porque los módulos tienen su propio ámbito."],0,
    "Nada secreto puede ir en el código del cliente. El acceso a la base de datos lo hace la aplicación del servidor."],
   ["El formulario ya comprueba en el navegador que el precio no es negativo. ¿Debe comprobarlo también el servidor?",["Sí: alguien podría enviar la petición sin pasar por el formulario o modificar el código.","No: comprobarlo dos veces es repetir código.","Solo si el formulario es muy largo."],0,
    "La validación del cliente mejora la experiencia; la del servidor garantiza los datos."],
   ["¿Qué caracteriza a una SPA como la que será FestWeb?",["Carga un documento y actualiza su contenido al navegar, sin pedir un HTML nuevo para cada vista.","Tiene una única pantalla.","No se comunica con ningún servidor."],0,
    "Una SPA puede tener muchas vistas; lo que no hace es recargar el documento completo para cambiar de una a otra."]
  ]},
 {id:"caso",b:"caso",tipo:"test",t:"La inscripción en el Festival Mediterránea",
  texto:"Lucía abre <code>https://festweb.es/eventos/1#inscripcion</code> en su móvil, rellena el formulario y pulsa <b>Inscribirme</b>. El botón cambia a «Inscrito» y recibe un correo de confirmación.",
  req:["Responde a las cinco preguntas sobre el caso."],
  preguntas:[
   ["¿Quién actúa como <b>cliente</b> en este caso?",["El navegador del móvil de Lucía.","El servidor de festweb.es.","La base de datos de inscripciones.","El servicio de envío de correos."],0,
    "El cliente es el programa que solicita los recursos y muestra la interfaz: el navegador."],
   ["¿Qué parte de la dirección le indica al navegador que se sitúe en el formulario?",["<code>#inscripcion</code>, el fragmento.","<code>/eventos/1</code>, la ruta.","<code>festweb.es</code>, el dominio.","<code>https</code>, el protocolo."],0,
    "El fragmento no se envía al servidor: lo usa el navegador para situarse en una parte del documento."],
   ["¿Dónde se comprueba que todavía quedan plazas antes de confirmar la inscripción?",["En el servidor, porque necesita los datos actualizados de la base de datos.","En el navegador, porque es más rápido.","En ninguno: basta con que el botón esté activo.","En el servicio de correo."],0,
    "Las plazas libres dependen de las inscripciones de todo el mundo: solo el servidor tiene el dato actualizado y fiable."],
   ["El botón cambia a «Inscrito» antes de que llegue la respuesta del servidor y la respuesta es un error. ¿Qué ha pasado con la inscripción?",["No se ha registrado: el cambio del botón solo afectaba a la interfaz.","Se ha registrado, porque el botón lo dice.","Se registrará la próxima vez que Lucía abra la página.","Depende del navegador."],0,
    "Una respuesta visual del cliente no garantiza que la operación se haya guardado. La interfaz debe reflejar la respuesta del servidor."],
   ["¿Qué elemento de la arquitectura envía el correo de confirmación?",["Un servicio externo de correo, a petición de la aplicación del servidor.","El navegador de Lucía.","La base de datos.","El motor de renderizado."],0,
    "Las aplicaciones usan servicios de terceros para pagos, mapas o correos. Los coordina el servidor, que es quien tiene las credenciales."]
  ]}
];
