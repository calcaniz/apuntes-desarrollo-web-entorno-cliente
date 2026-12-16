/* ================= Asincronía de la UP06 =================
   Las comprobaciones ejecutan el código con temporizadores y red SIMULADOS sobre un reloj virtual:
   no hay esperas reales y el orden y los tiempos son siempre los mismos.
   La página de la izquierda y la consola libre usan tiempo real y la red simulada del panel «Red». */

/* ----- Reloj virtual ----- */
const LIMITE_TICKS=3000;
class Reloj{
  constructor(){this.t=0; this.cola=[]; this.n=0;}
  poner(f,ms,args,repetir){
    const id=++this.n, d=Math.max(0,Number(ms)||0);
    this.cola.push({id,t:this.t+d,f,args:args||[],cada:repetir?Math.max(4,d):0,orden:id}); return id;
  }
  quitar(id){this.cola=this.cola.filter(x=>x.id!==id);}
  activos(){return this.cola.length;}
  sacar(hasta){
    if(!this.cola.length)return null;
    const s=this.cola.reduce((a,b)=>b.t<a.t||(b.t===a.t&&b.orden<a.orden)?b:a);
    if(s.t>hasta)return null;
    if(s.cada){s.orden=++this.n; this.t=s.t; s.t+=s.cada;} else {this.quitar(s.id); this.t=s.t;}
    return s;
  }
}
/* cede el paso al navegador: se ejecutan todas las microtareas pendientes (promesas) */
const canalHueco=new MessageChannel(), esperasHueco=[];
canalHueco.port1.onmessage=()=>{const r=esperasHueco.shift(); if(r)r();};
const hueco=()=>new Promise(r=>{esperasHueco.push(r); canalHueco.port2.postMessage(0);});

/* ----- Entorno de ejecución: consola, temporizadores y red -----
   o: {vivo:bool, red:{url:{ms,status,json|texto,falla}}, enLinea:bool|()=>bool} */
let entornoActual=null;
function crearEntorno(o){
  const W=win(), env={salida:[],peticiones:[],vivo:!!o.vivo,vivos:new Set(),reloj:new Reloj(),t0:performance.now(),noFuncion:false,cerrado:false,red:o.red&&o.red.fabrica?o.red.fabrica():o.red||{},enLinea:typeof o.enLinea==="function"?o.enLinea:()=>o.enLinea!==false};
  if(entornoActual)cerrarEntorno(entornoActual);
  entornoActual=env;
  if(!W.__escuchaRechazos){W.__escuchaRechazos=true; W.addEventListener("unhandledrejection",ev=>{ev.preventDefault(); const e=ev.reason; if(entornoActual)entornoActual.apuntar("error",["Uncaught (in promise) "+(e&&e.message!==undefined?e.name+": "+e.message:texto(e))]);});}
  env.t=()=>env.vivo?Math.round(performance.now()-env.t0):env.reloj.t;
  env.apuntar=(tipo,a)=>{ if(env.cerrado)return; if(env.vivo)registrar(tipo,a); else env.salida.push({t:tipo,ms:env.reloj.t,txt:a.map(textoConsola).join(" ")}); };
  const poner=(f,ms,args,rep)=>{
    if(typeof f!=="function"){env.noFuncion=true; return 0;}
    if(!env.vivo)return env.reloj.poner(f,ms,args,rep);
    const real=(rep?setInterval:setTimeout)(()=>{ if(!rep)env.vivos.delete(real); lanzar(env,f,args); refrescar(); },ms); env.vivos.add(real); return real;
  };
  const quitar=id=>{ if(env.vivo){clearTimeout(id); clearInterval(id); env.vivos.delete(id);} else env.reloj.quitar(id); };
  env.poner=poner; env.quitar=quitar;
  const con=t=>(...a)=>env.apuntar(t,a);
  env.globales={
    console:Object.assign({},consolaFalsa,{log:con("log"),info:con("log"),warn:con("warn"),error:con("error"),table:x=>con("log")("(tabla) "+textoConsola(x))}),
    setTimeout:(f,ms,...a)=>poner(f,ms,a,false), clearTimeout:quitar,
    setInterval:(f,ms,...a)=>poner(f,ms,a,true), clearInterval:quitar,
    fetch:crearFetch(env,W), XMLHttpRequest:crearXHR(env,W), AbortController:W.AbortController,
    AbortSignal:{timeout:ms=>{const c=new W.AbortController(); poner(()=>c.abort(new W.DOMException("signal timed out","TimeoutError")),ms,[],false); return c.signal;},any:l=>W.AbortSignal.any(l),abort:m=>W.AbortSignal.abort(m)},
    navigator:Object.defineProperties({get onLine(){return env.enLinea();}},Object.getOwnPropertyDescriptors(o.nav||{}))
  };
  if(typeof globalesExtra==="function")Object.assign(env.globales,globalesExtra(env,W));
  return env;
}
const textoConsola=v=>v&&typeof v==="object"&&typeof v.then==="function"?"Promise {…}":v&&v.name&&v.message!==undefined?v.name+": "+v.message:texto(v);
function cerrarEntorno(env){env.cerrado=true; env.vivos.forEach(id=>{clearTimeout(id); clearInterval(id);}); env.vivos.clear();}
function lanzar(env,f,args){ try{f(...(args||[]));}catch(e){env.apuntar("error",["Uncaught "+(e&&e.name||"Error")+": "+(e&&e.message||e)]);} }
/* hace avanzar el reloj virtual hasta un instante, o hasta que se cumpla la condición */
async function avanzar(env,hasta,parar){
  for(let n=0;;n++){
    await hueco(); await hueco();
    if(parar&&parar())return;
    if(n>LIMITE_TICKS)throw new Error("Hay un temporizador que se repite sin parar: comprueba que se detiene con clearInterval()");
    const s=env.reloj.sacar(hasta);
    if(!s){ if(hasta!==Infinity)env.reloj.t=Math.max(env.reloj.t,hasta); return; }
    lanzar(env,s.f,s.args);
  }
}

/* ----- Red simulada ----- */
function respuestaPara(env,url,acepta,p){
  if(typeof env.red==="function")return Object.assign({ms:600,status:200},env.red(p));
  const r=env.red[url];
  if(r)return Object.assign({ms:600,status:200},r);
  /* como Vite: si no existe, index.html con código 200, salvo que se pida JSON expresamente */
  return /json/.test(acepta||"")?{ms:300,status:404,texto:""}:{ms:300,status:200,texto:"<!DOCTYPE html>\n<html lang=\"es\">…</html>",tipo:"text/html"};
}
const FRASES={200:"OK",201:"Created",204:"No Content",400:"Bad Request",409:"Conflict",413:"Payload Too Large",415:"Unsupported Media Type",404:"Not Found",500:"Internal Server Error",503:"Service Unavailable"};
const cuerpoDe=r=>r.texto!==undefined?r.texto:r.json===undefined?"":JSON.stringify(r.json);
function apuntarPeticion(env,url,metodo,via){const p={url,metodo,via,t:env.t(),fin:null,estado:"pendiente",cab:{},cuerpo:undefined}; env.peticiones.push(p); if(env.vivo)pintarRed(); return p;}
function cerrarPeticion(env,p,estado){p.estado=estado; p.fin=env.t(); if(env.vivo)pintarRed();}
function crearFetch(env,W){
  return function fetch(url,op){
    op=op||{}; url=String(url);
    const P=W.Promise, cab=new W.Headers(op.headers||{}), s=op.signal;
    /* como el navegador: si hay cuerpo y no se indica su tipo, lo pone él */
    if(op.body!==undefined&&!cab.has("content-type"))cab.set("content-type",op.body instanceof W.FormData?"multipart/form-data; boundary=----FestWeb":op.body instanceof W.URLSearchParams?"application/x-www-form-urlencoded;charset=UTF-8":"text/plain;charset=UTF-8");
    const p=apuntarPeticion(env,url,op.method||"GET","fetch");
    cab.forEach((v,k)=>{p.cab[k]=v;}); p.conSenal=!!s; p.cuerpo=op.body;
    return new P((res,rej)=>{
      if(s&&s.aborted){cerrarPeticion(env,p,"cancelada"); rej(s.reason); return;}
      const r=respuestaPara(env,url,cab.get("accept"),p), sin=!env.enLinea();
      const abortar=()=>{ if(p.estado!=="pendiente")return; env.quitar(id); cerrarPeticion(env,p,"cancelada"); rej(s.reason); };
      const id=env.poner(()=>{
        if(s)s.removeEventListener("abort",abortar);
        if(sin||r.falla){cerrarPeticion(env,p,"fallida"); rej(new W.TypeError("Failed to fetch"));}
        else{cerrarPeticion(env,p,r.status); res(crearRespuesta(W,r,url));}
      },sin?20:r.ms,[],false);
      if(s)s.addEventListener("abort",abortar);
    });
  };
}
function crearRespuesta(W,r,url){
  const tx=cuerpoDe(r), P=W.Promise;
  const leerUna=f=>function(){ if(o.bodyUsed)return P.reject(new W.TypeError("Body has already been consumed.")); o.bodyUsed=true; return new P((res,rej)=>{try{res(f(tx));}catch(e){rej(e);}}); };
  const o={ok:r.status>=200&&r.status<300,status:r.status,statusText:FRASES[r.status]||"",url,redirected:false,type:"basic",bodyUsed:false,
    headers:new W.Headers({"content-type":r.tipo||"application/json"}),json:leerUna(t=>W.JSON.parse(t)),text:leerUna(t=>t),blob:leerUna(t=>new W.Blob([t],{type:r.tipo||"application/json"}))};
  return o;
}
function crearXHR(env,W){
  return class XMLHttpRequest{
    constructor(){this.readyState=0; this.status=0; this.statusText=""; this.responseText=""; this.response=""; this.responseType=""; this._m={}; this._c={};}
    open(m,u){this._met=m; this._url=String(u); this.readyState=1;}
    setRequestHeader(k,v){this._c[k.toLowerCase()]=v;}
    addEventListener(t,f){(this._m[t]=this._m[t]||[]).push(f);}
    _emitir(t){const ev={type:t,target:this,currentTarget:this}; (this._m[t]||[]).forEach(f=>f.call(this,ev)); if(typeof this["on"+t]==="function")this["on"+t](ev);}
    getResponseHeader(k){return this._r&&/content-type/i.test(k)?(this._r.tipo||"application/json"):null;}
    send(){
      if(this.readyState!==1)throw new W.DOMException("The object's state must be OPENED.","InvalidStateError");
      const r=respuestaPara(env,this._url,this._c.accept), p=this._p=apuntarPeticion(env,this._url,this._met,"XMLHttpRequest"), sin=!env.enLinea();
      this._id=env.poner(()=>{
        this.readyState=4;
        if(sin||r.falla){cerrarPeticion(env,p,"fallida"); this._emitir("readystatechange"); this._emitir("error"); this._emitir("loadend"); return;}
        this._r=r; this.status=r.status; this.statusText=FRASES[r.status]||""; const tx=cuerpoDe(r);
        if(this.responseType==="json"){try{this.response=W.JSON.parse(tx);}catch(e){this.response=null;} this.responseText="(no disponible con responseType json)";}
        else{this.responseText=tx; this.response=tx;}
        cerrarPeticion(env,p,r.status); this._emitir("readystatechange"); this._emitir("load"); this._emitir("loadend");
      },sin?20:r.ms,[],false);
    }
    abort(){ if(this._p&&this._p.estado==="pendiente"){env.quitar(this._id); cerrarPeticion(env,this._p,"cancelada"); this._emitir("abort"); this._emitir("loadend");} }
  };
}

/* ----- Entorno «en vivo»: la página de la izquierda y la consola libre ----- */
const MODOS_RED=typeof MODOS_LAB!=="undefined"?MODOS_LAB:null;
function modoRed(){const s=$("selRed"); return s?s.value:"normal";}
function globalesUnidad(){
  const env=crearEntorno({vivo:true,enLinea:()=>modoRed()!=="sin"});
  /* la red se consulta en cada petición: así se puede cambiar de situación y pulsar «Reintentar» */
  Object.defineProperty(env,"red",{get:()=>typeof redDelModo==="function"?redDelModo(modoRed()):{}});
  pintarRed();
  return env.globales;
}
function pintarRed(){
  const c=$("red"); if(!c)return;
  const l=entornoActual?entornoActual.peticiones:[];
  c.innerHTML=l.length?l.slice(-12).map(p=>'<div><span class="clave">'+esc(p.metodo)+' '+esc(p.url)+'</span> <span class="valor">'+esc(String(p.estado))+(p.fin!==null?' · '+(p.fin-p.t)+' ms':'…')+'</span></div>').join(""):'<div class="vacia">Sin peticiones.</div>';
}

/* ----- Programas con salida en la consola ----- */
/* caso: {nombre, antes:"código previo", espera:["línea"|[ms,"línea"]], red, enLinea, hasta} */
async function ejecutarProgAsync(codigo,c){
  const env=crearEntorno({red:c.red,enLinea:c.enLinea,nav:c.nav});
  let err=null;
  try{ const g=Object.assign({localStorage:ALM.local,sessionStorage:ALM.sesion},env.globales);
    new (win().Function)(...Object.keys(g),'"use strict";\n'+protegerBucles((c.antes||"")+sinTipos(codigo)))(...Object.values(g));
    await avanzar(env,c.hasta||30000);
  }catch(e){err=e;}
  cerrarEntorno(env);
  return {salida:env.salida,err,env};
}
const tiempoTxt=ms=>ms+" ms";
function htmlLineaTiempo(sal){
  return '<p style="margin-top:8px"><b>Salida del programa, con el momento en que aparece cada línea:</b></p><div class="codigo tiempo">'+
    (sal.length?sal.slice(0,40).map(x=>'<span class="l'+(x.t==="error"?" err":"")+'"><span class="ms">'+tiempoTxt(x.ms)+'</span>'+(x.t==="error"?"✖ ":"")+esc(x.txt)+'</span>').join(""):'<span class="l atenuada">(no ha mostrado nada)</span>')+'</div>';
}
function salidaConTiempos(l){return '<span class="codigo tiempo" style="display:block;margin-top:6px">'+l.map(x=>'<span class="l"><span class="ms">'+tiempoTxt(x[0])+'</span>'+esc(x[1])+'</span>').join("")+'</span>';}
function chkProgAsync(o){
  return async function(v){
    const cod=o.montar?o.montar(v):v, limpio=sinComentarios(cod), filas=[], ejec=[];
    for(const c of o.casos){
      const r=await ejecutarProgAsync(cod,c); let ok=true, obt="";
      if(r.err){ok=false; obt=(r.err.name||"Error")+": "+(r.err.message||r.err);}
      else{
        obt=difLineas(c.espera.map(x=>x[1]),r.salida.map(x=>x.txt));
        if(!obt)c.espera.forEach((x,i)=>{if(!obt&&Math.abs(r.salida[i].ms-x[0])>(c.margen||0))obt="«"+x[1]+"» debería aparecer a los "+tiempoTxt(x[0])+" y aparece a los "+tiempoTxt(r.salida[i].ms);});
        ok=!obt;
      }
      filas.push({desc:c.nombre,ok,obt}); ejec.push({c,r,ok});
    }
    (o.reglas||[]).forEach(g=>{const ok=!!g.test(limpio,cod,ejec); filas.push({desc:g.desc,ok,obt:ok?"":(g.obt||"no se cumple")});});
    const ok=filas.every(x=>x.ok), m=ejec.find(x=>!x.ok)||ejec[0];
    const ay=ok?"":(m.r.env.noFuncion?AVISO_NOFUNCION:o.ayuda?o.ayuda(limpio,filas,ejec):"");
    return {ok,html:(ok?"Correcto: las líneas aparecen en el orden y en el momento esperados.":filas.filter(x=>x.ok).length+" de "+filas.length+" comprobaciones correctas. Revisa las marcadas con ✖.")+(ay?"<p>"+ay+"</p>":"")+tablaCasos(filas)+
      (m.r.err?"<p>"+mensajeError(m.r.err)+"</p>":"")+(o.casos.length>1?'<p style="margin-top:8px"><b>'+esc(m.c.nombre)+'</b></p>':"")+htmlLineaTiempo(m.r.salida)};
  };
}
const AVISO_NOFUNCION="<code>setTimeout()</code> y <code>setInterval()</code> han recibido algo que no es una función. Envía la función sin invocarla: <code>setTimeout(() =&gt; { … }, ms)</code> o <code>setTimeout(nombre, ms)</code>, sin paréntesis detrás del nombre.";

/* ----- Pruebas de funciones que devuelven promesas ----- */
/* caso: {desc, llamar:(F,env)=>…, ver:(res,env)=>({ok,obt}), red, enLinea, cte:"código que sustituye a CTE"} */
function describirRes(r){
  if(r.estado==="lanza")return "lanza "+r.error.name+": "+r.error.message;
  if(r.estado==="valor")return "devuelve "+describir(r.valor)+" en lugar de una promesa";
  if(r.estado==="pendiente")return "la promesa sigue pendiente después de 60 segundos";
  if(r.estado==="cumplida")return "se cumple a los "+tiempoTxt(r.t)+" con "+recorta(describir(r.valor));
  return "se rechaza a los "+tiempoTxt(r.t)+" con "+(r.error&&r.error.message!==undefined?r.error.name+": "+r.error.message:describir(r.error));
}
const recorta=s=>{s=String(s); return s.length>160?s.slice(0,157)+"…":s;};
const cumple=(valor,t)=>r=>({ok:r.estado==="cumplida"&&(valor===undefined?r.valor===undefined:iguales(r.valor,valor))&&(t===undefined||r.t===t),obt:describirRes(r)});
const rechaza=(mensaje,t)=>r=>({ok:r.estado==="rechazada"&&!!r.error&&r.error.message===mensaje&&(t===undefined||r.t===t),obt:describirRes(r)});
async function asentar(v,env,limite){
  const r={estado:"valor",valor:v};
  if(v&&typeof v==="object"&&typeof v.then==="function"){
    r.estado="pendiente"; r.valor=undefined;
    v.then(x=>{r.estado="cumplida"; r.valor=x; r.t=env.reloj.t;},e=>{r.estado="rechazada"; r.error=e; r.t=env.reloj.t;});
    await avanzar(env,limite||60000,()=>r.estado!=="pendiente");
  }
  return r;
}
async function probarAsync(id,v){
  const o=cargar(), lista=[], sobre={}; sobre[id]=v;
  for(const c of CASOS_AS[id]){
    const env=crearEntorno({red:c.red,enLinea:c.enLinea,nav:c.nav}), alm=nuevoAlm(); let F, res;
    const g=Object.assign({localStorage:alm.local,sessionStorage:alm.sesion},env.globales);
    try{ F=new (win().Function)(...Object.keys(g),'"use strict";\n'+(c.cte||CTE)+libreria(o,sobre)+"return { "+todasLasFunciones().map(f=>FN[f].nombre).join(", ")+" };")(...Object.values(g)); }
    catch(e){return {lista:null,html:mensajeError(e)};}
    try{ res=await asentar(c.llamar(F,env),env); }catch(e){ res={estado:"lanza",error:e}; }
    let x; try{x=c.ver(res,env);}catch(e){x={ok:false,obt:describirRes(res)};}
    lista.push({desc:c.desc,ok:x.ok,obt:x.obt,res,env});
    cerrarEntorno(env);
  }
  return {lista};
}
const CASOS_AS={}, AYUDA_AS={};
function chkAsync(id){
  return async function(v){
    const r=await probarAsync(id,v);
    if(!r.lista)return {ok:false,html:r.html};
    const ok=r.lista.every(x=>x.ok);
    const extra=ok?"":r.lista.some(x=>x.env.noFuncion)?AVISO_NOFUNCION:(AYUDA_AS[id]&&AYUDA_AS[id](r.lista,sinComentarios(v)))||consejoGeneral(r.lista,v);
    return {ok,html:(ok?"Correcto: la función se comporta como se espera en todas las situaciones.":"Todavía no se comporta como se espera en todas las situaciones.")+(extra?"<p>"+extra+"</p>":"")+tablaCasos(r.lista)};
  };
}
function consejoGeneral(l){
  const p=l.find(x=>!x.ok); if(!p)return "";
  if(p.res.estado==="valor"&&p.res.valor===undefined)return "La función no devuelve nada: ¿falta <code>return</code>? Sin él, quien la llama no recibe la promesa.";
  if(p.res.estado==="pendiente")return "La promesa no termina nunca: comprueba que se llama a <code>resolve()</code> o a <code>reject()</code> en todos los caminos.";
  return "";
}

/* ----- Pruebas sobre la página ----- */
/* caso: {desc, red, enLinea, cte, pasos:[[ms,función]]}: cada función actúa sobre la página o devuelve {ok,obt} */
async function correrPagina(codigo,casos){
  const lista=[];
  enPruebas=true;
  try{
    for(const c of casos){
      const cond={enLinea:c.enLinea!==false,red:c.red||{}};
      const env=crearEntorno({red:cond.red,enLinea:()=>cond.enLinea,nav:c.nav});
      const alm=nuevoAlm(); if(c.preparar)c.preparar(alm);
      reiniciar(); LOG=[];
      const g=Object.assign({localStorage:alm.local,sessionStorage:alm.sesion},env.globales);
      let fallo=null;
      try{
        new (win().Function)(...Object.keys(g),'"use strict";\n'+(c.cte?codigo.replace(CTE,()=>c.cte):codigo))(...Object.values(g));
        for(const [ms,f] of c.pasos){
          await avanzar(env,ms);
          const r=f(cond,env); if(r&&!r.ok){fallo="a los "+tiempoTxt(ms)+": "+r.obt; break;}
          await hueco();
        }
      }catch(e){ lista.push({desc:c.desc,ok:false,obt:(e.name||"Error")+": "+(e.message||e),err:e}); cerrarEntorno(env); continue; }
      const errs=env.salida.filter(x=>x.t==="error").map(x=>x.txt).concat(erroresLog(LOG));
      if(errs.length)fallo=(fallo?fallo+" · ":"")+"en la consola: "+errs[0];
      lista.push({desc:c.desc,ok:!fallo,obt:fallo||"",env});
      cerrarEntorno(env);
    }
  }finally{enPruebas=false;}
  return lista;
}
/* comprobador de una función de App.vue (id) o de las pruebas finales (sin id). previa: consejo que depende solo del código */
function chkPagina(id,casos,ayuda,previa){
  return async function(v){
    const o=cargar(), sobre={}; if(id)sobre[id]=v;
    const l=await correrPagina(programa(o,sobre),casos), ok=l.every(x=>x.ok), n=l.filter(x=>x.ok).length;
    const e=l.find(x=>x.err), limpio=sinComentarios(v||""), extra=ok?"":(previa&&previa(limpio))||(e?mensajeError(e.err):ayuda?ayuda(l,limpio):"");
    return {ok,html:(ok?"Correcto: supera todas las pruebas.":"Todavía no supera todas las pruebas.")+(extra?"<p>"+extra+"</p>":"")+tablaCasos(l),
      resumen:n+" de "+l.length+" pruebas superadas"+(ok?"":": fallan «"+l.filter(x=>!x.ok).map(x=>x.desc).join("», «")+"»")};
  };
}

/* ----- FestWeb: página que generan los laboratorios ----- */
const EVENTOS=[
 [1,"Festival Mediterránea","Música","Gandia, Valencia","2027-08-14","mediterranea","Escenario del Festival Mediterránea",true,35,5000,3200],
 [2,"Medusa Festival","Música electrónica","Cullera, Valencia","2027-08-16","medusa","Escenario del Medusa Festival",false,49.9,12000,11970],
 [3,"Nits al Castell","Teatro","Xàtiva, Valencia","2027-08-21","teatro","Representación teatral al aire libre",false,0,400,400],
 [4,"Jazz al Port","Música","València","2027-07-10","jazz","Concierto de jazz junto al puerto",false,22,800,350],
 [5,"Gran Fondo Costa Blanca","Deporte","Dénia, Alicante","2027-09-05","granfondo","Ciclistas en la salida del Gran Fondo",false,40,1500,1500],
 [6,"Jornadas Web Valencia","Tecnología","València","2027-10-02","jornadas","Auditorio de las Jornadas Web",true,15,300,120],
 [7,"Teatre al Carrer","Teatro","Alcoi, Alicante","2027-07-24","teatre","Actores en una plaza de Alcoi",false,0,600,150],
 [8,"Carrera Nocturna del Turia","Deporte","València","2027-11-13","carrera","Corredores de noche en el jardín del Turia",false,12,3000,2990]
].map(([id,nombre,categoria,localidad,fecha,img,textoAlternativo,destacado,precioEntrada,aforoTotal,entradasVendidas])=>
  ({id,nombre,categoria,localidad,fecha,imagen:"/imagenes/"+img+".svg",textoAlternativo,destacado,precioEntrada,aforoTotal,entradasVendidas}));
const RESENAS=[{id:1,eventoId:1,autor:"Laura",puntuacion:5,comentario:"Un cartel increíble y muy buen sonido."},{id:2,eventoId:1,autor:"Marc",puntuacion:4,comentario:"Muy buen ambiente, aunque hubo colas."},{id:3,eventoId:2,autor:"Sara",puntuacion:3,comentario:"La música, genial, pero faltaba sombra."}];
const CTE_EVENTOS="const eventosIniciales = "+JSON.stringify(EVENTOS)+";\nconst resenasIniciales = "+JSON.stringify(RESENAS)+";\n";
const CTE_VALIDAR=[
'const esEventoValido = (d) => typeof d === "object" && d !== null && ["id", "precioEntrada", "aforoTotal", "entradasVendidas"].every((k) => typeof d[k] === "number") && ["nombre", "categoria", "localidad", "fecha"].every((k) => typeof d[k] === "string");',
'const esResenaValida = (d) => typeof d === "object" && d !== null && ["id", "eventoId", "puntuacion"].every((k) => typeof d[k] === "number") && ["autor", "comentario"].every((k) => typeof d[k] === "string");',
'const recuperarEventos = (predeterminados) => { try { const d = JSON.parse(localStorage.getItem("festweb-eventos") ?? "null"); return Array.isArray(d) ? d.filter(esEventoValido) : [...predeterminados]; } catch { return [...predeterminados]; } };',''].join("\n");
const CSS_FESTWEB=`
.estado-carga{display:grid;justify-items:center;gap:.75rem;margin:1.5rem 0;padding:2rem 1.5rem;border:1px dashed #d9c3ad;border-radius:1rem;background:#fff;text-align:center;font-weight:650;color:#7a3d10}
.estado-carga:empty{display:none}
.estado-carga p{margin:0}
.estado-carga--error{border:1px solid #a52a2a;color:#a52a2a}
.boton-carga{padding:.5rem 1.1rem;border:1px solid #d76a20;border-radius:999px;background:#fff;color:#7a3d10;font:inherit;cursor:pointer}
.evento__valoracion{font-size:.9rem;color:#7a3d10}
`;
/* fuera el formulario de alta (no interviene en la unidad) y dentro el estado de la carga */
function paginaFestWeb(html){return html.replace(/<section\s+class="seccion-formulario"[\s\S]*?<\/section>/,"").replace('<div id="catalogo"','<div id="estado-carga" class="estado-carga"></div>\n<div id="catalogo"');}

/* simulación de App.vue (sin Vue): ref() vuelve a pintar la página cada vez que cambia su valor.
   vista: expresión que resume el estado de la carga: {estado:"cargando|error|listo", mensaje} */
const simularApp=o=>[
'let montado = false;',
'const ref = (valor) => ({ get value() { return valor; }, set value(nuevo) { valor = nuevo; if (montado) { pintar(); } } });',
'const MENSAJE_INICIAL = "Selecciona un evento para consultar sus datos.";',
'const mensaje = ref(MENSAJE_INICIAL);',
o.estado,
'const crear = (etiqueta, clase, texto) => { const e = document.createElement(etiqueta); if (clase) { e.className = clase; } e.textContent = texto; return e; };',
'const precio = (p) => p === 0 ? "Gratuito" : p.toFixed(2).replace(".", ",") + " €";',
'const valoracion = (id) => { const l = resenas.value.filter((r) => r.eventoId === id); return l.length === 0 ? "Sin reseñas" : "★ " + (l.reduce((t, r) => t + r.puntuacion, 0) / l.length).toFixed(1).replace(".", ",") + " · " + l.length + (l.length === 1 ? " reseña" : " reseñas"); };',
'function crearTarjeta(evento) {',
'  const libres = Math.max(0, evento.aforoTotal - evento.entradasVendidas);',
'  const tarjeta = crear("article", "evento" + (evento.destacado ? " destacado" : "") + (libres === 0 ? " agotado" : ""), ""); tarjeta.dataset.eventoId = String(evento.id);',
'  const imagen = document.createElement("img"); imagen.src = evento.imagen; imagen.alt = evento.textoAlternativo;',
'  const boton = crear("button", "boton-inscripcion", "Inscribirme"); boton.type = "button"; boton.addEventListener("click", () => gestionarInscripcion(evento.id));',
'  const contenido = crear("div", "evento__contenido", "");',
'  contenido.append(crear("p", "evento__categoria", evento.categoria), crear("h3", "evento__titulo", evento.nombre), crear("p", "evento__localidad", evento.localidad), crear("p", "evento__fecha", evento.fecha.split("-").reverse().join("/")),',
'    crear("p", "evento__precio", precio(evento.precioEntrada)), crear("p", "evento__disponibilidad", libres === 0 ? "Agotado" : libres < 50 ? "¡Últimas " + libres + " entradas!" : libres + " entradas disponibles"), crear("p", "evento__valoracion", valoracion(evento.id)), boton);',
'  tarjeta.append(imagen, contenido); return tarjeta;',
'}',
'function gestionarInscripcion(id) {',
'  const evento = eventos.value.find((e) => e.id === id); if (evento === undefined) { return; }',
'  const texto = "Inscripción solicitada: " + evento.nombre + " · " + precio(evento.precioEntrada);',
'  '+(o.mensaje||'mensaje.value = texto;'),
'}',
'function pintar() {',
'  const zona = document.querySelector("#estado-carga"), catalogo = document.querySelector("#catalogo"), vista = '+o.vista+';',
'  document.querySelector("#mensaje-interaccion").textContent = mensaje.value;',
'  zona.classList.toggle("estado-carga--error", vista.estado === "error");',
'  if (vista.estado === "cargando") { const p = crear("p", "", "Cargando los eventos…"); p.setAttribute("role", "status"); zona.replaceChildren(p);',
   o.cancelar?'    const c = crear("button", "boton-carga", "Cancelar"); c.type = "button"; c.dataset.accion = "cancelar"; c.addEventListener("click", () => cancelarCarga()); zona.append(c);':'',
'  } else if (vista.estado === "error") { const p = crear("p", "", vista.mensaje); p.setAttribute("role", "alert"); const b = crear("button", "boton-carga", "Reintentar"); b.type = "button"; b.dataset.accion = "reintentar"; b.addEventListener("click", () => iniciarCatalogo()); zona.replaceChildren(p, b);',
'  } else { zona.replaceChildren(); }',
'  catalogo.replaceChildren(...(vista.estado === "listo" ? eventos.value.map(crearTarjeta) : []));',
'}',
'montado = true; pintar();',
o.arranque||'',''].join("\n");

/* lo que se ve en la página */
function vistaPagina(){
  const z=doc().querySelector("#estado-carga"), n=tarjetas().length, al=z.querySelector('[role="alert"]');
  if(z.querySelector('[role="status"]'))return {e:"cargando",txt:"se ve «Cargando los eventos…»"+(n?" y "+n+" tarjetas":"")};
  if(al)return {e:"error",m:al.textContent,txt:"se ve el error «"+al.textContent+"»"};
  return {e:"listo",n,txt:n?"se ven "+n+" tarjetas":"no se ve ni el aviso de carga, ni un error, ni ninguna tarjeta"};
}
const seVe=(e,x)=>()=>{const v=vistaPagina(); return {ok:v.e===e&&(x===undefined||(e==="error"?v.m===x:v.n===x)),obt:v.txt};};
const pulsarCarga=a=>()=>{const b=doc().querySelector('[data-accion="'+a+'"]'); if(!b)return {ok:false,obt:"no aparece el botón «"+(a==="cancelar"?"Cancelar":"Reintentar")+"»: "+vistaPagina().txt}; b.click();};
const valoracionDe=n=>{const t=tarjetas().find(x=>txt(x,".evento__titulo")===n); return t?txt(t,".evento__valoracion"):"(sin tarjeta)";};
