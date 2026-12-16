/* Variantes de la UP09: [reto, debe superar el reto, código o función que transforma la referencia, texto que debe contener la respuesta] */
(async function(){
const en=(...c)=>ref=>c.reduce((t,[a,b])=>{const r=t.replace(a,()=>b); if(r===t)throw new Error("la variante no cambia nada: "+a); return r;},ref);
const V={
"A09.01":[
 ["rg",false,en(["valor.trim().length < minimo","valor.length < minimo"]),"trim()"],
 ["rg",false,en(["Number.isInteger(numero) && ",""]),"isInteger"],
 ["rg",false,en(["valor < hoy","valor <= hoy"]),"Hoy es válido"],
 ["rg",false,en([/for \(const regla of reglas\) \{[\s\S]*?return "";\n\};/,'return reglas.map((regla) => regla(valor)).find((error) => error !== "") ?? "";\n};']),"return"],
 ["rg",false,en(["export const desdeHoy","export const hoy"]),"desdeHoy is not defined"],
 ["rg",true,en([/export const longitudMinima =[\s\S]*?: "";/,'export function longitudMinima(minimo: number): Regla {\n  return function (valor: string): string {\n    if (valor.trim().length < minimo) { return "Escribe al menos " + minimo + " caracteres."; }\n    return "";\n  };\n}']),""],
 ["rg",true,en([/const hoy = new Date[^\n]*/,'const d = new Date();\n  const hoy = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;']),""],
 ["uf",false,en(["tocados.value.includes(campo) ? errores.value[campo] : undefined","errores.value[campo]"]),"todavía no se enseña"],
 ["uf",false,en(["  campos.forEach(tocar);\n",""]),"campos.forEach(tocar)"],
 ["uf",false,en([" ?? delServidor.value[campo]",""]),"del servidor"],
 ["uf",false,en([/for \(const campo of campos\) \{\n  watch[\s\S]*?\n\}\n/,""]),"watch"],
 ["uf",true,en(["const tocados = ref<string[]>([]);","const tocados = ref<string[]>([]);\nconst marcar = (campo: Campo): void => { if (!tocados.value.includes(campo)) tocados.value = [...tocados.value, campo]; };"],["campos.forEach(tocar)","campos.forEach(marcar)"]),""],
 ["cf",false,en([' :for="id"',""]),":for"],
 ["cf",false,en([' :atributos="atributos"',""]),"enviar los atributos"],
 ["cf",false,en(['import { computed, useId } from "vue";','import { computed } from "vue";']),"Falta importar useId"],
 ["cf",true,en([/    <p :id[\s\S]*?<\/p>/,'    <p v-if="props.error" :id="`${id}-nota`" class="error-campo">{{ props.error }}</p>\n    <p v-else :id="`${id}-nota`" class="ayuda-campo">{{ props.ayuda }}</p>']),""],
 ["cf",true,en(["const props = defineProps","const { etiqueta, error, ayuda } = defineProps"],[/props\.error/g,"error"],[/props\.etiqueta/g,"etiqueta"],[/props\.ayuda/g,"ayuda"]),""],
 ["fe",false,en([` @blur="tocar('nombre')"`,""]),"@blur"],
 ["fe",false,en(["    await nextTick();\n",""],["import { nextTick, ref,","import { ref,"]),"nextTick"],
 ["fe",false,en([/    ponerErrores\([^\n]*\n/,""]),"ponerErrores()"],
 ["fe",false,en(["Number(datos.aforoTotal)","datos.aforoTotal"]),"aforoTotal se envía como"],
 ["fe",false,en([/type="text" inputmode="numeric"/g,'type="number"']),"type=\"text\""],
 ["fe",false,en(["desdeHoy, enteroEntre","enteroEntre"]),"Falta importar desdeHoy"]],
"A09.02":[
 ["pre",false,"/\\d{1,4}([.,]\\d{1,2})?/","Sin ^"],
 ["pre",false,"/^\\d{1,4}(.\\d{1,2})?$/","Rechaza"],
 ["pre",false,"/^\\d{1,4}[.,]\\d{1,2}$/","opcional"],
 ["pre",false,"/^\\d{1,4}([.,]\\d{1,2})?$/g","opción g"],
 ["pre",false,"\"^\\\\d{1,4}$\"","entre barras"],
 ["pre",true,"/^[0-9]{1,4}(?:[,.][0-9][0-9]?)?$/",""],
 ["pre",true,"/^\\d{1,4}([.,]\\d{1,2})?$/;",""],
 ["cod",false,"/^FW-\\d{4,}$/i","mayúsculas"],
 ["cod",true,"/^FW-\\d\\d\\d\\d+$/",""],
 ["cor",false,"/^.+@.+\\..{2,}$/","[^\\s@]+"],
 ["cor",false,"/^[^\\s@]+@[^\\s@]+.[^\\s@]{2,}$/","Sin ella"],
 ["cor",true,"/^[\\w.+-]+@[\\w-]+(\\.[\\w-]+)*\\.\\w{2,}$/",""],
 ["loc",false,"/^[A-Za-z][A-Za-z' -]*(, [A-Za-z][A-Za-z' -]*)?$/","\\p{L}"],
 ["loc",false,"/^\\p{L}[\\p{L}' -]*, \\p{L}[\\p{L}' -]*$/u","opcional"],
 ["loc",true,"/^[a-zà-ÿ][a-zà-ÿ' -]*(?:, [a-zà-ÿ][a-zà-ÿ' -]*)?$/iu",""],
 ["pf",false,en(['valor.trim() === "" || ',""]),"obligatorio()"],
 ["pf",false,en(["replace(/\\s+/g",'replace("  "']),"trim()"],
 ["pf",false,en(["/^(.)[^@]*(@.+)$/","/^(.).*$/"]),""],
 ["pf",true,en(["texto.trim().replace(/\\s+/g, \" \")","texto.split(/\\s+/).filter(Boolean).join(\" \")"]),""],
 ["pf",true,en([/correo\.replace\(\/[^\n]*/,"correo.replace(/(?<=^.)[^@]*(?=@)/, \"•••\");"]),""],
 ["cq",false,en(["/gi;","/i;"]),"opción g"],
 ["cq",false,en(["/gi;","/g;"]),"opción i"],
 ["cq",false,en(["/\\b(?<clave>","/(?<clave>"]),"\\b"],
 ["cq",false,en(["\"[^\"]+\"|",""]),"comillas"],
 ["cq",false,en(["Number.isNaN(precio) ? null : precio","precio"]),"NaN"],
 ["cq",true,en([/for \(const \{ groups \}[\s\S]*\n  \}\n\n  return consulta;/,'let m: RegExpExecArray | null;\n  while ((m = FILTRO.exec(escrito)) !== null) {\n    const clave = m[1]!.toLowerCase();\n    const valor = m[2]!.replace(/"/g, "");\n    if (clave === "en") consulta.lugar = valor;\n    else { const n = leerPrecio(valor); consulta.precioMaximo = isNaN(n) ? null : n; }\n  }\n  return consulta;']),""]],
"A09.03":[
 ["t1",false,en(['    ["1", true],\n',""]),"rechaza el 1"],
 ["t1",false,en(["vi.setSystemTime(new Date(2027, 5, 15, 10, 0));",""]),"setSystemTime"],
 ["t1",false,en([", vi }"," }"]),"Falta importar vi"],
 ["t1",false,en(["expect(segunda).not.toHaveBeenCalled();",""]),"ejecuta todas las reglas"],
 ["t1",false,en([/describe\("enteroEntre"[\s\S]*?\n\}\);\n/,'describe("enteroEntre", () => {\n  it("acepta 50", () => {\n    enteroEntre(1, 100)("50");\n  });\n});\n']),"falta expect()"],
 ["t1",false,en(["toBe(valido);\n  });\n});\n\ndescribe(\"desdeHoy","toBe(!valido);\n  });\n});\n\ndescribe(\"desdeHoy"]),"fallan"],
 ["t1",true,en([/\bit\(/g,"test("],["expect, it, vi","expect, it, test, vi"]),""],
 ["t1",true,en(["new Date(2027, 5, 15, 10, 0)",'"2027-06-15T10:00:00"']),""],
 ["t2",false,en([', "35 €"',""],['"35,505", ',""],[', "12345"',""],['"35,", ',""]),"le falta el $"],
 ["t2",false,en(['"L\'Alcúdia", ',""],[', "Xàtiva, València"',""]),"sin tilde"],
 ["t2",false,en(["Nits   al  Castell","Nits   al Castell".replace("   "," ")]),"primer hueco"],
 ["t3",false,en([/await nextTick\(\);\n    expect/,"expect"]),"fallan"],
 ["t3",false,en([/  it\("reiniciar[\s\S]*?\n  \}\);\n/,""]),"reiniciar()"],
 ["t4",false,en([/  it\("recupera[\s\S]*?\n  \}\);\n/,""]),"no se guardan"],
 ["t4",false,en(["setActivePinia(createPinia());\n  });\n\n  it(\"alternar","});\n\n  it(\"alternar"]),"fallan"]],
"A09.04":[
 ["t5",false,en([/    expect\(campo\.get\("input"\)\.attributes\("aria-describedby"\)[^\n]*\n/,""]),"aria-describedby"],
 ["t5",false,en(["await campo.setProps","campo.setProps"]),"fallan"],
 ["t6",false,en(['vi.mock("../../services/catalogo");\n',""]),"fallan"],
 ["t6",false,en(['vi.mock("../../services/catalogo")','vi.mock("../services/catalog")']),"no existe ese módulo"],
 ["t6",false,en(['    expect(formulario.get("button").attributes("disabled")).toBeUndefined();\n',""]),"desactivado"],
 ["t6",false,en(["precioEntrada: 12.5, ",""]),"como texto"],
 ["t6",true,en(['vi.mock("../../services/catalogo");','vi.mock("../../services/catalogo", () => ({ crearEvento: vi.fn() }));']),""],
 ["t6",false,en(["import { flushPromises, mount }","import { mount }"]),"Falta importar flushPromises"]]
};
const out=[], S=ms=>new Promise(r=>setTimeout(r,ms));
try{
  await S(900);
  const L=window.__lab, q=s=>document.querySelector(s), clic=e=>e.dispatchEvent(new MouseEvent("click",{bubbles:true}));
  const a=q('[data-act="p-defecto"]'); if(a){clic(a); await S(200);}
  const lab=document.title.match(/A\d\d\.\d\d/)[0]; let bien=0;
  for(const [id,debe,v,txt] of V[lab]){
    const r=L.porId[id]; let cod;
    try{cod=typeof v==="function"?v(L.FN[id].ref):v;}catch(e){out.push("✖ "+id+" "+e.message); continue;}
    L.upd(o=>{delete o.retos[id];}); clic(q('[data-tab="'+r.b+'"]')); await S(60);
    q('textarea[data-reto="'+id+'"]').value=cod; clic(q('[data-probar="'+id+'"]')); await S(60);
    for(let k=0;k<200&&/Ejecutando las pruebas/.test((q("#fb-"+id)||{}).textContent||"");k++)await S(50);
    const ok=L.estado(L.cargar(),id).ok, t=(q("#fb-"+id)||{}).innerText||"";
    if(ok===debe&&t.toLowerCase().includes(txt.toLowerCase()))bien++;
    else out.push("✖ "+id+" ("+(debe?"debía pasar":"debía fallar con «"+txt+"»")+") ok="+ok+"\n   "+cod.slice(0,0)+t.slice(0,900).replace(/\n+/g," / "));
  }
  out.push(lab+": "+bien+" de "+V[lab].length+" variantes");
}catch(e){out.push("EXCEPCIÓN "+e.stack);}
const p=document.createElement("pre"); p.id="RESULT"; p.textContent=out.join("\n"); document.body.appendChild(p);
})();
