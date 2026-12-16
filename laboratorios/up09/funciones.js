/* ================= Archivos de la UP09 =================
   mod: archivo .ts completo, con sus export · fin: bloque con otro cierre · prueba: archivo .test.ts (no forma parte del programa) */
/* los tipos los quita Sucrase: admite cualquier archivo de TypeScript */
let lineaInicial=0;
sinTipos=function(c){
  try{return Sucrase.transform(String(c),{transforms:["typescript"],disableESTransforms:true}).code;}
  catch(e){const m=/^(?:Error transforming[^:]*: )?([\s\S]*?) \((\d+):\d+\)$/.exec(e.message); return "throw new SyntaxError("+JSON.stringify(m?"en la línea "+Math.max(1,m[2]-lineaInicial)+" de lo que has escrito: "+m[1]:e.message)+");";}
};
const codigoPropio8=codigoPropio;
codigoPropio=function(f,c){
  if(f.prueba)return "\n";
  if(f.mod)return limpiarTS(c)+"\n";
  /* los bloques con otro cierre (una lista de rutas, un store) no se pueden traducir por trozos */
  if(f.fin){lineaInicial=1; try{return limpiarTS(f.js+"\n"+c+"\n"+f.fin)+"\n";}finally{lineaInicial=0;}}
  return codigoPropio8(f,c);
};
const mod=(lab,ruta,nombres,ref)=>({lab,modulo:ruta,nombre:nombres,etiqueta:ruta.split("/").pop(),mod:true,cab:"// "+ruta,cierre:"",js:"",ref});
const expr=(lab,nombre,ref)=>({lab,modulo:"utils/patrones.ts",nombre,etiqueta:nombre,fin:";",cab:"export const "+nombre+" =",cierre:";",js:"const "+nombre+" =",ref});

const REF_REGLAS=`export type Regla<V = string> = (valor: V) => string;
export type Esquema<T> = { [C in keyof T]?: readonly Regla<T[C]>[] };

export const obligatorio =
  (mensaje = "Este dato es obligatorio."): Regla =>
  (valor) =>
    valor.trim() === "" ? mensaje : "";

export const longitudMinima =
  (minimo: number): Regla =>
  (valor) =>
    valor.trim().length < minimo ? \`Escribe al menos \${minimo} caracteres.\` : "";

export const enteroEntre =
  (minimo: number, maximo: number): Regla =>
  (valor) => {
    const numero = Number(valor);

    return Number.isInteger(numero) && numero >= minimo && numero <= maximo
      ? ""
      : \`Escribe un número entero entre \${minimo} y \${maximo}.\`;
  };

export const desdeHoy = (): Regla => (valor) => {
  const hoy = new Date().toLocaleDateString("sv-SE");

  return valor < hoy ? "La fecha no puede ser anterior a hoy." : "";
};

export const primerError = <V>(valor: V, reglas: readonly Regla<V>[]): string => {
  for (const regla of reglas) {
    const error = regla(valor);

    if (error !== "") {
      return error;
    }
  }

  return "";
};`;
const REF_FORMULARIO=`const datos = reactive({ ...iniciales }) as T;
const tocados = ref<string[]>([]);
const delServidor = ref<Record<string, string>>({});
const campos = Object.keys(iniciales) as Campo[];

const errores = computed(() => {
  const encontrados: Textos = {};

  for (const campo of campos) {
    const error = primerError(datos[campo], esquema[campo] ?? []);

    if (error !== "") {
      encontrados[campo] = error;
    }
  }

  return encontrados;
});

const esValido = computed(() => Object.keys(errores.value).length === 0);

function errorDe(campo: Campo): string {
  const propio = tocados.value.includes(campo) ? errores.value[campo] : undefined;

  return propio ?? delServidor.value[campo] ?? "";
}

function tocar(campo: Campo): void {
  if (!tocados.value.includes(campo)) {
    tocados.value.push(campo);
  }
}

function validar(): boolean {
  campos.forEach(tocar);

  return esValido.value;
}

function ponerErrores(recibidos: Record<string, string>): void {
  delServidor.value = { ...recibidos };
}

function reiniciar(): void {
  Object.assign(datos, iniciales);
  tocados.value = [];
  delServidor.value = {};
}

for (const campo of campos) {
  watch(
    () => datos[campo],
    () => {
      delete delServidor.value[campo];
    }
  );
}

return { datos, errores, esValido, errorDe, tocar, validar, ponerErrores, reiniciar };`;
const REF_PATRONES=`export const patron =
  (expresion: RegExp, mensaje: string): Regla =>
  (valor) =>
    valor.trim() === "" || expresion.test(valor.trim()) ? "" : mensaje;

export const limpiarEspacios = (texto: string): string => texto.trim().replace(/\\s+/g, " ");

export const leerPrecio = (texto: string): number => Number(texto.trim().replace(",", "."));

export const ocultarCorreo = (correo: string): string => correo.replace(/^(.)[^@]*(@.+)$/, "$1•••$2");`;
const REF_CONSULTA=`const FILTRO = /\\b(?<clave>en|hasta):(?<valor>"[^"]+"|\\S+)/gi;

export const interpretarBusqueda = (escrito: string): Consulta => {
  const consulta: Consulta = {
    texto: limpiarEspacios(escrito.replace(FILTRO, " ")),
    lugar: "",
    precioMaximo: null,
  };

  for (const { groups } of escrito.matchAll(FILTRO)) {
    const valor = (groups?.valor ?? "").replaceAll('"', "");

    if (groups?.clave?.toLowerCase() === "en") {
      consulta.lugar = valor;
    } else {
      const precio = leerPrecio(valor);
      consulta.precioMaximo = Number.isNaN(precio) ? null : precio;
    }
  }

  return consulta;
};`;
Object.assign(FN,{
 rg:mod("a0901","utils/reglas.ts","obligatorio, longitudMinima, enteroEntre, desdeHoy, primerError",REF_REGLAS),
 uf:{lab:"a0901",modulo:"composables/useFormulario.ts",nombre:"useFormulario",cierre:"}",
  cab:"export function useFormulario<T extends object>(iniciales: T, esquema: Esquema<T>) {",js:"const useFormulario = (iniciales, esquema) => {",ref:REF_FORMULARIO},
 cf:sfc("a0901","components","CampoFormulario"),
 fe:sfc("a0901","components","FormularioEvento","FormularioEvento1"),
 loc:expr("a0902","LOCALIDAD","/^\\p{L}[\\p{L}' -]*(, \\p{L}[\\p{L}' -]*)?$/u"),
 pre:expr("a0902","PRECIO","/^\\d{1,4}([.,]\\d{1,2})?$/"),
 cor:expr("a0902","CORREO","/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/"),
 cod:expr("a0902","CODIGO_RESERVA","/^FW-\\d{4,}$/"),
 pf:mod("a0902","utils/patrones.ts","patron, limpiarEspacios, leerPrecio, ocultarCorreo",REF_PATRONES),
 cq:mod("a0902","utils/consulta.ts","interpretarBusqueda",REF_CONSULTA)
});
const FILTRAR_CONSULTA='const filtrarPorConsulta = (eventos, consulta) => eventos.filter((e) => e.localidad.toLowerCase().includes(consulta.lugar.toLowerCase()) && (consulta.precioMaximo === null || e.precioEntrada <= consulta.precioMaximo));\n';

/* ----- la aplicación de la UP08, ya terminada ----- */
const DE_UP08=["be","pc","up","pp","ru","ca","ti","fa","cs","ap","tk","tr","di"];
const APP8=["EventoView4","AltaView3"].map((f,i)=>componente(["EventoView","AltaView"][i],FUENTES[f+".vue"],false)).join("")+
  ["NoEncontradaView","EstadoCarga"].map(n=>componente(n,FUENTES[n+".vue"],false)).join("")+DE_UP08.map(id=>codigoPropio(FN[id],FN[id].ref)).join("");
const COMPS8=["EventoView","AltaView","NoEncontradaView","EstadoCarga"].concat(DE_UP08.filter(id=>FN[id].sfc).map(id=>FN[id].nombre));
const ARRANQUE9=ROUTER+'const pinia = createPinia();\n{ const hoja = document.createElement("style"); hoja.textContent = estilos; document.body.append(hoja); }\n';
const CSS9='.ayuda-campo{margin:.25rem 0 0;font-size:.85rem;color:#6b5a4c}[aria-invalid="true"]{border:2px solid #a52a2a}.campo{margin-bottom:.8rem}';
/* m: {fijos:{Nombre:archivo}, codigo: texto que se añade} */
const base9=m=>CTE+(m.codigo||"")+APP8+fijas(m.fijos||{});
const comps9=m=>COMPS8.concat(Object.keys(m.fijos||{}),todasLasFunciones().filter(id=>FN[id].sfc).map(id=>FN[id].nombre));
const montar9=m=>(o,sobre)=>base9(m)+libreria(o||O_VACIO,sobre)+ARRANQUE9+montarApp("App",comps9(m),["pinia","router"]);
const montarPrueba9=m=>(o,sobre,app)=>base9(m)+libreria(o||O_VACIO,sobre)+componente("AppPrueba",app,false)+montarApp("AppPrueba",comps9(m).concat("AppPrueba"),["createPinia()"]);

const paginaUP08=paginaFestWeb;
paginaFestWeb=()=>paginaUP08().replace(/src="(vue|vue-router|pinia)\.js"/g,'src="../up08/$1.js"').replace("</style>",CSS9+"</style>")+(LAB.conPruebas?'<script src="pruebas.js"></'+'script>':"");

/* ----- imports: nombres que se usan sin haberlos importado ----- */
const PROCEDENCIA={};
[["vue","ref computed watch reactive nextTick useId useTemplateRef onMounted"],["vitest","describe it test expect vi beforeEach afterEach"],["@vue/test-utils","mount flushPromises"],["pinia","createPinia setActivePinia defineStore storeToRefs"],
 ["utils/reglas","obligatorio longitudMinima enteroEntre desdeHoy primerError"],["utils/patrones","LOCALIDAD PRECIO CORREO CODIGO_RESERVA patron limpiarEspacios leerPrecio ocultarCorreo"],["utils/consulta","interpretarBusqueda"],
 ["composables/useFormulario","useFormulario"],["stores/favoritos","useFavoritosStore"],["services/catalogo","crearEvento"],["services/peticiones","ErrorApi"],["utils/errores","mensajeDeError"],["components/CampoFormulario.vue","CampoFormulario"],["components/FormularioEvento.vue","FormularioEvento"]
].forEach(([m,l])=>l.split(" ").forEach(n=>{PROCEDENCIA[n]=m;}));
/* código sin comentarios ni textos, para buscar nombres */
const soloCodigo=s=>sinComentarios(s).replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g,'""');
function faltanImports(texto,antes,propios){
  const s=/<script/.test(texto)?partesVue(texto).script:texto, im=importados((antes||[]).join("\n")+"\n"+s).concat(propios||[]), cod=soloCodigo(s.replace(/^\s*import\s+[\s\S]*?\s+from\s*["'][^"']+["'];?/gm,""));
  return Object.keys(PROCEDENCIA).filter(n=>!im.includes(n)&&new RegExp("(^|[^\\w$.])"+n+"\\b(?!\\s*:)").test(cod)&&!new RegExp("(?:const|let|function)\\s+"+n+"\\b").test(cod));
}
const avisoImports=f=>"Falta importar "+f.map(n=>"<code>"+n+"</code> (de "+esc(PROCEDENCIA[n])+")").join(", ")+".";
const conImports=chk=>async v=>{const f=faltanImports(v), r=await chk(v); return f.length?{ok:false,html:"<p>"+avisoImports(f)+"</p>"+(r.ok?"":r.html)}:r;};

/* ----- ayudas para probar formularios ----- */
const etiquetaDe=t=>[...doc().querySelectorAll("label")].find(l=>nb(l.textContent).trim()===t);
const campoDe=t=>{const l=etiquetaDe(t); return l&&(l.control||doc().getElementById(l.htmlFor));};
const SIN_CAMPO=t=>({ok:false,obt:etiquetaDe(t)?"la etiqueta «"+t+"» no está unida a ningún campo (atributos for e id)":"no aparece la etiqueta «"+t+"»"});
const teclear=(t,v)=>()=>{const c=campoDe(t); if(!c)return SIN_CAMPO(t); c.value=v; c.dispatchEvent(new (win().Event)("input",{bubbles:true})); c.dispatchEvent(new (win().Event)("change",{bubbles:true}));};
const salirDe=t=>()=>{const c=campoDe(t); if(!c)return SIN_CAMPO(t); c.dispatchEvent(new (win().FocusEvent)("blur"));};
const notaDe=t=>{const c=campoDe(t), d=c&&c.getAttribute("aria-describedby"), n=d&&doc().getElementById(d); return n?nb(n.textContent).trim():"";};
const conNota=(t,m)=>()=>{const c=campoDe(t); if(!c)return SIN_CAMPO(t); const n=notaDe(t); return {ok:m===""?n==="":n.includes(m),obt:n?"junto al campo se lee «"+n+"»":"junto al campo no se lee nada"};};
const marcado=(t,si)=>()=>{const c=campoDe(t); if(!c)return SIN_CAMPO(t); const v=c.getAttribute("aria-invalid"); return {ok:(v==="true")===si,obt:"aria-invalid vale "+(v===null?"(sin atributo)":v)};};
const numErrores=n=>()=>{const k=doc().querySelectorAll(".error-campo").length; return {ok:k===n,obt:"se ven "+k+" errores"};};
const rellenarAlta=d=>()=>{for(const [k,v] of Object.entries(Object.assign({Nombre:"Fira del Llibre",Categoría:"Teatro",Localidad:"Xest, Valencia",Fecha:"2099-05-01",Precio:"12",Aforo:"200"},d))){const r=teclear(k,v)(); if(r)return r;}};
const enviarAlta=()=>{const f=qs("form"); if(!f)return {ok:false,obt:"no aparece el formulario"}; f.dispatchEvent(new (win().Event)("submit",{bubbles:true,cancelable:true}));};
const ultimoAlta=(c,env)=>{const p=env.peticiones.filter(x=>x.metodo==="POST").pop(); return p?JSON.parse(p.cuerpo):null;};
const seEnvia=esp=>(c,env)=>{const d=ultimoAlta(c,env); if(!d)return {ok:false,obt:"no se ha enviado nada"}; const m=Object.entries(esp).find(([k,v])=>d[k]!==v); return {ok:!m,obt:m?m[0]+" se envía como "+JSON.stringify(d[m[0]]):""};};

/* ----- valores que devuelve una función, sin promesas ----- */
const dev=(desc,llamar,esp)=>({desc:desc+(esp===undefined?"":" → "+describir(esp)),llamar,ver:r=>r.estado==="lanza"?{ok:false,obt:r.error.name+": "+r.error.message}:{ok:(r.estado==="valor"||r.estado==="cumplida")&&iguales(r.valor,esp),obt:r.estado==="rechazada"?r.error.name+": "+r.error.message:describir(r.valor)}});
const conError=(desc,llamar,debe)=>({desc:desc+(debe?" → un mensaje de error":" → sin error"),llamar,ver:r=>r.estado!=="valor"?{ok:false,obt:r.error?r.error.name+": "+r.error.message:r.estado}:{ok:typeof r.valor==="string"&&(r.valor!=="")===debe,obt:typeof r.valor==="function"?"devuelve otra función: ¿falta una llamada?":describir(r.valor)}});
/* durante las pruebas, focus() no mueve el foco de verdad (quien escribe lo perdería): se apunta quién lo pide */
const reiniciar8=reiniciar;
reiniciar=function(){
  reiniciar8(); const W=win(), P=W.HTMLElement.prototype; W.__foco=null;
  if(!W.__focoPreparado){W.__focoPreparado=true; const f=P.focus; P.focus=function(...a){W.__foco=this; return f.apply(this,a);};}
};
const focoEn=t=>()=>{const a=win().__foco, c=campoDe(t); return {ok:!!c&&a===c,obt:a?"el foco está en "+etiqueta(a):"el foco no se ha movido"};};
