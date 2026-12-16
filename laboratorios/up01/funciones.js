/* ================= Piezas comunes de los laboratorios de la UP01 =================
   La UP01 no programa funciones encadenadas: los retos son de clasificar, test, huecos
   y pequeños programas o secuencias de comandos con su propio comprobador. */
const FN={}, CONSTANTES="", CASOS={}, AYUDA={};
let programa=()=>"";   // la UP06 la sustituye: sus laboratorios generan la página

/* normaliza una respuesta corta: espacios, comillas y mayúsculas no importan */
const normR=s=>String(s||"").trim().replace(/^["'`]|["'`]$/g,"").replace(/\s+/g," ").toLowerCase();

/* comprobador de huecos: cada hueco tiene una descripción y las respuestas que se aceptan
   (texto o función que recibe la respuesta normalizada). «ayuda» recibe la lista y devuelve un consejo. */
function chkHuecos(defs,ayuda){
  return function(v){
    const lista=defs.map((d,i)=>{
      const r=normR(v[i]);
      const ok=typeof d.acepta==="function"?d.acepta(r):d.acepta.map(normR).includes(r);
      return {desc:(i+1)+". "+d.desc,ok,obt:ok?"":"has escrito «"+v[i]+"»"};
    });
    const ok=lista.every(x=>x.ok), extra=!ok&&ayuda?ayuda(lista,v.map(normR)):"";
    return {ok,html:(ok?"Correcto: todas las respuestas son correctas.":lista.filter(x=>x.ok).length+" de "+lista.length+" correctas. Revisa las marcadas con ✖.")+(extra?"<p>"+extra+"</p>":"")+tablaCasos(lista)};
  };
}

/* ejecuta un programa de la persona con una consola propia y devuelve las líneas mostradas */
function ejecutarPrograma(codigo,entradas){
  const salida=[], cola=(entradas||[]).slice();
  const out=t=>(...a)=>salida.push({t,txt:a.map(x=>typeof x==="string"?x:texto(x)).join(" ")});
  const con={log:out("log"),info:out("log"),warn:out("warn"),error:out("error")};
  const pedir=()=>cola.length?String(cola.shift()):null;
  try{
    new (win().Function)("console","prompt","alert",'"use strict";\n'+codigo)(con,pedir,()=>{});
    return {ok:true,salida};
  }catch(e){return {ok:false,err:e,salida};}
}

/* salida de un programa, para mostrarla en la respuesta del reto */
function htmlSalida(salida){
  return '<p style="margin-top:8px"><b>Salida del programa en la consola:</b></p><div class="codigo">'+
    (salida.length?salida.slice(0,40).map(x=>'<span class="l'+(x.t==="error"?" err":"")+'">'+(x.t==="error"?"✖ ":x.t==="warn"?"⚠ ":"")+esc(x.txt)+'</span>').join("")+(salida.length>40?'<span class="l atenuada">… y '+(salida.length-40)+' líneas más</span>':""):'<span class="l atenuada">(no ha mostrado nada)</span>')+'</div>';
}
