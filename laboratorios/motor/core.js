const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const nb=s=>typeof s==="string"?s.replace(/[  ]/g," "):s;
function ahora(){const d=new Date(),z=n=>(n<10?"0":"")+n; return z(d.getDate())+"/"+z(d.getMonth()+1)+"/"+d.getFullYear()+" "+z(d.getHours())+":"+z(d.getMinutes());}
function norm(s){return String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9]/g,"");}
function nombreBase(a){const p=String(a||"").trim().split(/\s+/).filter(Boolean); return p.length<2?null:norm(p[0])+"_"+norm(p.slice(1).join(""));}

/* ================= Estado y almacenamiento del laboratorio ================= */
let stoOk=true, mem=null;
function cargar(){
  let o=null;
  try{const s=localStorage.getItem(LAB.KEY); if(s)o=JSON.parse(s);}catch(e){stoOk=false;}
  if(!o)o=mem||{};
  o.alumno=o.alumno||""; o.retos=o.retos||{}; o.libre=o.libre||0;
  if(o.proyecto===undefined)o.proyecto=null; o.origen=o.origen||"";
  return o;
}
function guardar(o){
  mem=o;
  try{localStorage.setItem(LAB.KEY,JSON.stringify(o));}catch(e){stoOk=false; $("avisoSto").hidden=false;}
  try{
    const p=leerProyecto()||{};
    if(o.proyecto)Object.keys(o.proyecto).forEach(k=>{if(!p[k])p[k]=o.proyecto[k];});
    Object.assign(p,parteProyecto(o),{formato:FORMATO,version:1});
    if(o.alumno.trim())p.alumno=o.alumno.trim();
    localStorage.setItem(PROY_KEY,JSON.stringify(p));
  }catch(e){}
}
function upd(fn){const o=cargar(); fn(o); guardar(o); return o;}
function estado(o,id){return o.retos[id]||{n:0,ok:false,resp:"",ultima:"",pista:false};}
function tocar(id,fn){return upd(o=>{const e=o.retos[id]||(o.retos[id]={n:0,ok:false,resp:"",ultima:"",pista:false}); fn(e);});}

/* ================= Página de FestWeb ================= */
const frame=$("fw");
const IMGS=JSON.parse($("fw-img").textContent);
const cssImg=Object.keys(IMGS).map(k=>'img[src="/imagenes/'+k+'.svg"]{content:url("'+IMGS[k]+'");background:url("'+IMGS[k]+'") center/cover no-repeat;color:transparent}').join("\n");
const win=()=>frame.contentWindow, doc=()=>frame.contentDocument;
let cuerpo0=null, nodos=[];
const ENV={n:0,cancelado:null,recarga:false,reportado:0};
let enPruebas=false;
function montarPagina(){
  const FW_CSS=$("fw-css").textContent+(typeof CSS_FESTWEB==="string"?CSS_FESTWEB:"");
  const FW_BODY=typeof paginaFestWeb==="function"?paginaFestWeb($("fw-html").textContent):$("fw-html").textContent;
  return new Promise(res=>{
    frame.onload=()=>{
      const d=doc(), w=win();
      cuerpo0=d.body.cloneNode(true);
      d.addEventListener("click",ev=>{const a=ev.target.closest&&ev.target.closest("a"); if(a&&typeof ENLACES_VIVOS==="undefined")ev.preventDefault(); setTimeout(refrescar,0);},true);
      d.addEventListener("input",()=>setTimeout(refrescar,0),true);
      d.addEventListener("change",()=>setTimeout(refrescar,0),true);
      /* último manejador del envío: si nadie lo ha cancelado, lo cancela el laboratorio (si no, la página se recargaría) */
      w.addEventListener("submit",ev=>{
        ev.target.addEventListener("submit",e2=>{
          ENV.n++; ENV.cancelado=e2.defaultPrevented;
          if(!e2.defaultPrevented){e2.preventDefault(); ENV.recarga=true; if(!enPruebas)registrar("error",["El formulario se ha enviado sin preventDefault(): la página se habría recargado y se perdería todo."]);}
          setTimeout(refrescar,0);
        },{once:true});
      },true);
      w.addEventListener("error",ev=>{registrar("error",[(ev.error&&ev.error.name?ev.error.name+": ":"")+(ev.error&&ev.error.message||ev.message)]); ev.preventDefault();});
      const rep=w.HTMLFormElement.prototype.reportValidity, foco=w.HTMLElement.prototype.focus;
      w.HTMLFormElement.prototype.reportValidity=function(){ENV.reportado++; return enPruebas?this.checkValidity():rep.call(this);};
      w.HTMLElement.prototype.focus=function(){ if(!enPruebas)return foco.apply(this,arguments); };
      ajustar(); pintarArbol(); res();
    };
    frame.srcdoc='<!doctype html><html lang="es"><head><meta charset="utf-8"><title>FestWeb · Próximos eventos</title><style>'+FW_CSS+'\nbody{min-height:0}\n'+cssImg+'</style></head><body>'+FW_BODY+'</body></html>';
  });
}
function reiniciar(){ doc().body.replaceWith(cuerpo0.cloneNode(true)); }
function refrescar(){ ajustar(); pintarArbol(); pintarConsola(); pintarAlmacen(); }
function ajustar(){
  const d=doc(); if(!d||!d.documentElement)return;
  frame.style.height="300px";
  const h=Math.max(d.documentElement.scrollHeight,d.body?d.body.scrollHeight:0);
  frame.style.height=h+"px";
  const s=$("vista").clientWidth/960;
  $("lienzo").style.transform="scale("+s+")";
  $("sizer").style.height=(h*s)+"px";
}
function etiqueta(el){
  if(el===null)return "null";
  if(el===undefined)return "undefined";
  if(el.nodeType===3)return '#text "'+el.textContent.trim().slice(0,30)+'"';
  if(el.nodeType!==1)return String(el);
  let t="<"+el.tagName.toLowerCase();
  if(el.id)t+="#"+el.id;
  if(el.classList&&el.classList.length)t+="."+Array.from(el.classList).join(".");
  return t+">";
}
function pintarArbol(){
  const d=doc(); nodos=[]; let html="";
  (function rec(el,niv){
    const i=nodos.push(el)-1;
    let linea=" ".repeat(niv*2)+'&lt;<span class="tag">'+el.tagName.toLowerCase()+'</span>';
    if(el.id)linea+=' <span class="id">#'+esc(el.id)+'</span>';
    if(el.classList.length)linea+=' <span class="cls">.'+esc(Array.from(el.classList).join("."))+'</span>';
    for(const a of el.attributes){if(a.name.startsWith("data-")||a.name==="aria-pressed")linea+=' <span class="txt">'+esc(a.name)+'="'+esc(a.value)+'"</span>';}
    if(el.willValidate&&!el.validity.valid)linea+=' <span class="inv">:invalid</span>';
    linea+="&gt;";
    if(!el.children.length){const tx=el.textContent.trim(); if(tx)linea+=' <span class="txt">'+esc(tx.slice(0,34))+(tx.length>34?"…":"")+'</span>';}
    html+='<span class="n" data-i="'+i+'">'+linea+'</span>';
    for(const h of el.children)if(h.tagName!=="SCRIPT")rec(h,niv+1);
  })(d.body,0);
  const a=$("arbol"), top=a.scrollTop; a.innerHTML=html; a.scrollTop=top;
}
function resaltar(lista,sec){
  const capa=$("capa");
  if(!sec){capa.innerHTML=""; document.querySelectorAll("#arbol .n.hl").forEach(n=>n.classList.remove("hl"));}
  else capa.querySelectorAll(".sec").forEach(n=>n.remove());
  let primero=null;
  (lista||[]).forEach(el=>{
    if(!el||el.nodeType!==1||!el.isConnected)return;
    const r=el.getBoundingClientRect(), b=document.createElement("div");
    if(sec)b.className="sec";
    b.style.left=r.left+"px"; b.style.top=r.top+"px"; b.style.width=r.width+"px"; b.style.height=r.height+"px";
    capa.appendChild(b);
    if(!sec){
      const i=nodos.indexOf(el); const ln=i>=0?document.querySelector('#arbol .n[data-i="'+i+'"]'):null;
      if(ln){ln.classList.add("hl"); if(!primero)primero={r,ln};}
    }
  });
  if(primero){
    const s=$("vista").clientWidth/960, v=$("vista"), y=primero.r.top*s;
    if(y<v.scrollTop||y>v.scrollTop+v.clientHeight-60)v.scrollTop=Math.max(0,y-40);
    const a=$("arbol"), t=primero.ln.offsetTop-a.offsetTop;
    if(t<a.scrollTop||t>a.scrollTop+a.clientHeight-20)a.scrollTop=Math.max(0,t-40);
  }
}

/* ================= Almacenamiento simulado (localStorage y sessionStorage del programa) ================= */
class Almacen{
  constructor(){this.d=new Map();}
  get length(){return this.d.size;}
  key(i){return Array.from(this.d.keys())[i]??null;}
  getItem(k){k=String(k); return this.d.has(k)?this.d.get(k):null;}
  setItem(k,v){this.d.set(String(k),String(v));}
  removeItem(k){this.d.delete(String(k));}
  clear(){this.d.clear();}
}
let ALM={local:new Almacen(),sesion:new Almacen()};
const nuevoAlm=()=>({local:new Almacen(),sesion:new Almacen()});
function pintarAlmacen(){
  const p=$("almacen"); if(!p)return;
  const fila=(tipo,a)=>{const ks=Array.from(a.d.keys()); return ks.length?ks.map(k=>'<div><span class="clave">'+tipo+' · '+esc(k)+'</span> <span class="valor">'+esc(a.d.get(k))+'</span></div>').join(""):'<div class="vacia">'+tipo+': sin datos.</div>';};
  p.innerHTML=fila("localStorage",ALM.local)+fila("sessionStorage",ALM.sesion);
}

/* ================= Consola ================= */
let LOG=[], pendiente=false;
function texto(v){
  if(v&&v.nodeType)return etiqueta(v);
  if(typeof v==="string")return v;
  if(v===undefined)return "undefined";
  try{return typeof v==="object"?JSON.stringify(v):String(v);}catch(e){return String(v);}
}
function registrar(tipo,args){LOG.push({t:tipo,a:args}); if(!pendiente){pendiente=true; setTimeout(()=>{pendiente=false; pintarConsola();},0);}}
const consolaFalsa={log:(...a)=>registrar("log",a),info:(...a)=>registrar("log",a),warn:(...a)=>registrar("warn",a),error:(...a)=>registrar("error",a),
  table:(t)=>registrar("log",["(tabla) "+texto(t)]),group:(...a)=>registrar("log",["▼ "+a.map(texto).join(" ")]),groupEnd:()=>{},assert:(c,...a)=>{if(!c)registrar("error",["Assertion failed: "+a.map(texto).join(" ")]);}};
function pintarConsola(){
  const c=$("consola");
  c.innerHTML=LOG.length?LOG.slice(-60).map(x=>'<div class="'+(x.t==="error"?"err":x.t==="warn"?"warn":"")+'">'+(x.t==="error"?"✖ ":x.t==="warn"?"⚠ ":"")+esc(x.a.map(texto).join(" "))+'</div>').join(""):'<div class="vacia">Sin mensajes.</div>';
  c.scrollTop=c.scrollHeight;
}
const erroresLog=l=>l.filter(x=>x.t==="error").map(x=>x.a.map(texto).join(" "));

/* ================= Código del alumnado y de referencia ================= */
const H="\u0000";
function leerGuardado(r,s){ if(!s)return null; if(r.tipo==="editor"||r.tipo==="texto")return s; try{const a=JSON.parse(s); return Array.isArray(a)?a:null;}catch(x){return null;} }
/* cuerpo de una función: la de este laboratorio (indicada, resuelta o de referencia) o la de un laboratorio anterior (del proyecto o de referencia) */
function cuerpo(o,id,sobre){
  if(sobre&&sobre[id]!==undefined)return sobre[id];
  if(LAB.propias.includes(id)){const e=estado(o,id); return (e.ok&&e.resp)||FN[id].ref;}
  const p=o&&o.proyecto&&o.proyecto[FN[id].lab];
  return (p&&p.codigo&&p.codigo[id])||FN[id].ref;
}
function origenFuncion(o,id){
  if(LAB.propias.includes(id))return estado(o,id).ok?"tuya":"de referencia";
  const p=o&&o.proyecto&&o.proyecto[FN[id].lab];
  return p&&p.codigo&&p.codigo[id]?"tuya ("+NOMBRE_LAB(FN[id].lab)+")":"de referencia";
}
function todasLasFunciones(){return LAB.cadena.concat(LAB.propias);}
function libreria(o,sobre){
  /* codigoPropio(): la UP08 monta a su manera los componentes .vue, las rutas y los stores */
  return CONSTANTES+todasLasFunciones().map(id=>(typeof codigoPropio==="function"&&codigoPropio(FN[id],cuerpo(o,id,sobre)))||FN[id].js+"\n"+sinTipos(cuerpo(o,id,sobre))+"\n};\n").join("");
}
/* valores de un reto de huecos: indicados, resueltos o de referencia */
function huecos(o,id,sobre){
  if(sobre&&sobre[id]!==undefined)return sobre[id];
  const r=porId[id], e=estado(o,id), v=e.ok?leerGuardado(r,e.resp):null;
  return v||r.ref;
}
const O_VACIO={retos:{},proyecto:null,alumno:"",libre:0};
let PRE="";
/* objetos que recibe el programa en lugar de los del navegador. La unidad puede añadir los suyos con globalesUnidad() (UP06) */
function globalesEjecucion(){return Object.assign({console:consolaFalsa,localStorage:ALM.local,sessionStorage:ALM.sesion},typeof globalesUnidad==="function"?globalesUnidad():{});}
function ejecutar(codigo,alm){
  if(alm)ALM=alm;
  reiniciar(); LOG=[];
  const g=globalesEjecucion();
  try{ new (win().Function)(...Object.keys(g),'"use strict";\n'+codigo)(...Object.values(g)); return {ok:true}; }
  catch(e){ return {ok:false,err:e}; }
  finally{ ajustar(); pintarArbol(); pintarAlmacen(); }
}
function mensajeError(e){
  const n=e&&e.name||"Error", m=e&&e.message||String(e);
  let ayuda="";
  if(n==="ReferenceError")ayuda=" Estás usando un nombre que no existe: revisa los nombres de las variables, de los parámetros y de las funciones.";
  else if(n==="SyntaxError")ayuda=" Revisa comillas, paréntesis y llaves. Recuerda que solo debes escribir el cuerpo de la función.";
  else if(n==="TypeError")ayuda=" Estás usando una propiedad o un método sobre un valor que no lo tiene (quizá undefined o null).";
  return "<b>"+esc(n)+":</b> "+esc(m)+"."+ayuda;
}
function describir(v){
  if(v===null)return "null";
  if(v===undefined)return "undefined";
  if(typeof v==="string")return JSON.stringify(v);
  if(typeof v==="number"||typeof v==="boolean")return String(v);
  if(Array.isArray(v)&&v.length&&v.every(x=>x&&typeof x==="object"&&"nombre" in x))return "["+v.map(x=>x.nombre).join(", ")+"]";
  if(typeof v==="object"&&typeof v.length==="number"&&(typeof v.item==="function"||Array.isArray(v))){const a=Array.from(v); return (Array.isArray(v)?"Array":"NodeList")+"("+a.length+") [ "+a.slice(0,8).map(x=>x&&x.nodeType?etiqueta(x):JSON.stringify(x)).join(", ")+(a.length>8?", …":"")+" ]";}
  if(v&&v.nodeType)return etiqueta(v);
  if(typeof v==="function")return "ƒ "+(v.name||"función")+"()";
  try{return JSON.stringify(v);}catch(e){return String(v);}
}
const iguales=(a,b)=>typeof b==="object"&&b!==null?JSON.stringify(a)===JSON.stringify(b):typeof a===typeof b&&nb(a)===b;

/* ================= Pruebas de las funciones ================= */
function cargarFunciones(o,id,v,alm){
  const sobre={}; sobre[id]=v;
  const codigo=libreria(o,sobre)+"return { "+todasLasFunciones().map(f=>FN[f].nombre).join(", ")+" };";
  return new (win().Function)("localStorage","sessionStorage",'"use strict";\n'+codigo)(alm.local,alm.sesion);
}
/* cada caso: [descripción, función que llama (F, almacenamiento), valor esperado, preparación opcional del almacenamiento] */
function probarFuncion(id,v){
  const o=cargar();
  const lista=CASOS[id].map(([desc,llamar,esp,preparar])=>{
    const alm=nuevoAlm(); if(preparar)preparar(alm);
    let F, obt, err=null;
    try{ F=cargarFunciones(o,id,v,alm); }catch(e){ return {desc,ok:false,obt:e.name+": "+e.message,err:e,sintaxis:true}; }
    try{ obt=llamar(F,alm); }catch(e){ err=e; }
    const ok=!err&&iguales(obt,esp);
    return {desc:desc+" → "+describir(esp),ok,obt:err?(err.name+": "+err.message):describir(obt),valor:obt,err};
  });
  if(lista.length&&lista[0].sintaxis)return {ok:false,html:mensajeError(lista[0].err),lista:null};
  return {ok:lista.every(x=>x.ok),lista};
}
function chkFuncion(id){
  return function(v){
    const r=probarFuncion(id,v);
    if(!r.lista)return {ok:false,html:r.html};
    const extra=r.ok||!AYUDA[id]?"":AYUDA[id](r.lista,v);
    return {ok:r.ok,html:(r.ok?"Correcto: devuelve el resultado esperado en todas las llamadas.":"Todavía no devuelve el resultado esperado en todas las llamadas.")+(extra?"<p>"+extra+"</p>":"")+tablaCasos(r.lista)};
  };
}
let CODIGO_ACTUAL="";
/* vuelve a ejecutar el programa sin borrar el almacenamiento: simula recargar la página */
function recargar(){ const r=ejecutar(CODIGO_ACTUAL); if(!r.ok)throw r.err; }
function correrCasos(codigo,casos){
  const lista=[];
  enPruebas=true; CODIGO_ACTUAL=codigo;
  try{
    for(const c of casos){
      const alm=nuevoAlm(); if(c.preparar)c.preparar(alm);
      const r=ejecutar(codigo,alm);
      if(!r.ok)return {error:r.err};
      LOG=[];
      try{ c.hacer(); }catch(e){ return {error:e}; }
      const errs=erroresLog(LOG);
      const v=errs.length?{ok:false,obt:"Error: "+errs[0]}:c.ver();
      lista.push({desc:c.desc,ok:v.ok,obt:v.obt});
    }
  }finally{ enPruebas=false; }
  return {lista};
}
function tablaCasos(lista){
  return '<table class="casos">'+lista.map(x=>'<tr><td class="'+(x.ok?"bien":"mal")+'">'+(x.ok?"✔":"✖")+'</td><td>'+esc(x.desc)+(x.ok||!x.obt?"":'<span class="obt">obtenido: '+esc(x.obt)+'</span>')+'</td></tr>').join("")+'</table>';
}

/* ================= Acciones sobre la página ================= */
function fechaLocal(desp){const d=new Date(); d.setDate(d.getDate()+desp); return d.toLocaleDateString("sv-SE");}
const aDMA=f=>f.split("-").reverse().join("/");
const campo=id=>doc().querySelector("#"+id);
function rellenar(dat){
  const c=Object.assign({nombre:"",categoria:"",localidad:"",fecha:"",precio:"0",aforo:"",destacado:false},dat);
  ["nombre","localidad","fecha","precio","aforo"].forEach(k=>{campo(k).value=c[k];});
  campo("categoria").value=c.categoria; campo("destacado").checked=!!c.destacado;
}
function enviar(){ENV.n=0; ENV.cancelado=null; ENV.recarga=false; ENV.reportado=0; doc().querySelector("#formulario-evento").requestSubmit();}
function escribir(id,valor){const c=campo(id); c.value=valor; c.dispatchEvent(new (win().Event)("input",{bubbles:true}));}
function elegir(id,valor){const c=campo(id); c.value=valor; c.dispatchEvent(new (win().Event)("change",{bubbles:true}));}
function marcar(id,v){const c=campo(id); c.checked=v; c.dispatchEvent(new (win().Event)("change",{bubbles:true}));}
const tarjetas=()=>Array.from(doc().querySelectorAll("#catalogo .evento"));
const titulos=()=>tarjetas().map(t=>txt(t,".evento__titulo"));
const txt=(t,s)=>{const e=t&&t.querySelector(s); return e?nb(e.textContent).trim():"—";};
function resumenTarjeta(t){
  if(!t)return "(ninguna)";
  return "«"+txt(t,".evento__titulo")+"» · "+txt(t,".evento__fecha")+" · "+txt(t,".evento__precio")+" · "+txt(t,".evento__disponibilidad")+(t.classList.contains("agotado")?" · .agotado":"");
}
function pulsar(t,sel){ const e=(sel?t.querySelector(sel):null)||t.querySelector(".evento__titulo")||t; e.dispatchEvent(new (win().MouseEvent)("click",{bubbles:true})); }
const mensajeTxt=()=>nb(doc().querySelector("#mensaje-interaccion").textContent);

/* ================= Interfaz del laboratorio ================= */
let pestana="";
const idsBloque=b=>RETOS.filter(r=>r.b===b).map(r=>r.id);
function prepararPagina(){
  const o=cargar(), sobre={};
  ALM=nuevoAlm();
  if(pestana===LAB.bloqueFinal&&PREVIOS.every(id=>estado(o,id).ok)){ const r=ejecutar(programa(o)); if(!r.ok)ejecutar(PRE); }
  else{
    idsBloque(pestana).forEach(id=>{const r=porId[id], e=estado(o,id), v=leerGuardado(r,e.ok?e.resp:e.ultima); if(v&&(r.tipo==="editor"||r.tipo==="huecos"))sobre[id]=v;});
    const r=ejecutar(programa(o,sobre));
    if(!r.ok)ejecutar(PRE);
  }
  LOG=[]; pintarConsola(); pintarArbol(); pintarAlmacen(); resaltar([]);
}
function progreso(){
  const o=cargar(), hechos=RETOS.filter(r=>estado(o,r.id).ok).length;
  $("progTxt").textContent=hechos+" de "+RETOS.length+" retos";
  $("progBar").style.width=(hechos/RETOS.length*100)+"%";
  return o;
}
function pintarTabs(o){
  let h=BLOQUES.map(b=>{
    const rs=RETOS.filter(r=>r.b===b.id), ok=rs.filter(r=>estado(o,r.id).ok).length;
    return '<button role="tab" data-tab="'+b.id+'" aria-selected="'+(pestana===b.id)+'">'+b.titulo+(rs.length?' <span class="c">'+ok+'/'+rs.length+'</span>':'')+'</button>';
  }).join("");
  h+='<button role="tab" data-tab="libre" aria-selected="'+(pestana==="libre")+'">Consola libre</button>';
  h+='<button role="tab" data-tab="informe" aria-selected="'+(pestana==="informe")+'">Informe</button>';
  $("tabs").innerHTML=h;
}
const TIPOS_TS="SubmitEvent|MouseEvent|Event|void|IEvento|HTMLElement|HTMLInputElement|HTMLSelectElement|string|number|boolean|unknown|OpcionesEtiqueta|FiltrosCatalogo|CriterioOrden|ResumenCatalogo|EstadoBuscador|readonly IEvento\\[\\]|readonly number\\[\\]|IEvento\\[\\]|number\\[\\]|string\\[\\]|dato is IEvento";
const colorTS=s=>esc(s).replace(new RegExp("(: (?:"+(typeof TIPOS_EXTRA==="string"?TIPOS_EXTRA+"|":"")+TIPOS_TS+"))(?![\\w])","g"),'<span class="k">$1</span>').replace(/(&lt;HTML\w*Element&gt;)/g,'<span class="k">$1</span>');
function botones(r,e,txt){
  let h='<div class="acc">'+(txt||'<button class="btn pri" data-probar="'+r.id+'">'+(r.tipo==="test"||r.tipo==="clasificar"?"Comprobar":"Probar")+'</button>');
  if(!e.ok&&e.n>=2&&!e.pista&&r.pista)h+='<button class="btn" data-pista="'+r.id+'">Ver una pista</button>';
  h+='</div><div id="fb-'+r.id+'"></div>';
  if(e.pista&&!e.ok)h+='<div class="pista">💡 '+r.pista+'</div>';
  return h;
}
function PRUEBAS_DE(r){if(CASOS[r.id])return CASOS[r.id].map(c=>c[0]+" → "+describir(c[2]));if(typeof r.casos==="function")return r.casos().map(c=>c.desc);return [];}
function cajaReq(r){
  if(!r.req)return "";
  let pr=[]; try{pr=PRUEBAS_DE(r)||[];}catch(x){pr=[];}
  return '<div class="req"><b>✅ Para superar este reto</b><ul>'+r.req.map(x=>'<li>'+x+'</li>').join("")+'</ul>'+
    (pr.length?'<details><summary>Ver las pruebas que se harán ('+pr.length+')</summary><ol>'+pr.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol></details>':'')+'</div>';
}
function lineasCodigo(ls){return (ls||[]).map(l=>'<span class="l'+(/^\s*\/\//.test(l)?" atenuada":"")+'">'+(colorTS(l)||" ")+'</span>').join("");}
function htmlReto(r,o){
  const e=estado(o,r.id), guardado=leerGuardado(r,e.ok?e.resp:e.ultima);
  let h='<div class="reto'+(e.ok?" ok":"")+'" id="reto-'+r.id+'"><h3><span>'+(e.ok?"✔ ":"")+esc(r.t)+'</span><small>'+(e.n?e.n+" intento"+(e.n===1?"":"s"):"sin intentar")+'</small></h3>'+(r.texto?'<p>'+r.texto+'</p>':'')+cajaReq(r);
  if(r.tipo==="huecos"){
    const vals=guardado||[]; let k=0;
    h+='<div class="codigo">'+r.lineas.map(l=>{
      const p=l.split(H); let s=colorTS(p[0]);
      for(let i=1;i<p.length;i++){const n=k++; s+='<input type="text" spellcheck="false" autocomplete="off" autocapitalize="off" data-reto="'+r.id+'" data-n="'+n+'" class="'+(r.anchos&&r.anchos[n]?"ancho":"")+'" value="'+esc(vals[n]||"")+'" aria-label="Hueco '+(n+1)+'">'+colorTS(p[i]);}
      return '<span class="l'+(/^\s*\/\//.test(l)?" atenuada":"")+'">'+(s||" ")+'</span>';
    }).join("")+'</div>'+botones(r,e);
  }else if(r.tipo==="editor"){
    const f=FN[r.id];
    h+='<div class="codigo">'+(r.antes?lineasCodigo(r.antes)+'<span class="l"> </span>':"")+
      '<span class="l">'+colorTS(r.cab||f.cab)+'</span><textarea spellcheck="false" autocomplete="off" autocapitalize="off" data-reto="'+r.id+'" aria-label="Cuerpo de '+esc(r.t)+'"'+(r.alto?' style="min-height:'+r.alto+'px"':'')+'>'+esc(guardado||(r.esqDe?r.esqDe(o):r.esq)||"")+'</textarea>'+
      '<span class="l">'+esc(f&&f.cierre!==undefined?f.cierre:"};")+'</span></div>'+botones(r,e);
  }else if(r.tipo==="texto"){
    h+='<div class="codigo"><textarea spellcheck="false" autocomplete="off" autocapitalize="off" data-reto="'+r.id+'" aria-label="'+esc(r.t)+'" style="min-height:'+(r.alto||160)+'px">'+esc(guardado||(r.esqDe?r.esqDe(o):r.esq)||"")+'</textarea>'+lineasCodigo(r.despues)+'</div>'+botones(r,e);
  }else if(r.tipo==="test"){
    const v=guardado||[];
    h+=r.preguntas.map((q,i)=>'<fieldset class="preg"><legend>'+(i+1)+'. '+q[0]+'</legend>'+q[1].map((op,j)=>'<label><input type="radio" name="'+r.id+'-'+i+'" data-reto="'+r.id+'" data-n="'+i+'" value="'+j+'"'+(String(v[i])===String(j)?" checked":"")+'> '+op+'</label>').join("")+(e.ok?'<p class="explica">'+q[3]+'</p>':'')+'</fieldset>').join("")+botones(r,e);
  }else if(r.tipo==="clasificar"){
    const v=guardado||[];
    h+='<table class="clasif">'+r.items.map((it,i)=>'<tr><td>'+it[0]+'</td><td><select data-reto="'+r.id+'" data-n="'+i+'" aria-label="Clasificación del elemento '+(i+1)+'"><option value="">—</option>'+r.opciones.map((op,j)=>'<option value="'+j+'"'+(String(v[i])===String(j)?" selected":"")+'>'+esc(op)+'</option>').join("")+'</select></td></tr>').join("")+'</table>'+botones(r,e);
  }else if(r.tipo==="auto"){
    const faltan=PREVIOS.filter(id=>!estado(o,id).ok);
    h+='<p>'+(r.explica||"Se ejecutan las pruebas finales sobre el código que has escrito en todos los retos, sin ninguna parte de referencia.")+'</p>';
    if(faltan.length)h+='<div class="fb neutro">Resuelve antes todos los retos anteriores. Pendientes: '+faltan.map(id=>esc(porId[id].t)).join(", ")+'.</div>';
    h+=botones(r,e,'<button class="btn pri" data-probar="'+r.id+'"'+(faltan.length?" disabled":"")+'>Ejecutar las pruebas</button>');
  }
  return h+'</div>';
}
function pintar(){
  const o=progreso(); pintarTabs(o); const c=$("contenido");
  if(pestana==="libre"){
    c.innerHTML='<p class="intro">Prueba aquí cualquier expresión. Tienes <code>document</code>, <code>localStorage</code> y <code>sessionStorage</code> (los simulados del laboratorio) y todas las funciones del laboratorio (las tuyas, si ya las has resuelto). Por ejemplo: <code>'+esc(LAB.ejemploLibre)+'</code>. No cuenta para el informe.</p>'+
      '<div class="reto"><div class="codigo"><span class="l"><span class="k">&gt;</span> <input type="text" id="inLibre" class="ancho" style="width:80%" spellcheck="false" autocomplete="off" placeholder=\''+esc(LAB.ejemploLibre)+'\' aria-label="Expresión libre"></span></div>'+
      '<div class="acc"><button class="btn pri" id="btnLibre">Ejecutar</button></div><div id="fbLibre"></div></div>';
    return;
  }
  if(pestana==="informe"){pintarInforme(); return;}
  const b=BLOQUES.find(x=>x.id===pestana);
  if(b.partida){c.innerHTML='<p class="intro">'+b.intro+'</p>'+htmlPartida(o); return;}
  if(LAB.necesita&&!listo(o)){c.innerHTML='<p class="intro">'+b.intro+'</p><div class="fb neutro">Antes de empezar, elige tu punto de partida en la pestaña <b>0. Punto de partida</b>.</div>'; return;}
  let h='<p class="intro">'+b.intro+'</p>'+(typeof ayudaBloque==="function"?ayudaBloque(pestana,o):"");
  if(b.nota!==false&&LAB.propias.length&&pestana!==BLOQUES.find(x=>!x.partida).id&&pestana!==LAB.bloqueFinal)h+='<p class="nota">Las funciones de otros bloques que aún no hayas resuelto se completan por dentro con una versión de referencia, para que puedas probar este bloque por separado. Las pruebas finales solo usan tu código.</p>';
  h+=RETOS.filter(r=>r.b===b.id).map(r=>htmlReto(r,o)).join("");
  c.innerHTML=h;
}
function leer(r){
  if(r.tipo==="editor"||r.tipo==="texto")return document.querySelector('textarea[data-reto="'+r.id+'"]').value;
  if(r.tipo==="auto")return null;
  if(r.tipo==="test")return r.preguntas.map((q,i)=>{const s=document.querySelector('input[name="'+r.id+'-'+i+'"]:checked'); return s?s.value:"";});
  if(r.tipo==="clasificar")return Array.from(document.querySelectorAll('select[data-reto="'+r.id+'"]')).sort((a,b)=>a.dataset.n-b.dataset.n).map(s=>s.value);
  return Array.from(document.querySelectorAll('input[data-reto="'+r.id+'"]')).sort((a,b)=>a.dataset.n-b.dataset.n).map(i=>i.value.trim());
}
function chkSeleccion(r,v){
  const lista=(r.tipo==="test"?r.preguntas:r.items).map((q,i)=>{
    const ok=String(v[i])===String(r.tipo==="test"?q[2]:q[1]);
    const elegido=v[i]===""?"sin responder":(r.tipo==="test"?q[1][+v[i]]:r.opciones[+v[i]]);
    return {desc:r.tipo==="test"?(i+1)+". "+q[0].replace(/<[^>]+>/g,""):q[0].replace(/<[^>]+>/g,""),ok,obt:ok?"":(r.mostrarElegido===false?"":"has elegido: "+String(elegido).replace(/<[^>]+>/g,""))};
  });
  const ok=lista.every(x=>x.ok), n=lista.filter(x=>x.ok).length;
  return {ok,html:(ok?"Correcto: todas las respuestas son correctas.":n+" de "+lista.length+" correctas. Revisa las marcadas con ✖.")+tablaCasos(lista)};
}
let ocupado=false;
function probar(id){
  if(ocupado)return;
  const r=porId[id], v=leer(r), fb=$("fb-"+id), o=cargar();
  if((r.tipo==="editor"||r.tipo==="texto")&&!v.replace(/\/\/.*$/gm,"").trim()){fb.innerHTML='<div class="fb neutro">Escribe el código antes de probar.</div>'; return;}
  if(r.tipo==="huecos"&&v.some(x=>!x)){fb.innerHTML='<div class="fb neutro">Completa todos los huecos antes de probar.</div>'; return;}
  if((r.tipo==="test"||r.tipo==="clasificar")&&v.some(x=>x==="")){fb.innerHTML='<div class="fb neutro">Responde todas las preguntas antes de comprobar.</div>'; return;}
  let ok=false, html="", hl=[], resumenFin=null;
  const sobre={}; if(v!==null&&(r.tipo==="editor"||r.tipo==="huecos"))sobre[id]=v;
  const prog=r.tipo==="auto"?programa(o):programa(o,sobre);
  if(r.tipo==="test"||r.tipo==="clasificar"){const c=(r.chk||(x=>chkSeleccion(r,x)))(v); ok=c.ok; html=c.html;}
  else if(r.chk){
    ALM=nuevoAlm(); ejecutar(PRE);
    const c=r.chk(v);
    if(c&&typeof c.then==="function"){   // comprobación asíncrona (UP06)
      ocupado=true; fb.innerHTML='<div class="fb neutro">Ejecutando las pruebas…</div>';
      c.catch(e=>({ok:false,html:mensajeError(e)})).then(x=>{ocupado=false; ok=x.ok; html=x.html; hl=x.hl||[]; resumenFin=x.resumen||null; cerrar();});
      return;
    }
    ok=c.ok; html=c.html; hl=c.hl||[];
  }
  else{
    const previo=r.previo?r.previo(v):"";
    const res=correrCasos(prog,r.casos());
    if(res.error){ html=mensajeError(res.error); const ex=r.extraError?r.extraError(v,res.error):""; if(ex)html+="<p>"+ex+"</p>"; }
    else{
      ok=res.lista.every(x=>x.ok)&&!previo;
      const extra=r.extra?r.extra(res.lista,v):"";
      html=(ok?"Correcto: supera todas las pruebas.":(previo?"<p>"+previo+"</p>":"Todavía no supera todas las pruebas.")+(extra?"<p>"+extra+"</p>":""))+tablaCasos(res.lista);
      if(r.tipo==="auto"){const n=res.lista.filter(x=>x.ok).length; resumenFin=n+" de "+res.lista.length+" pruebas superadas"+(n<res.lista.length?": fallan «"+res.lista.filter(x=>!x.ok).map(x=>x.desc).join("», «")+"»":"");}
    }
  }
  cerrar();
  function cerrar(){
  const textoResp=r.tipo==="auto"?(resumenFin||"Error al ejecutar el código"):(r.tipo==="editor"||r.tipo==="texto"?v:JSON.stringify(v));
  const antes=estado(o,id).ok;
  tocar(id,e=>{ if(!e.ok){e.n++; e.ultima=textoResp; if(ok){e.ok=true; e.resp=textoResp; e.t=ahora();}} });
  /* la página queda funcionando con el código que se acaba de probar */
  ALM=nuevoAlm(); const vivo=ejecutar(prog); if(!vivo.ok)ejecutar(PRE);
  LOG=[]; pintarConsola(); pintarArbol(); pintarAlmacen(); resaltar(hl);
  pintar();
  if(antes&&!ok&&v!==null)restaurarEntrada(r,v);
  const pie=!r.sinPagina&&(r.tipo==="editor"||r.tipo==="huecos"||r.tipo==="auto")?'<p style="margin-top:6px">La página de FestWeb se ha generado con este código: compruébalo a la izquierda.</p>':'';
  const caja=$("fb-"+id); if(caja)caja.innerHTML='<div class="fb '+(ok?"ok":"ko")+'">'+html+pie+'</div>';
  }
}
function restaurarEntrada(r,v){
  if(r.tipo==="editor"||r.tipo==="texto")document.querySelector('textarea[data-reto="'+r.id+'"]').value=v;
  else if(r.tipo==="test")v.forEach((x,i)=>{const e=document.querySelector('input[name="'+r.id+'-'+i+'"][value="'+x+'"]'); if(e)e.checked=true;});
  else document.querySelectorAll('[data-reto="'+r.id+'"]').forEach(i=>{i.value=v[+i.dataset.n];});
}
function libre(){
  const entrada=$("inLibre").value.trim(); if(!entrada)return;
  upd(o=>{o.libre++;});
  let v; const g=globalesEjecucion();
  try{v=new (win().Function)("document",...Object.keys(g),'"use strict";\n'+(typeof DATOS==="string"?DATOS:"")+libreria(cargar())+'return ('+sinTipos(entrada)+'\n);')(doc(),...Object.values(g));}
  catch(e){resaltar([]); $("fbLibre").innerHTML='<div class="fb ko">'+mensajeError(e)+'</div>'; return;}
  pintarArbol(); pintarAlmacen();
  if(v&&typeof v.then==="function"){
    const caja=$("fbLibre"), t0=performance.now(), s=()=>' <span class="nota">('+((performance.now()-t0)/1000).toFixed(1).replace(".",",")+' s)</span>';
    resaltar([]); caja.innerHTML='<div class="fb neutro"><span class="res">→ Promise (pendiente)…</span></div>';
    v.then(x=>{caja.innerHTML='<div class="fb neutro"><span class="res">→ Promesa cumplida: '+esc(describir(x))+'</span>'+s()+'</div>';},
           e=>{caja.innerHTML='<div class="fb ko"><b>Promesa rechazada:</b> '+esc(e&&e.message?e.name+": "+e.message:describir(e))+s()+'</div>';});
    return;
  }
  const lista=v&&typeof v==="object"&&typeof v.length==="number"&&typeof v.item==="function"?Array.from(v):(v&&v.nodeType===1?[v]:[]);
  resaltar(lista);
  $("fbLibre").innerHTML='<div class="fb neutro"><span class="res">→ '+esc(describir(v))+'</span></div>';
}

/* ================= Cadena de laboratorios ================= */
/* la unidad la fija arranque.js a partir de LAB.unidad */
let UNIDAD="UP05", FORMATO="", PROY_KEY="", JSON_EJEMPLO="";
function fijarUnidad(u){UNIDAD=u||"UP05"; FORMATO="festweb-"+UNIDAD.toLowerCase(); PROY_KEY="dwec-festweb-"+UNIDAD.toLowerCase(); JSON_EJEMPLO="FestWeb_"+UNIDAD+"_Nombre_Apellido.json";}
const NOMBRE_LAB=k=>"A"+k.slice(1,3)+"."+k.slice(3);
function leerProyecto(){try{const s=localStorage.getItem(PROY_KEY); return s?JSON.parse(s):null;}catch(e){return null;}}
function nombreJSON(a){const b=nombreBase(a); return b?"FestWeb_"+UNIDAD+"_"+b+".json":null;}
function validarProyecto(d,necesita){
  if(!d||typeof d!=="object"||d.formato!==FORMATO)return "El archivo no es un archivo del proyecto de FestWeb de la "+UNIDAD+".";
  const falta=necesita.filter(k=>!d[k]);
  if(falta.length)return "El archivo no contiene los datos de la "+falta.map(NOMBRE_LAB).join(" ni de la ")+". Complétala antes, o parte de la versión del profesorado.";
  return "";
}
function leerArchivo(file){return new Promise((res,rej)=>{const fr=new FileReader(); fr.onload=()=>{try{res(JSON.parse(fr.result));}catch(e){rej(new Error("El archivo no es un JSON válido."));}}; fr.onerror=()=>rej(new Error("No se ha podido leer el archivo.")); fr.readAsText(file);});}
function bajar(blob,nombre){const url=URL.createObjectURL(blob), a=document.createElement("a"); a.href=url; a.download=nombre; document.body.appendChild(a); a.click(); setTimeout(()=>{document.body.removeChild(a); URL.revokeObjectURL(url);},500);}
function parteProyecto(o){
  const codigo={};
  LAB.propias.forEach(id=>{const e=estado(o,id); if(e.ok)codigo[id]=e.resp;});
  const parte={completo:RETOS.every(r=>estado(o,r.id).ok),codigo};
  if(typeof parteExtra==="function")Object.assign(parte,parteExtra(o));
  const res={}; res[LAB.parte]=parte; return res;
}
function exportarProyecto(){
  const o=cargar(), f=nombreJSON(o.alumno); if(!f)return false;
  const d=Object.assign({},o.proyecto||{},parteProyecto(o)); d.formato=FORMATO; d.version=1; d.alumno=o.alumno.trim(); d.generado=ahora(); d.ultimoLab=LAB.id;
  bajar(new Blob([JSON.stringify(d,null,2)],{type:"application/json"}),f); return f;
}
function listo(o){return !LAB.necesita||(o.proyecto&&LAB.necesita.every(k=>o.proyecto[k]));}
const nombreFN=id=>FN[id].etiqueta||FN[id].nombre+(FN[id].sfc?".vue":"()");
function resumenCadena(o){
  if(typeof resumenCadenaLab==="function")return resumenCadenaLab(o);
  const filas=LAB.cadena.map(id=>'<tr><td><code>'+nombreFN(id)+'</code></td><td>'+NOMBRE_LAB(FN[id].lab)+'</td><td>'+origenFuncion(o,id)+'</td></tr>').join("");
  return '<table class="res"><tr><th>Función</th><th>Actividad</th><th>Versión que se usa</th></tr>'+filas+'</table>';
}
function htmlPartida(o){
  const ant=LAB.necesita.map(NOMBRE_LAB).join(" y la ");
  if(listo(o)){
    const inc=LAB.necesita.filter(k=>o.proyecto[k]&&!o.proyecto[k].completo&&!o.proyecto[k].profesorado);
    return '<div class="panel-cadena"><h2>Punto de partida</h2><p>Trabajas con <b>'+esc(o.origen)+'</b>. '+(LAB.textoCadena||'Estas son las funciones de las actividades anteriores que utiliza este laboratorio:')+'</p>'+resumenCadena(o)+
      (inc.length?'<p class="nota" style="color:var(--ko)">La '+inc.map(NOMBRE_LAB).join(" y la ")+' no estaba terminada: las funciones que faltan se sustituyen por la versión de referencia.</p>':'')+
      '<div class="acc"><button class="btn" data-act="p-cambiar">Cambiar el punto de partida</button> <button class="btn pri" data-act="p-empezar">Empezar</button></div></div>';
  }
  const p=leerProyecto(), hay=p&&LAB.necesita.every(k=>p[k]);
  return '<div class="panel-cadena"><h2>Elige el punto de partida</h2><p>Este laboratorio utiliza el código que escribiste en la '+ant+'. Elige de dónde sale:</p><ol>'+
    '<li><b>Desde este navegador.</b> '+(hay?'He encontrado tu trabajo'+(p.alumno?' ('+esc(p.alumno)+')':'')+'. <button class="btn pri" data-act="p-navegador">Usar mi código</button>':'<span class="nota">No hay ninguna '+ant+' guardada en este navegador.</span>')+'</li>'+
    '<li><b>Desde el archivo del proyecto</b> que descargaste al terminar la actividad anterior (<code>FestWeb_'+UNIDAD+'_….json</code>): <input type="file" id="pArchivo" accept=".json,application/json" aria-label="Archivo del proyecto"></li>'+
    '<li><b>Versión del profesorado.</b> Si no hiciste la '+ant+' o has perdido el archivo: se usará la versión de referencia de sus funciones. Constará en tu informe. <button class="btn" data-act="p-defecto">Usar la versión del profesorado</button></li></ol><div id="fbPartida"></div></div>';
}
function fijarPartida(datos,origen){
  upd(o=>{o.proyecto={}; Object.keys(datos).forEach(k=>{if(/^a\d{4}$/.test(k))o.proyecto[k]=datos[k];}); o.origen=origen; if(!o.alumno&&datos.alumno)o.alumno=datos.alumno;});
  pintar(); prepararPagina();
}
function defecto(){const d={}; LAB.necesita.forEach(k=>d[k]={completo:true,codigo:{},profesorado:true}); return d;}
function accionPartida(act){
  if(act==="p-navegador"){fijarPartida(leerProyecto(),"tu código guardado en este navegador"); return true;}
  if(act==="p-defecto"){fijarPartida(defecto(),"la versión del profesorado"); return true;}
  if(act==="p-cambiar"){upd(o=>{o.proyecto=null; o.origen="";}); pintar(); return true;}
  if(act==="p-empezar"){pestana=BLOQUES.find(b=>!b.partida).id; pintar(); prepararPagina(); return true;}
  return false;
}
async function archivoPartida(t){
  if(t.id!=="pArchivo"||!t.files[0])return;
  try{const d=await leerArchivo(t.files[0]); const err=validarProyecto(d,LAB.necesita);
    if(err){$("fbPartida").innerHTML='<div class="fb ko">'+esc(err)+'</div>'; return;}
    fijarPartida(d,"el archivo "+t.files[0].name);
  }catch(e){$("fbPartida").innerHTML='<div class="fb ko">'+esc(e.message)+'</div>';}
}

/* ================= Informe en PDF ================= */
function nombrePDF(a){const b=nombreBase(a); return b?LAB.id+"_Laboratorio_"+b+".pdf":null;}
function pintarInforme(){
  const o=cargar(), f=nombrePDF(o.alumno), fj=nombreJSON(o.alumno);
  const hechos=RETOS.filter(r=>estado(o,r.id).ok).length, intentos=RETOS.reduce((s,r)=>s+estado(o,r.id).n,0), pistas=RETOS.filter(r=>estado(o,r.id).pista).length;
  let h='<div class="informe"><p class="intro">El informe recoge <b>qué has escrito en cada reto</b>, los intentos y las pistas usadas. Puedes descargarlo aunque no hayas terminado: los retos pendientes aparecerán como tales.</p>';
  h+='<table class="res"><tr><th>Bloque</th><th>Resueltos</th><th>Intentos</th></tr>'+BLOQUES.filter(b=>!b.partida).map(b=>{
    const rs=RETOS.filter(r=>r.b===b.id); return '<tr><td>'+b.titulo+'</td><td>'+rs.filter(r=>estado(o,r.id).ok).length+' de '+rs.length+'</td><td>'+rs.reduce((s,r)=>s+estado(o,r.id).n,0)+'</td></tr>';}).join("")+
    '<tr><th>Total</th><th>'+hechos+' de '+RETOS.length+'</th><th>'+intentos+'</th></tr></table><p>Pistas utilizadas: <b>'+pistas+'</b>'+(LAB.necesita?' · Punto de partida: <b>'+esc(o.origen||"sin elegir")+'</b>':'')+'</p>';
  h+='<label for="inAlumno">Nombre y apellidos</label><input type="text" id="inAlumno" value="'+esc(o.alumno)+'" autocomplete="name" placeholder="Nombre Apellido1 Apellido2">';
  h+='<div class="nombre-pdf" id="nomPdf">'+esc(f||LAB.id+"_Laboratorio_Nombre_Apellido.pdf")+'</div>';
  h+='<div class="acc"><button class="btn pri" id="btnPdf"'+(f?"":" disabled")+'>Descargar informe (PDF)</button> <button class="btn" id="btnReiniciar">Borrar mi progreso</button></div><div id="fbInf"></div>';
  h+='<div class="panel-cadena" style="margin-top:14px"><h2>Archivo del proyecto</h2><p>Guarda tu código para '+(LAB.siguiente?'continuar en la <b>'+LAB.siguiente+'</b>':'conservar el trabajo de toda la unidad')+'. Si haces la siguiente actividad en este mismo navegador, no te hará falta: el laboratorio lo encontrará solo.</p>'+
    '<div class="nombre-pdf" id="nomJson">'+esc(fj||JSON_EJEMPLO)+'</div><div class="acc"><button class="btn" id="btnJson"'+(fj?"":" disabled")+'>Descargar el archivo del proyecto</button></div><div id="fbJson"></div></div></div>';
  $("contenido").innerHTML=h;
}
/*PDF*/
function informe(o){
  const L=[], canon=[];
  const t=(x,s,b,i,m)=>{L.push({t:x,s:s,b:b,i:i,m:m}); canon.push(x);};
  const hechos=RETOS.filter(r=>estado(o,r.id).ok).length, intentos=RETOS.reduce((s,r)=>s+estado(o,r.id).n,0), pistas=RETOS.filter(r=>estado(o,r.id).pista).length;
  t(LAB.id+" · "+LAB.titulo+" · "+LAB.subtitulo,14,true);
  t("Desarrollo Web en Entorno Cliente · "+UNIDAD,10); t("");
  t("Alumno/a: "+o.alumno.trim(),11,true);
  t("Fecha del informe: "+ahora(),10);
  if(LAB.necesita)t("Punto de partida: "+(o.origen||"sin elegir"),10);
  t("Retos resueltos: "+hechos+" de "+RETOS.length+"   ·   Intentos totales: "+intentos+"   ·   Pistas usadas: "+pistas+"   ·   Pruebas en consola libre: "+o.libre,10);
  t("");
  if(LAB.necesita&&typeof informeCadenaLab==="function"){t(LAB.tituloCadena||"Código de actividades anteriores",11,true); informeCadenaLab(o).forEach(x=>t(x,9,false,1)); t("");}
  else if(LAB.necesita&&LAB.cadena.length){t("Funciones de actividades anteriores",11,true); LAB.cadena.forEach(id=>t(nombreFN(id)+": "+origenFuncion(o,id),9,false,1)); t("");}
  BLOQUES.filter(b=>!b.partida).forEach(b=>{
    const rs=RETOS.filter(r=>r.b===b.id);
    t(b.titulo+" ("+rs.filter(r=>estado(o,r.id).ok).length+"/"+rs.length+")",11,true);
    rs.forEach(r=>{
      const e=estado(o,r.id);
      t((e.ok?"[x] ":"[ ] ")+r.t+" — "+(e.ok?"resuelto":"pendiente")+", "+e.n+" intento"+(e.n===1?"":"s")+(e.pista?", con pista":""),10,false,1);
      const resp=e.ok?e.resp:e.ultima;
      if(!resp){t("(sin respuesta)",9,false,4,true); return;}
      if(!e.ok)t("último intento:",9,false,4);
      if(r.tipo==="huecos"){let a=[]; try{a=JSON.parse(resp);}catch(x){} a.forEach((v,k)=>t("hueco "+(k+1)+": "+v,9,false,4,true));}
      else if(r.tipo==="test"){let a=[]; try{a=JSON.parse(resp);}catch(x){} a.forEach((v,k)=>t((k+1)+". "+(v===""?"sin responder":r.preguntas[k][1][+v]).replace(/<[^>]+>/g,""),9,false,4));}
      else if(r.tipo==="clasificar"){let a=[]; try{a=JSON.parse(resp);}catch(x){} a.forEach((v,k)=>t(r.items[k][0].replace(/<[^>]+>/g,"")+" -> "+(v===""?"sin responder":r.opciones[+v]),9,false,4));}
      else if(r.tipo==="editor"||r.tipo==="texto")resp.split("\n").forEach(l=>t(l||" ",9,false,4,true));
      else t(resp,9,false,4);
    });
    t("");
  });
  t("Código de comprobación: "+hash(canon.join("|")),9,true);
  return L;
}
function descargar(){
  const o=cargar(), f=nombrePDF(o.alumno); if(!f)return;
  bajar(new Blob([construyePDF(informe(o))],{type:"application/pdf"}),f);
  $("fbInf").innerHTML='<div class="fb ok">Informe descargado como <code>'+esc(f)+'</code>. Súbelo a Aules.</div>';
}

/* ================= Eventos ================= */
document.addEventListener("click",ev=>{
  const b=ev.target.closest("button"); if(!b)return;
  if(b.dataset.tab){pestana=b.dataset.tab; pintar(); if(pestana!=="libre"&&pestana!=="informe"&&!(BLOQUES.find(x=>x.id===pestana)||{}).partida)prepararPagina(); return;}
  if(b.dataset.act&&accionPartida(b.dataset.act))return;
  if(b.dataset.probar){probar(b.dataset.probar); return;}
  if(b.dataset.pista){const id=b.dataset.pista, r=porId[id], v=leer(r);
    tocar(id,e=>{e.pista=true;}); pintar(); if(v)restaurarEntrada(r,v); return;}
  if(b.id==="btnLibre"){libre(); return;}
  if(b.id==="btnPdf"){descargar(); return;}
  if(b.id==="btnJson"){const f=exportarProyecto(); if(f)$("fbJson").innerHTML='<div class="fb ok">Descargado como <code>'+esc(f)+'</code>. Guárdalo junto a tu proyecto.</div>'; return;}
  if(b.id==="btnLimpiar"){resaltar([]); return;}
  if(b.id==="btnConsola"){ev.preventDefault(); LOG=[]; pintarConsola(); return;}
  if(b.id==="btnRestaurar"){prepararPagina(); return;}
  if(b.id==="btnAlmacen"){ev.preventDefault(); ALM.local.clear(); ALM.sesion.clear(); pintarAlmacen(); return;}
  if(b.id==="btnRecargar"){ev.preventDefault(); CODIGO_ACTUAL=CODIGO_ACTUAL||PRE; const r=ejecutar(ULTIMO_PROGRAMA()); if(!r.ok)registrar("error",[r.err.name+": "+r.err.message]); return;}
  if(b.id==="btnReiniciar"){
    if(b.dataset.seguro){const o=cargar(); guardar({alumno:o.alumno,retos:{},libre:0,proyecto:o.proyecto,origen:o.origen}); pintar();}
    else{b.dataset.seguro="1"; b.textContent="Pulsa otra vez para confirmar";}
  }
});
/* programa con el que está funcionando la página ahora mismo (para «Recargar la página») */
function ULTIMO_PROGRAMA(){
  const o=cargar(), sobre={};
  if(!(pestana===LAB.bloqueFinal&&PREVIOS.every(id=>estado(o,id).ok)))
    idsBloque(pestana).forEach(id=>{const r=porId[id], e=estado(o,id), v=leerGuardado(r,e.ok?e.resp:e.ultima); if(v&&(r.tipo==="editor"||r.tipo==="huecos"))sobre[id]=v;});
  return programa(o,sobre);
}
document.addEventListener("keydown",ev=>{
  const t=ev.target;
  if(t.tagName==="TEXTAREA"&&ev.key==="Tab"){ev.preventDefault(); const s=t.selectionStart; t.value=t.value.slice(0,s)+"  "+t.value.slice(t.selectionEnd); t.selectionStart=t.selectionEnd=s+2; return;}
  if(ev.key!=="Enter")return;
  if(t.tagName==="TEXTAREA"){ if(ev.ctrlKey||ev.metaKey){ev.preventDefault(); probar(t.dataset.reto);} return; }
  if(t.tagName==="INPUT"&&t.type==="text"&&t.dataset&&t.dataset.reto){ev.preventDefault(); probar(t.dataset.reto);}
  else if(t.id==="inLibre"){ev.preventDefault(); libre();}
});
document.addEventListener("input",ev=>{
  if(ev.target.id!=="inAlumno")return;
  const v=ev.target.value; upd(o=>{o.alumno=v;});
  const f=nombrePDF(v), fj=nombreJSON(v);
  $("nomPdf").textContent=f||LAB.id+"_Laboratorio_Nombre_Apellido.pdf"; $("btnPdf").disabled=!f;
  $("nomJson").textContent=fj||JSON_EJEMPLO; $("btnJson").disabled=!fj;
});
document.addEventListener("change",ev=>{ if(ev.target.id==="pArchivo")archivoPartida(ev.target); });
$("arbol").addEventListener("mouseover",ev=>{const n=ev.target.closest(".n"); if(n)resaltar([nodos[+n.dataset.i]],true);});
$("arbol").addEventListener("mouseleave",()=>resaltar([],true));
window.addEventListener("resize",ajustar);
