/* ================= Vue en los laboratorios de la UP08 =================
   La página de la izquierda es una aplicación de Vue de verdad: vue.js, vue-router.js y pinia.js se cargan
   dentro del iframe (los genera preparar-vue.sh). El alumnado escribe archivos .vue completos y este archivo
   los convierte en componentes: quita los tipos, sustituye las macros de <script setup> y compila la plantilla. */
const ENLACES_VIVOS=true;   // los enlaces los atiende Vue Router, no el motor

/* quita los genéricos de una llamada o de una función, también con textos, objetos y funciones dentro: ref<"a" | null>(null) */
function quitarGenericos(s){
  let r="",i=0;
  while(i<s.length){
    const c=s[i];
    if(c==='"'||c==="'"||c==="`"){const j=finCadena(s,i); r+=s.slice(i,j); i=j; continue;}
    if(c==="/"&&s[i+1]==="/"){const j=s.indexOf("\n",i), k=j<0?s.length:j; r+=s.slice(i,k); i=k; continue;}
    if(c==="<"&&/[\w$]/.test(s[i-1]||"")){const j=cierreGenerico(s,i); if(j>0&&s[j+1]==="("){i=j+1; continue;}}
    r+=c; i++;
  }
  return r;
}
function cierreGenerico(s,i){
  for(let j=i,p=0;j<s.length;j++){
    const c=s[j];
    if(c==='"'||c==="'"){j=finCadena(s,j)-1; continue;}
    if(c==="<")p++;
    else if(c===">"&&s[j-1]!=="="){if(--p===0)return j;}
  }
  return -1;
}
/* nombres del objeto que describe un tipo: defineProps<{ evento: IEvento; abierto?: boolean }>() → [["evento","IEvento"],["abierto","boolean"]] */
function camposDeTipo(s,macro){
  const i=s.indexOf(macro+"<"); if(i<0)return [];
  const j=cierreGenerico(s,i+macro.length), t=s.slice(i+macro.length+1,j).trim().replace(/^\{|\}$/g,"");
  const l=[]; let p=0, a="";
  for(const c of t+";"){ if("([{<".includes(c))p++; else if(")]}>".includes(c))p--; if(p===0&&(c===";"||c===","||c==="\n")){const m=/^\s*(?:readonly\s+)?["']?([\w:-]+)["']?\s*\??\s*:\s*([\s\S]*)$/.exec(a); if(m)l.push([m[1],m[2].trim()]); a="";} else a+=c; }
  return l;
}
/* variables y funciones declaradas en el primer nivel: son las que ve la plantilla */
function declaradas(js){
  const n=new Set(); let p=0, decl=false;
  for(let i=0;i<js.length;i++){
    const c=js[i];
    if(c==='"'||c==="'"||c==="`"){i=finCadena(js,i)-1; continue;}
    if(c==="/"&&js[i+1]==="/"){const j=js.indexOf("\n",i); i=j<0?js.length:j; continue;}
    if(c==="/"&&js[i+1]==="*"){const j=js.indexOf("*/",i); i=j<0?js.length:j+1; continue;}
    if("([{".includes(c))p++; else if(")]}".includes(c))p--;
    if(p!==0)continue;
    if(c===";")decl=false;
    if(c===","&&decl){const m=/^,\s*([\w$]+)\s*(?:=|,|;|$)/.exec(js.slice(i,i+80)); if(m)n.add(m[1]); continue;}
    if(/[\w$.]/.test(js[i-1]||""))continue;
    const r=js.slice(i,i+400), f=/^(?:async\s+)?function\s+([\w$]+)/.exec(r), d=/^(?:const|let)\s+(?:([\w$]+)|\{([^}]*)\})/.exec(r);
    if(d)decl=true;
    if(f)n.add(f[1]);
    if(d&&d[1])n.add(d[1]);
    if(d&&d[2])d[2].split(",").forEach(x=>{const m=/([\w$]+)\s*(?:=.*)?$/.exec(x.trim()); if(m)n.add(m[1]);});
  }
  return [...n];
}
/* los import se comprueban, pero no se ejecutan: todo está ya en el mismo programa */
const importados=s=>{const n=[]; s.replace(/^\s*import\s+([\s\S]*?)\s+from\s*["'][^"']+["'];?/gm,(m,x)=>{if(!/^type\b/.test(x))x.replace(/[{}]/g,",").split(",").forEach(y=>{const k=/([\w$]+)\s*$/.exec(y.trim()); if(k&&!/^type\s/.test(y.trim()))n.push(k[1]);}); return m;}); return n;};
const sinImports=s=>s.replace(/^\s*import\s+[\s\S]*?\s+from\s*["'][^"']+["'];?[ \t]*$/gm,"").replace(/\bimport\(\s*["'][^"']*?([\w]+)\.vue["']\s*\)/g,"Promise.resolve($1)").replace(/^export\s+(?:default\s+)?/gm,"");
const limpiarTS=s=>sinTipos(quitarGenericos(sinImports(s)));

function partesVue(t){
  const s=/<script\b[^>]*>([\s\S]*?)<\/script>/.exec(t), i=t.search(/<template>/), j=t.lastIndexOf("</template>");
  return {script:s?s[1]:"",setup:!s||/<script\b[^>]*\bsetup\b/.test(t),plantilla:i>=0&&j>i?t.slice(i+10,j):null};
}
/* también las formas sin tipos: defineEmits(["cerrar"]), defineProps({ titulo: String }) y defineEmits<{ (e: "cerrar"): void }>() */
function camposDeLlamada(s,macro){
  const m=new RegExp(macro+"(?:<[\\s\\S]*?>)?\\(([\\s\\S]*?)\\)\\s*;").exec(s), g=new RegExp(macro+"<([\\s\\S]*?)>\\(").exec(s), n=[];
  if(g)g[1].replace(/\(\s*\w+\s*:\s*["']([\w:-]+)["']/g,(x,a)=>n.push([a,""]));
  if(m&&/^\s*\[/.test(m[1]))m[1].replace(/["']([\w:-]+)["']/g,(x,a)=>n.push([a,""]));
  else if(m&&/^\s*\{/.test(m[1]))m[1].replace(/(?:^\s*\{|,)\s*(\w+)\s*:\s*(\w*)/g,(x,a,t)=>n.push([a,t==="Boolean"?"boolean":""]));
  return n;
}
/* props desestructuradas: const { id } = defineProps<…>() sigue siendo reactivo, como en Vue 3.5 */
function propsReactivas(js){
  const m=/const\s*\{([^}]*)\}\s*=\s*defineProps\(\)\s*;?/.exec(js); if(!m)return js;
  let r=js.replace(m[0],"");
  m[1].split(",").map(x=>/^\s*(\w+)/.exec(x)).filter(Boolean).forEach(x=>{r=r.replace(new RegExp("(?<![\\w$.\"'])"+x[1]+"(?![\\w$\"']|\\s*:)","g"),"__props."+x[1]);});
  return r;
}
let nComp=0;
/* en los archivos que ya están hechos, la plantilla puede usar cualquier función de base.js */
const NOMBRES_BASE=[...BASE8.matchAll(/^const (\w+) = (?:async )?\(?\w*/gm)].map(m=>m[1]);
/* código JavaScript de un componente a partir de su archivo .vue. estricto: avisa de los import que faltan */
function componente(nombre,texto,estricto){
  const p=partesVue(texto), avisos=[];
  if(p.plantilla===null)avisos.push(nombre+".vue no tiene <template> … </template>.");
  if(!p.setup)avisos.push(nombre+".vue: falta «setup» en la etiqueta <script>.");
  const s=p.script, js=propsReactivas(limpiarTS(s)), modelos=[];
  quitarGenericos(s).replace(/defineModel\(\s*(?:["'`]([\w-]+)["'`])?/g,(m,n)=>modelos.push(n||"modelValue"));
  const campos=m=>{const l=camposDeTipo(s,m); return l.length?l:camposDeLlamada(quitarGenericos(s)===s||m==="defineEmits"?s:quitarGenericos(s),m);};
  const props=campos("defineProps"), eventos=campos("defineEmits").map(x=>x[0]);
  if(estricto){
    const im=importados(s), cod=sinComentarios(js);
    [...(p.plantilla||"").replace(/<!--[\s\S]*?-->/g,"").matchAll(/<([A-Z]\w*)/g)].map(m=>m[1]).filter((x,i,a)=>a.indexOf(x)===i&&!/^Router(Link|View)$|^(Transition|Teleport|KeepAlive)$/.test(x)&&!im.includes(x)).forEach(x=>avisos.push(nombre+".vue usa <"+x+"> sin importarlo."));
    ["ref","computed","watch","onMounted","onUnmounted","useId","storeToRefs","useRouter","useRoute"].filter(x=>new RegExp("(^|[^\\w$.])"+x+"\\(").test(cod)&&!im.includes(x)).forEach(x=>avisos.push(nombre+".vue usa "+x+"() sin importarla."));
  }
  const def="{"+props.map(([n,t])=>JSON.stringify(n)+":"+(/^boolean\b/.test(t)?"Boolean":"null")).concat(modelos.map(n=>JSON.stringify(n)+":null")).join(",")+"}";
  /* Vue guarda en memoria las plantillas compiladas: los espacios finales hacen que cada prueba la compile de nuevo y avise de sus errores */
  const marca=(++nComp).toString(2).replace(/0/g," ").replace(/1/g,"\n"), n=[...new Set(declaradas(js).concat(estricto?importados(s):NOMBRES_BASE))];
  return "const "+nombre+" = { __name: "+JSON.stringify(nombre)+", inheritAttrs: true, __avisos: "+JSON.stringify(avisos)+", props: "+def+", emits: "+JSON.stringify(eventos.concat(modelos.map(m=>"update:"+m)))+", template: "+JSON.stringify((p.plantilla||"").replace(/\s+as\s+(?:[A-Z][\w.]*|string|number)(?:\[\])*/g,"").trim()+marca)+
    ", setup(__props, __ctx) { const defineProps = () => __props, withDefaults = (p) => p, defineEmits = () => __ctx.emit, defineSlots = () => __ctx.slots, defineExpose = (x) => __ctx.expose(x), defineModel = (n) => Vue.useModel(__props, typeof n === \"string\" ? n : \"modelValue\");\n"+
    js+"\nreturn { "+n.join(", ")+" }; } };\n";
}
/* piezas que no son funciones normales: archivos .vue (sfc), textos (tpl) y bloques con otro cierre (fin) */
function codigoPropio(f,c){
  if(f.sfc)return componente(f.nombre,c,true);
  if(f.tpl)return "const "+f.nombre+" = "+JSON.stringify(c)+";\n";
  if(f.fin)return f.js+"\n"+limpiarTS(c)+"\n"+f.fin+"\n";
  return f.js+"\n"+limpiarTS(c)+"\n};\n";
}

/* ----- página: Vue se carga una vez; cada programa monta una aplicación nueva en #app ----- */
const CSS8=`
.navegacion{align-items:center}
.navegacion a[aria-current="page"]{color:#b5490f;text-decoration:underline;text-underline-offset:.3em}
.marca{font-size:1.4rem;font-weight:800;text-decoration:none}
.seccion-eventos h1{margin-bottom:1rem}
.boton-consulta{margin:.5rem .4rem 0 0;padding:.35rem .7rem;border:1px solid #d9c3ad;border-radius:999px;background:#fff;color:#7a3d10;font:inherit;font-size:.85rem;cursor:pointer}
.boton-consulta[aria-pressed="true"]{background:#b5490f;color:#fff}
.panel{margin:1.5rem 0;padding:1.25rem;border:1px solid #ead9cb;border-radius:1rem;background:#fff}
.panel__cabecera{display:flex;justify-content:space-between;gap:1rem}
.panel__cerrar{border:0;background:none;font:inherit;cursor:pointer}
.panel__acciones{margin-top:.8rem}
.ficha__cartel{display:block;width:min(100%,420px);margin:1rem 0;border-radius:1rem}
.evento__titulo a{color:inherit}
.error-campo{margin:.25rem 0 0;font-size:.85rem;color:#a52a2a}
.buscador{display:flex;flex-wrap:wrap;gap:1rem;align-items:end;margin-bottom:1rem;padding:1rem;border:1px solid #ead9cb;border-radius:1rem;background:#fff}
.buscador__campo{display:grid;gap:.3rem;font-size:.9rem;font-weight:650}
.buscador__texto{flex:1}
.buscador input[type=search],.buscador select{padding:.45rem .6rem;border:1px solid #9b8b7e;border-radius:.5rem;font:inherit}
#resenas{display:grid;gap:.5rem;margin-top:.5rem;padding:0;list-style:none}
dialog{margin:auto;padding:1.5rem;border:1px solid #ead9cb;border-radius:1rem}
`;
paginaFestWeb=()=>'<div id="app"></div><style>'+CSS8+(typeof CSS_LAB==="string"?CSS_LAB:"")+'</style><script src="vue.js"></'+'script><script src="vue-router.js"></'+'script><script src="pinia.js"></'+'script>';
const reiniciarBase=reiniciar;
reiniciar=function(){
  const W=win();
  if(W.__app){try{W.__app.unmount();}catch(e){} W.__app=null;}
  reiniciarBase();
  if(!W.__preparada){
    W.__preparada=true;
    /* los avisos de Vue salen por la consola del laboratorio */
    ["warn","error"].forEach(t=>{W.console[t]=(...a)=>apuntarVue(t,a.map(String).join(" "));});
    /* un enlace que nadie ha atendido recargaría la página entera */
    W.addEventListener("click",ev=>{const a=ev.target.closest&&ev.target.closest("a[href]"); if(a&&!ev.defaultPrevented){ev.preventDefault(); apuntarVue("error","El enlace a "+a.getAttribute("href")+" habría recargado la página entera. Usa RouterLink.");}});
  }
};
globalesExtra=()=>({});
const AVISOS_VUE=[
 [/Property "(\w+)" was accessed during render but is not defined/,m=>"La plantilla usa «"+m[1]+"», que no está declarada en <script setup>."],
 [/Failed to resolve component: ([\w-]+)/,m=>"No existe el componente <"+m[1]+">."],
 [/Template compilation error: ([^\n]*)/,m=>"Error en la plantilla: "+m[1]],
 [/Extraneous non-emits event listeners \(([^)]*)\)/,m=>"Se escucha el evento «"+m[1]+"», pero el componente no lo declara en defineEmits()."],
 [/Extraneous non-props attributes \(([^)]*)\)/,m=>"Se envía «"+m[1]+"», pero el componente no lo declara en defineProps()."],
 [/Component emitted event "([\w:-]+)" but it is neither declared/,m=>"El componente emite «"+m[1]+"» sin declararlo en defineEmits()."],
 [/Set operation on key "(\w+)" failed: target is readonly/,m=>"Se intenta cambiar la prop «"+m[1]+"»: las props son de solo lectura."],
 [/injection "Symbol\(router\)" not found|injection "Symbol\(route location\)" not found/,()=>"useRouter() y useRoute() solo funcionan dentro de <script setup>, no en otras funciones."]
];
function apuntarVue(tipo,m){
  m=String(m).replace(/^\[Vue warn\]:\s*/,"");
  const x=AVISOS_VUE.map(([re,f])=>{const r=re.exec(m); return r&&f(r);}).find(Boolean);
  if(entornoActual&&!entornoActual.cerrado)entornoActual.apuntar(x?"error":tipo,[x||m.split("\n")[0]]); 
}

/* ----- historial y barra de direcciones ----- */
let rutaInicial="/";            // dirección en la que arranca la aplicación
const rutaActual=()=>{const r=win().__router; return r?r.currentRoute.value.fullPath:"/";};
const pintarDireccion=()=>{const i=$("dir"); if(i&&document.activeElement!==i)i.value="localhost:5173"+rutaActual(); const t=$("tituloDoc"); if(t)t.textContent=doc().title;};
setInterval(pintarDireccion,400);
document.addEventListener("click",ev=>{
  const b=ev.target.closest&&ev.target.closest("[data-nav]"); if(!b)return; ev.preventDefault();
  const r=win().__router; if(!r)return;
  if(b.dataset.nav==="ir"){rutaInicial=$("dir").value.replace(/^\s*(https?:\/\/)?(localhost:\d+)?/,"").trim()||"/"; if(rutaInicial[0]!=="/")rutaInicial="/"+rutaInicial; ejecutar(ULTIMO_PROGRAMA()); rutaInicial="/"; $("dir").blur();}
  else r.go(b.dataset.nav==="atras"?-1:1);
  setTimeout(()=>{pintarDireccion(); refrescar();},60);
},true);
document.addEventListener("keydown",ev=>{if(ev.target.id==="dir"&&ev.key==="Enter"){ev.preventDefault(); document.querySelector('[data-nav="ir"]').click();}});

/* principio y final de cada programa */
const INICIO_VUE=[
 'const { ref, shallowRef, computed, watch, watchEffect, reactive, readonly, toRef, toRefs, toValue, onBeforeMount, onMounted, onBeforeUnmount, onUnmounted, onScopeDispose, nextTick, useId, useTemplateRef, effectScope, createApp } = Vue;',
 'const { createRouter, createMemoryHistory, useRouter, useRoute } = VueRouter;',
 'const { createPinia, defineStore, storeToRefs } = Pinia;',
 'window.__router = null; document.title = "FestWeb";',
 'const createWebHistory = () => { const h = createMemoryHistory(); h.replace(window.__ruta); return h; };',''].join("\n");
/* raiz: componente principal · comps: nombres que se registran · usar: plugins */
const montarApp=(raiz,comps,usar)=>[
 '{ const app = createApp('+raiz+'), lista = { '+comps.join(", ")+' };',
 'const avisar = (m) => console.error(m);',
 'Object.values(lista).forEach((c) => c.__avisos.forEach(avisar));',
 'Object.entries(lista).forEach(([n, c]) => app.component(n, c));',
 'app.config.warnHandler = (m) => window.console.warn(m);',
 'app.config.errorHandler = (e) => console.error("Uncaught " + (e?.name ?? "Error") + ": " + (e?.message ?? e));',
 (usar||[]).map(x=>'app.use('+x+');').join(" "),
 (usar||[]).includes("router")?'window.__router = router;':'',
 'window.__app = app; app.mount("#app"); }',''].join("\n");
const ejecutarBase=ejecutar;
ejecutar=function(codigo,alm){win().__ruta=rutaInicial; return ejecutarBase(codigo,alm);};

/* ----- ayudas para las pruebas ----- */
const pincharEl=e=>{e.dispatchEvent(new (win().MouseEvent)("click",{bubbles:true,cancelable:true,button:0}));};
const qs=s=>doc().querySelector(s);
const botonDe=(t,zona)=>[...(zona||doc()).querySelectorAll("button, a, label")].find(x=>nb(x.textContent).trim().startsWith(t));
const pinchar=(t,sel)=>()=>{const z=sel?(typeof sel==="function"?sel():qs(sel)):null; if(sel&&!z)return {ok:false,obt:"no se encuentra la zona donde pulsar «"+t+"»"}; const b=botonDe(t,z); if(!b)return {ok:false,obt:"no aparece «"+t+"»"}; pincharEl(b);};
const enTarjeta=n=>()=>tarjetas().find(x=>txt(x,".evento__titulo")===n);
const seLee=(t,sel)=>()=>{const e=sel?qs(sel):qs("#app"), x=e?nb(e.textContent).replace(/\s+/g," ").trim():""; return {ok:x.includes(t),obt:e?(x?"se lee «"+recorta(x)+"»":"no se ve nada"):"no aparece "+sel};};
const noSeLee=(t,sel)=>()=>{const x=seLee(t,sel)(); return {ok:!x.ok,obt:"se sigue viendo «"+t+"»"};};
const hayTarjetas=n=>()=>({ok:tarjetas().length===n,obt:"se ven "+tarjetas().length+" tarjetas"+(tarjetas().length?"":": «"+recorta(nb((qs("#app")||{}).textContent||"").trim())+"»")});
const enRuta=r=>()=>({ok:rutaActual()===r,obt:"la dirección es "+rutaActual()});
const escribirEn=(sel,v)=>()=>{const c=qs(sel); if(!c)return {ok:false,obt:"no aparece el campo "+sel}; if(c.type==="checkbox")c.checked=v; else c.value=v; c.dispatchEvent(new (win().Event)(c.tagName==="SELECT"||c.type==="checkbox"?"change":"input",{bubbles:true}));};
const espera=()=>{};
const peticionesA=(re,n)=>(c,env)=>{const k=env.peticiones.filter(p=>re.test(p.metodo+" "+p.url.replace(URL_BASE,""))).length; return {ok:k===n,obt:"se han hecho "+k+" peticiones"};};
/* los casos pueden indicar la dirección de partida (ruta) y una aplicación de prueba propia (app: código que sustituye al montaje) */
function chkVue(id,casos,ayuda,previa,montar){
  return async function(v){
    const o=cargar(), sobre={}; if(id)sobre[id]=v;
    let l=[];
    for(const c of (typeof casos==="function"?casos():casos)){
      let cod; try{cod=c.app?montar(o,sobre,c.app):programa(o,sobre);}catch(e){return {ok:false,html:mensajeError(e)};}
      win().__ruta=c.ruta||"/";
      l=l.concat(await correrPagina(cod,[c]));
      if(l[l.length-1].err&&l[l.length-1].err.name==="SyntaxError")break;
    }
    const ok=l.every(x=>x.ok), n=l.filter(x=>x.ok).length, e=l.find(x=>x.err), limpio=sinComentarios((v||"").replace(/<!--[\s\S]*?-->/g,""));
    const extra=ok?"":(previa&&previa(limpio,l))||(e?mensajeError(e.err):ayuda?ayuda(l,limpio):"");
    return {ok,html:(ok?"Correcto: supera todas las pruebas.":"Todavía no supera todas las pruebas.")+(extra?"<p>"+extra+"</p>":"")+tablaCasos(l),
      resumen:n+" de "+l.length+" pruebas superadas"+(ok?"":": fallan «"+l.filter(x=>!x.ok).map(x=>x.desc).join("», «")+"»")};
  };
}
/* los archivos .vue tienen líneas largas: se parten en pantalla, sin cambiar el texto */
document.head.append(Object.assign(document.createElement("style"),{textContent:".codigo textarea{white-space:pre-wrap;overflow-wrap:anywhere}#selRed{max-width:165px}"}));
