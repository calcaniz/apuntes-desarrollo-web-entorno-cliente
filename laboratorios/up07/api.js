/* ================= API simulada de la UP07 =================
   Responde como servidor/servidor.mjs, con los datos en memoria.
   api({ms,fallo,fallos}): ms de cada respuesta · fallo: código con el que falla siempre · fallos: peticiones que fallan con un 503 */
const URL_BASE="http://localhost:3000/api";
const PROGRAMA_XML='<?xml version="1.0" encoding="UTF-8"?>\n<programa evento="1">\n  <nombre>Festival Mediterránea</nombre>\n  <actuacion hora="19:00" escenario="Playa">Apertura de puertas</actuacion>\n  <actuacion hora="20:30" escenario="Principal">Orquesta del Grau</actuacion>\n  <actuacion hora="22:00" escenario="Playa">Marea &amp; Amigos</actuacion>\n</programa>\n';
function crearApi(op){
  const copia=x=>JSON.parse(JSON.stringify(x)), bd={eventos:copia(EVENTOS),resenas:copia(RESENAS)};
  const sig=l=>Math.max(0,...l.map(x=>x.id))+1, mal=(status,error,campos)=>({status,json:campos?{error,campos}:{error}});
  const CAMPOS="Hay datos que no son correctos.";
  const f=p=>Object.assign({ms:f.op.ms},resolver(p));
  function resolver(p){
    if(!p.url.startsWith(URL_BASE))return /^https?:/.test(p.url)?{falla:true}:mal(404,"No existe esta dirección.");
    if(f.op.fallos>0){f.op.fallos--; return mal(503,"El servidor está ocupado. Inténtalo más tarde.");}
    if(f.op.fallo)return f.op.sinCuerpo?{status:f.op.fallo,texto:"<h1>Error</h1>",tipo:"text/html"}:mal(f.op.fallo,"El servidor ha tenido un problema.");
    const u=new URL(p.url), ruta=u.pathname.slice(4), m=p.metodo.toUpperCase(), acepta=p.cab.accept||"*/*", tipo=(p.cab["content-type"]||"").split(";")[0];
    const leer=()=>{ if(tipo!=="application/json")return {e:mal(415,"Envía los datos en JSON, con la cabecera Content-Type: application/json.")}; try{const d=JSON.parse(p.cuerpo); return d&&typeof d==="object"?{d}:{e:mal(400,"Se esperaba un objeto JSON.")};}catch(x){return {e:mal(400,"El cuerpo de la petición no es un JSON válido.")};} };
    let g;
    if(ruta==="/eventos"&&m==="GET"){
      const b=(u.searchParams.get("texto")||"").toLowerCase(), c=u.searchParams.get("categoria")||"";
      const l=bd.eventos.filter(e=>(e.nombre+"|"+e.localidad).toLowerCase().includes(b)&&(!c||e.categoria===c));
      if(/text\/csv/.test(acepta))return {texto:"id;nombre;categoria\r\n"+l.map(e=>e.id+";"+e.nombre+";"+e.categoria).join("\r\n"),tipo:"text/csv; charset=utf-8"};
      return {json:copia(l)};
    }
    if(ruta==="/eventos"&&m==="POST"){
      const {d,e}=leer(); if(e)return e; const c={}, n=String(d.nombre||"").trim();
      if(n.length<3)c.nombre="El nombre debe tener al menos 3 caracteres.";
      if(String(d.localidad||"").trim().length<3)c.localidad="La localidad debe tener al menos 3 caracteres.";
      if(!/^\d{4}-\d\d-\d\d$/.test(d.fecha))c.fecha="La fecha debe tener el formato AAAA-MM-DD.";
      if(typeof d.precioEntrada!=="number"||d.precioEntrada<0)c.precioEntrada="El precio no puede ser negativo.";
      if(!Number.isInteger(d.aforoTotal)||d.aforoTotal<1)c.aforoTotal="El aforo debe ser un número entero mayor que 0.";
      if(bd.eventos.some(x=>x.fecha===d.fecha&&x.nombre.toLowerCase()===n.toLowerCase()))c.nombre="Ya hay un evento con ese nombre en esa fecha.";
      if(Object.keys(c).length)return mal(400,CAMPOS,c);
      const x={id:sig(bd.eventos),nombre:n,categoria:d.categoria,localidad:d.localidad,fecha:d.fecha,imagen:"/imagenes/mediterranea.svg",textoAlternativo:"Cartel de "+n,destacado:d.destacado===true,precioEntrada:d.precioEntrada,aforoTotal:d.aforoTotal,entradasVendidas:0};
      bd.eventos.push(x); return {status:201,json:copia(x)};
    }
    if((g=/^\/eventos\/(\d+)(\/\w+)?$/.exec(ruta))){
      const x=bd.eventos.find(e=>e.id===+g[1]); if(!x)return mal(404,"No existe el evento "+g[1]+".");
      if(!g[2]&&m==="GET")return {json:copia(x)};
      if(g[2]==="/programa"&&m==="GET")return {texto:x.id===1?PROGRAMA_XML:'<?xml version="1.0"?>\n<programa evento="'+x.id+'"></programa>',tipo:"application/xml; charset=utf-8"};
      if(g[2]==="/cartel"&&m==="POST"){
        const c=p.cuerpo; if(!c||typeof c.get!=="function"||tipo!=="multipart/form-data")return mal(415,"Se esperaba un formulario. Con FormData, no escribas tú la cabecera Content-Type.");
        if(!/boundary=/.test(p.cab["content-type"]))return mal(415,"Se esperaba un formulario. Con FormData, no escribas tú la cabecera Content-Type.");
        const a=c.get("cartel"); if(!a||typeof a==="string")return mal(400,CAMPOS,{cartel:"Falta el archivo del cartel."});
        if(!/^image\/(png|jpeg|webp)$/.test(a.type))return mal(415,"El cartel debe ser una imagen PNG, JPEG o WebP.");
        x.imagen=f.op.urlDe?f.op.urlDe(a):"http://localhost:3000/carteles/"+x.id+"-1."+a.type.slice(6); return {json:copia(x)};
      }
      return mal(405,"Método no admitido.");
    }
    if(ruta==="/resenas"&&m==="GET"){const id=u.searchParams.get("eventoId"); return {json:copia(id?bd.resenas.filter(r=>r.eventoId===+id):bd.resenas)};}
    if((g=/^\/resenas\/(\d+)$/.exec(ruta))&&m==="DELETE"){ if(!bd.resenas.some(r=>r.id===+g[1]))return mal(404,"No existe la reseña "+g[1]+"."); bd.resenas=bd.resenas.filter(r=>r.id!==+g[1]); return {status:204,texto:""}; }
    return mal(404,"No existe esta dirección.");
  }
  f.bd=bd; f.op=Object.assign({ms:600,fallo:0,fallos:0},op);
  return f;
}
const api=op=>({fabrica:()=>crearApi(op)});

/* la página de la izquierda conserva los datos del servidor al recargar */
let apiViva=null;
const MODOS_API={normal:{ms:600,fallo:0},lenta:{ms:4000,fallo:0},"500":{ms:600,fallo:500},"503":{ms:600,fallo:0}};
const redDelModo=m=>{
  if(!apiViva)apiViva=crearApi({urlDe:a=>win().URL.createObjectURL(a)});
  if(apiViva.modo!==m){apiViva.modo=m; Object.assign(apiViva.op,MODOS_API[m]||MODOS_API.normal); apiViva.op.fallos=m==="503"?2:0;}
  return apiViva;
};
document.addEventListener("click",ev=>{ if(ev.target.id==="btnRecargar"&&apiViva)apiViva.modo=null; },true);

/* descargas: se registran en lugar de guardar el archivo */
function globalesExtra(env,W){
  env.descargas=[]; env.urls={}; env.pasos=[];
  W.HTMLAnchorElement.prototype.click=function(){ if(entornoActual&&entornoActual.descargas&&this.hasAttribute("download")){const e=entornoActual; e.descargas.push({nombre:this.download,href:this.href}); e.pasos.push("clic"); if(e.vivo)registrar("log",["Descarga: "+this.download]);} };
  const U=function(...a){return new W.URL(...a);};
  U.createObjectURL=b=>{const u="blob:festweb/"+(Object.keys(env.urls).length+1); env.urls[u]=b; env.pasos.push("crear"); return u;};
  U.revokeObjectURL=u=>{env.pasos.push("revocar "+u);};
  return {URL:U};
}
