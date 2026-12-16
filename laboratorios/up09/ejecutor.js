/* ================= Ejecutor de archivos .test.ts (A09.03 y A09.04) =================
   Cada archivo de pruebas se ejecuta contra el código de referencia (debe pasar) y contra copias con un
   defecto (al menos una prueba debe fallar). expect(), vi.fn() y mount() son los de Vitest y Vue Test Utils. */
const DE_PRUEBA=["rg","uf","cf","fe2","loc","pre","cor","cod","pf"];
FN.fe2=sfc("a0902","components","FormularioEvento","FormularioEvento2");
const SERVICIOS=["cargarEventos","cargarEvento","cargarResenas","cargarCatalogo","cargarPrograma","crearEvento","eliminarResena"];
const CTE_PRUEBAS=CTE.replace(new RegExp("^const ("+SERVICIOS.join("|")+") =","gm"),"let $1 =");
const MODULOS='const __modulos = { "services/catalogo": { '+SERVICIOS.map(n=>n+": (f) => { "+n+" = f; }").join(", ")+" } };\n";
const API_PRUEBAS="describe, it, test, expect, vi, beforeEach, afterEach, beforeAll, afterAll, mount, shallowMount, flushPromises, enableAutoUnmount, Date";
/* defecto: {en: pieza, de: texto original, a: texto con el defecto} */
function conDefecto(d){
  if(!d)return {};
  const ref=FN[d.en].ref; if(!ref.includes(d.de))throw new Error("el defecto no se puede aplicar: "+d.de);
  return {[d.en]:ref.replace(d.de,()=>d.a)};
}
function programaPruebas(texto,sobre){
  return "const { "+API_PRUEBAS+" } = __vitest.api;\n"+CTE_PRUEBAS+MODULOS+codigoPropio(FN.fa,(sobre&&sobre.fa)||FN.fa.ref)+
    DE_PRUEBA.map(id=>codigoPropio(FN[id],(sobre&&sobre[id])||FN[id].ref)).join("")+"Object.assign(__poner, __modulos);\nFormularioEvento.components = { CampoFormulario };\nconst { setActivePinia } = Pinia;\n{\n"+limpiarTS(texto)+"\n}\n";
}
async function correrTests(texto,defecto){
  const W=win(), alm=nuevoAlm(), env=crearEntorno({red:api()});
  const avanzarYa=ms=>{const fin=env.reloj.t+ms; let s; while((s=env.reloj.sacar(fin)))lanzar(env,s.f,s.args); env.reloj.t=Math.max(env.reloj.t,fin);};
  const poner={}, modulos=new Proxy({"services/catalogo":null},{get:(t,k)=>poner[k]});
  const vitest=W.Pruebas.nuevo({avanzar:ms=>avanzar(env,env.reloj.t+ms),avanzarYa},modulos);
  const esperar=async (p,estado)=>{
    let hecho=false, err=null, mal=false; p.then(()=>{hecho=true;},e=>{hecho=true; mal=true; err=e;});
    for(let n=0;!hecho;n++){
      await hueco(); await hueco(); if(hecho)break;
      const s=estado.falsos?null:env.reloj.sacar(env.reloj.t+5000);
      if(s)lanzar(env,s.f,s.args); else if(n>20)throw new Error("La prueba no termina: espera una promesa que no se resuelve nunca.");
      if(n>500)throw new Error("Test timed out in 5000ms.");
    }
    if(mal)throw err;
  };
  let r=[], fallo=null;
  try{
    const g=Object.assign({localStorage:alm.local,sessionStorage:alm.sesion,__vitest:vitest,__poner:poner},env.globales);
    new W.Function(...Object.keys(g),'"use strict";\n'+programaPruebas(texto,conDefecto(defecto)))(...Object.values(g));
    r=await vitest.ejecutar(esperar);
  }catch(e){fallo=e;}
  cerrarEntorno(env);
  return {r,fallo,avisos:vitest.estado.avisos};
}
const mensajeTest=e=>recorta(String(e&&e.message||e).replace(/\u001b\[[0-9;]*m/g,"").split("\n")[0]);
const salidaTests=r=>'<div class="codigo tiempo" style="margin-top:8px">'+r.map(x=>'<span class="l'+(x.ok?"":" err")+'">'+(x.omitida?"↓ ":x.ok?"✓ ":"✗ ")+esc(x.nombre)+(x.ok?"":"<br>&nbsp;&nbsp;&nbsp;"+esc(mensajeTest(x.error)))+'</span>').join("")+'</div>';
/* DEFECTOS[id]: [{desc, en, de, a}] · o: {minimo, antes: líneas de import que ya están escritas, reglas:[{desc,test,ayuda}]} */
const DEFECTOS={};
const filasDe=id=>()=>[{desc:"Todas las pruebas pasan con el código correcto"}].concat(DEFECTOS[id].map(d=>({desc:"Alguna prueba falla si "+d.desc})));
async function revisarTests(id,v,o){
  o=o||{};
  const bien=await correrTests(v);
  if(bien.fallo)return {filas:[{desc:"El archivo de pruebas se puede ejecutar",ok:false,obt:(bien.fallo.name||"Error")+": "+(bien.fallo.message||bien.fallo)}],r:[],ayuda:mensajeError(bien.fallo)};
  const r=bien.r, mal=r.filter(x=>!x.ok), hechas=r.filter(x=>!x.omitida), vacias=hechas.filter(x=>x.ok&&!x.comprobaciones);
  const filas=[{desc:"Todas las pruebas pasan con el código correcto",ok:!mal.length&&hechas.length>0&&!bien.avisos.length,obt:bien.avisos[0]||(hechas.length?mal.length+" de "+hechas.length+" fallan. La primera: «"+(mal[0]||{}).nombre+"»":"no hay ninguna prueba")}];
  let ayuda="";
  if(vacias.length){filas[0].ok=false; filas[0].obt="«"+vacias[0].nombre+"» no comprueba nada: le falta expect()";}
  (o.reglas||[]).forEach(g=>{if(!g.test(sinComentarios(v))){filas.push({desc:g.desc,ok:false,obt:"no aparece"}); ayuda=ayuda||g.ayuda||"";}});
  if(filas[0].ok)for(const d of DEFECTOS[id]){
    const x=await correrTests(v,d), detecta=!!x.fallo||x.r.some(y=>!y.ok);
    filas.push({desc:"Alguna prueba falla si "+d.desc,ok:detecta,obt:"todas tus pruebas siguen pasando: no encuentran este defecto"});
  }else ayuda=ayuda||"Antes de buscar defectos, todas las pruebas deben pasar con el código correcto.";
  return {filas,r,ayuda};
}
const chkTests=(id,o)=>async v=>{
  const f=faltanImports(v,[],(o&&o.importados)||[]);
  if(f.length)return {ok:false,html:"<p>"+avisoImports(f)+" En Vitest no son variables globales.</p>"};
  const {filas,r,ayuda}=await revisarTests(id,v,o), ok=filas.every(x=>x.ok), n=filas.filter(x=>x.ok).length;
  return {ok,html:(ok?"Correcto: tus pruebas pasan y encuentran todos los defectos.":n+" de "+filas.length+" comprobaciones correctas.")+(ayuda&&!ok?"<p>"+ayuda+"</p>":"")+tablaCasos(filas)+(r.length?'<p style="margin-top:8px"><b>Tus pruebas con el código correcto:</b></p>'+salidaTests(r):""),resumen:n+" de "+filas.length+" comprobaciones superadas"};
};
const test9=(lab,ruta,ref)=>({lab,modulo:ruta,nombre:"",etiqueta:ruta.split("/").pop(),prueba:true,cab:"// "+ruta,cierre:"",js:"",ref});

DEFECTOS.t1=[
 {desc:"enteroEntre(1, 100) rechaza el 1",en:"rg",de:"numero >= minimo",a:"numero > minimo"},
 {desc:"enteroEntre(1, 100) rechaza el 100",en:"rg",de:"numero <= maximo",a:"numero < maximo"},
 {desc:"enteroEntre(1, 100) acepta el 2.5",en:"rg",de:"Number.isInteger(numero)",a:"!Number.isNaN(numero)"},
 {desc:"enteroEntre(1, 100) acepta el 101",en:"rg",de:" && numero <= maximo",a:""},
 {desc:"desdeHoy() rechaza la fecha de hoy",en:"rg",de:"valor < hoy",a:"valor <= hoy"},
 {desc:"desdeHoy() acepta la fecha de ayer",en:"rg",de:"valor < hoy",a:'valor < "2000-01-01"'},
 {desc:"primerError() devuelve el último error",en:"rg",de:'for (const regla of reglas) {\n    const error = regla(valor);\n\n    if (error !== "") {\n      return error;\n    }\n  }\n\n  return "";',a:'let ultimo = "";\n\n  for (const regla of reglas) {\n    ultimo = regla(valor) || ultimo;\n  }\n\n  return ultimo;'},
 {desc:"primerError() ejecuta todas las reglas",en:"rg",de:"  for (const regla of reglas) {\n    const error",a:"  reglas.forEach((r) => r(valor));\n\n  for (const regla of reglas) {\n    const error"}
];
DEFECTOS.t2=[
 {desc:"a PRECIO le falta el ^ del principio",en:"pre",de:"/^",a:"/"},
 {desc:"a PRECIO le falta el $ del final",en:"pre",de:"$/",a:"/"},
 {desc:"PRECIO no admite la coma decimal",en:"pre",de:"[.,]",a:"[.]"},
 {desc:"PRECIO exige dos decimales",en:"pre",de:"{1,2}",a:"{2}"},
 {desc:"LOCALIDAD solo admite letras sin tilde",en:"loc",de:FN.loc.ref,a:"/^[a-z][a-z' -]*(, [a-z][a-z' -]*)?$/i"},
 {desc:"LOCALIDAD no admite la provincia",en:"loc",de:"(, \\p{L}[\\p{L}' -]*)?",a:""},
 {desc:"ocultarCorreo() deja ver el correo entero",en:"pf",de:'"$1•••$2"',a:'"$&"'},
 {desc:"limpiarEspacios() solo corrige el primer hueco",en:"pf",de:"/\\s+/g",a:"/\\s+/"}
];
DEFECTOS.t3=[
 {desc:"se muestran los errores antes de tocar el campo",en:"uf",de:"tocados.value.includes(campo) ? errores.value[campo] : undefined",a:"errores.value[campo]"},
 {desc:"validar() no muestra los errores pendientes",en:"uf",de:"  campos.forEach(tocar);\n",a:""},
 {desc:"validar() siempre da el formulario por bueno",en:"uf",de:"return esValido.value;",a:"return true;"},
 {desc:"el error del servidor se queda después de corregir el campo",en:"uf",de:"delete delServidor.value[campo];",a:""},
 {desc:"reiniciar() no recupera los valores iniciales",en:"uf",de:"  Object.assign(datos, iniciales);\n",a:""}
];
DEFECTOS.t4=[
 {desc:"alternar() marca, pero no desmarca",en:"fa",de:"alternarFavorito(ids.value, id)",a:"[...new Set([...ids.value, id])]"},
 {desc:"total no cambia al marcar un favorito",en:"fa",de:"computed(() => ids.value.length)",a:"ref(ids.value.length)"},
 {desc:"los favoritos no se guardan",en:"fa",de:"watch(ids, guardarFavoritos);",a:""},
 {desc:"no se recuperan los favoritos guardados",en:"fa",de:"recuperarFavoritos()",a:"[]"}
];
DEFECTOS.t5=[
 {desc:"la etiqueta no está unida al campo",en:"cf",de:' :for="id"',a:""},
 {desc:"no se muestra el error",en:"cf",de:"{{ props.error || props.ayuda }}",a:"{{ props.ayuda }}"},
 {desc:"no se muestra la ayuda",en:"cf",de:"{{ props.error || props.ayuda }}",a:"{{ props.error }}"},
 {desc:"aria-invalid no cambia",en:"cf",de:'props.error !== "",',a:"false,"},
 {desc:"aria-describedby apunta a otro elemento",en:"cf",de:'"aria-describedby": `${id}-nota`',a:'"aria-describedby": `${id}-error`'}
];
DEFECTOS.t6=[
 {desc:"el formulario se envía aunque tenga errores",en:"fe2",de:"if (!validar()) {",a:"if (validar() && false) {"},
 {desc:"el precio se envía como texto",en:"fe2",de:"leerPrecio(datos.precioEntrada)",a:"datos.precioEntrada as unknown as number"},
 {desc:"no se avisa de que el evento se ha creado",en:"fe2",de:'    emit("creado", evento);\n',a:""},
 {desc:"se pierden los errores de cada campo que envía el servidor",en:"fe2",de:"ponerErrores(error instanceof ErrorApi ? error.campos : {});",a:""},
 {desc:"el botón se queda desactivado después de un error",en:"fe2",de:"    enviando.value = false;\n",a:""}
];
Object.assign(FN,{
 t1:test9("a0903","utils/__tests__/reglas.test.ts",TESTS.reglas),t2:test9("a0903","utils/__tests__/patrones.test.ts",TESTS.patrones),
 t3:test9("a0903","composables/__tests__/useFormulario.test.ts",TESTS.useFormulario),t4:test9("a0903","stores/__tests__/favoritos.test.ts",TESTS.favoritos),
 t5:test9("a0904","components/__tests__/CampoFormulario.test.ts",TESTS.CampoFormulario),t6:test9("a0904","components/__tests__/FormularioEvento.test.ts",TESTS.FormularioEvento)
});
/* prueba final: todos los archivos que ha escrito el alumnado, seguidos */
async function ejecutarTodo(ids){
  const o=cargar(), filas=[]; let total=0, def=0, hall=0, t="";
  for(const id of ids){
    const x=await revisarTests(id,cuerpo(o,id)), n=x.r.length, d=x.filas.slice(1);
    total+=n; def+=DEFECTOS[id].length; hall+=d.filter(y=>y.ok).length;
    filas.push({desc:FN[id].modulo.split("/").pop()+" · "+n+" pruebas · "+d.filter(y=>y.ok).length+" de "+DEFECTOS[id].length+" defectos encontrados",ok:x.filas.every(y=>y.ok),obt:(x.filas.find(y=>!y.ok)||{}).desc});
    t+='<p style="margin-top:8px"><b>'+esc(FN[id].modulo)+'</b></p>'+salidaTests(x.r);
  }
  const ok=filas.every(x=>x.ok);
  return {ok,html:"<p><b>"+total+" pruebas</b> en "+ids.length+" archivos. Defectos encontrados: <b>"+hall+" de "+def+"</b>.</p>"+tablaCasos(filas)+t,resumen:total+" pruebas; "+hall+" de "+def+" defectos encontrados"};
}
document.head.append(Object.assign(document.createElement("style"),{textContent:".codigo.tiempo .l{white-space:pre-wrap;overflow-wrap:anywhere}"}));
