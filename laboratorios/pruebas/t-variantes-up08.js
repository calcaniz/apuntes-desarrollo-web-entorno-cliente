/* Variantes de la UP08: [reto, debe superar el reto, código o función que transforma la referencia, texto que debe contener la respuesta] */
(async function(){
const en=(...c)=>ref=>c.reduce((t,[a,b])=>{const r=t.replace(a,()=>b); if(r===t)throw new Error("la variante no cambia nada: "+a); return r;},ref);
const V={
"A08.01":[
 ["be",false,en(['defineModel<string>("texto", { required: true })','defineModel<string>({ required: true })']),"nombre"],
 ["be",false,en([' v-model="orden"','']),"v-model"],
 ["be",false,en(['const categoria = defineModel<string>("categoria", { required: true });\n','']),"categoria"],
 ["be",true,en([/, \{ required: true \}/g,'']),""],
 ["be",true,en(['const texto = defineModel<string>("texto", { required: true });','const emit = defineEmits<{ "update:texto": [valor: string] }>();'],['categorias: readonly string[]','categorias: readonly string[]; texto: string'],['v-model="texto"',':value="props.texto" @input="emit(\'update:texto\', ($event.target as HTMLInputElement).value)"']),""],
 ["pc",false,en([' v-if="$slots.acciones"','']),"$slots"],
 ["pc",false,en(['const emit = defineEmits<{ cerrar: [] }>();',''],['emit(\'cerrar\')','props.titulo = \'\'']),""],
 ["pc",false,en(['import { useId } from "vue";','']),"sin importarla"],
 ["pc",true,en(['const props = defineProps<{ titulo: string }>();','const { titulo } = defineProps<{ titulo: string }>();'],['props.titulo','titulo']),""],
 ["pc",true,en(['const props = defineProps<{ titulo: string }>();','const props = defineProps({ titulo: String });'],['defineEmits<{ cerrar: [] }>()','defineEmits(["cerrar"])'],["emit('cerrar')","$emit('cerrar')"]),""],
 ["pc",true,en(['defineEmits<{ cerrar: [] }>()','defineEmits<{ (e: "cerrar"): void }>()']),""],
 ["up",false,en([/if \(actual === control\) \{\n      datos/,'{\n      datos']),"actual === control"],
 ["up",false,en(['onScopeDispose(cancelar);','']),"onScopeDispose"],
 ["up",false,en([/const temporizador[\s\S]*?limite\);\n/,''],['clearTimeout(temporizador);','']),"limite"],
 ["up",true,en(['onScopeDispose(cancelar);','onScopeDispose(() => control?.abort());'],['shallowRef<T | null>(null)','ref<T | null>(null)']),""],
 ["pp",false,en([/watch\(\(\) => props\.evento\.id, cargar, \{ immediate: true \}\);/,'onMounted(cargar);'],['import { watch }','import { onMounted }']),"immediate"],
 ["pp",false,en(['import PanelContenido from "./PanelContenido.vue";','']),"sin importarlo"],
 ["pp",true,en(['const props = defineProps<{ evento: IEvento }>();','const { evento } = defineProps<{ evento: IEvento }>();'],[/props\.evento/g,'evento']),""],
 ["pp",true,en(['import { watch }','import { watchEffect }'],['watch(() => props.evento.id, cargar, { immediate: true });','watchEffect(() => { cargar(); });']),""]],
"A08.02":[
 ["ru",false,en([/props: \(ruta\)[^\n]*/,'props: true,']),"Number()"],
 ["ru",false,en(['(\\\\d+)','']),"\\\\d+"],
 ["ru",false,en([/  \{ path: "\/:ruta[^\n]*/,'']),"(.*)*"],
 ["ru",true,en(['"/:ruta(.*)*"','"/:pathMatch(.*)*"'],['props: (ruta) =>','props: (destino: RouteLocationNormalized) =>'],['ruta.params.id','destino.params.id']),""],
 ["ca",false,en([/<RouterLink[^>]*>/,'<a :href="`/eventos/${props.evento.id}`">'],['</RouterLink>','</a>']),"RouterLink"],
 ["ca",false,en([':to="{','to="{']),"dos puntos"],
 ["ca",true,en([/:to="\{[^}]*\{[^}]*\} \}"/,':to="`/eventos/${props.evento.id}`"']),""],
 ["ev",false,en(['watch(() => props.id, cargar, { immediate: true });','onMounted(cargar);'],['ref, watch','onMounted, ref']),"reutiliza"],
 ["al",false,en(['useRouter()','useRoute()'],['import { useRouter }','import { useRoute }']),"useRouter()"],
 ["al",false,en(['const router = useRouter();',''],['  router.push','  useRouter().push']),""],
 ["al",true,en(['router.push({ name: "evento", params: { id: evento.id } });','router.push(`/eventos/${evento.id}`);']),""],
 ["ti",false,'document.title = `${destino.meta.titulo} · FestWeb`;',""],
 ["ti",true,'const titulo = (destino.meta.titulo as string | undefined) || "Inicio";\ndocument.title = titulo + " · FestWeb";',""]],
"A08.03":[
 ["fa",false,en(['return { ids, total, esFavorito, alternar };','']),"return"],
 ["fa",false,en(['  ids.value = alternarFavorito','  alternarFavorito']),"devuelve otra"],
 ["fa",false,en(['watch(ids, guardarFavoritos);','']),"watch"],
 ["fa",true,en(['  ids.value = alternarFavorito(ids.value, id);','  ids.value = esFavorito(id) ? ids.value.filter((x) => x !== id) : [...ids.value, id];\n  guardarFavoritos(ids.value);'],['watch(ids, guardarFavoritos);','']),""],
 ["fa",true,en(['  ids.value = alternarFavorito(ids.value, id);','  const i = ids.value.indexOf(id);\n  if (i >= 0) {\n    ids.value.splice(i, 1);\n  } else {\n    ids.value.push(id);\n  }'],['watch(ids, guardarFavoritos);','watch(ids, guardarFavoritos, { deep: true });']),""],
 ["cs",false,en(['if (!iniciado) {','if (true) {']),"iniciado"],
 ["cs",false,en(['    throw error;\n','']),"throw"],
 ["cs",true,en(['if (!iniciado) {\n    iniciado = true;\n    cargar();\n  }','if (iniciado) return;\n  iniciado = true;\n  void cargar();'],['eventos.value = [...eventos.value, evento];','eventos.value.push(evento);']),""],
 ["ap",false,en(['storeToRefs(useFavoritosStore())','useFavoritosStore()'],['import { storeToRefs } from "pinia";\n','']),"storeToRefs"],
 ["ap",true,en(['const { total } = storeToRefs(useFavoritosStore());','const favoritos = useFavoritosStore();'],['{{ total }}','{{ favoritos.total }}'],['import { storeToRefs } from "pinia";\n','']),""],
 ["cv",false,en(['storeToRefs(catalogo)','catalogo']),"storeToRefs"]],
"A08.04":[
 ["tk",false,en(['--color-acento: #b5490f','--color-acento: #d76a20']),"contraste"],
 ["tk",false,en(['  color-scheme: light dark;\n','']),"color-scheme"],
 ["tr",false,'document.startViewTransition(async () => {\n  cambio();\n  await nextTick();\n});',"typeof"],
 ["tr",false,'if (typeof document.startViewTransition === "function") {\n  document.startViewTransition(() => cambio());\n} else {\n  cambio();\n}',"matchMedia"],
 ["tr",true,'const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;\nif (sinMovimiento || !("startViewTransition" in document)) {\n  cambio();\n} else {\n  document.startViewTransition(() => {\n    cambio();\n    return nextTick();\n  });\n}',""],
 ["di",false,'if ("closedBy" in dialogo) {\n  dialogo.closedBy = "any";\n  return;\n}\ndialogo.addEventListener("click", (e) => {\n  if (e.target === dialogo) {\n    dialogo.close();\n  }\n});',"margen"],
 ["di",true,'if ("closedBy" in dialogo) {\n  dialogo.closedBy = "any";\n} else {\n  dialogo.addEventListener("click", (e: MouseEvent) => {\n    const r = dialogo.getBoundingClientRect();\n    const dentro = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;\n    if (!dentro) dialogo.close();\n  });\n}',""]]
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
