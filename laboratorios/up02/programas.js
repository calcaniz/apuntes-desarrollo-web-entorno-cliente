/* ================= Programas de la UP02 =================
   Los retos de programación de la UP02 se comprueban por la SALIDA del programa en la consola.
   Se apoyan en ejecutarPrograma() y htmlSalida() de laboratorios/up01/funciones.js. */

const LIMITE_VUELTAS=20000;

/* quita los comentarios (respetando las cadenas) para que las reglas no se cumplan escribiendo en ellos */
function sinComentarios(cod){
  let s="",i=0;
  while(i<cod.length){
    const c=cod[i], d=cod[i+1];
    if(c==="/"&&d==="/"){while(i<cod.length&&cod[i]!=="\n")i++; continue;}
    if(c==="/"&&d==="*"){i+=2; while(i<cod.length&&!(cod[i]==="*"&&cod[i+1]==="/"))i++; i+=2; continue;}
    if(c==='"'||c==="'"||c==="`"){const j=finCadena(cod,i); s+=cod.slice(i,j); i=j; continue;}
    s+=c; i++;
  }
  return s;
}
/* posición siguiente al cierre de la cadena que empieza en i */
function finCadena(cod,i){
  const q=cod[i]; let j=i+1;
  while(j<cod.length&&cod[j]!==q){ if(cod[j]==="\\")j++; j++; }
  return j+1;
}

/* añade un contador a cada bucle con llaves para detener los bucles infinitos */
function protegerBucles(cod){
  const guarda='if(++__vueltas>'+LIMITE_VUELTAS+')throw new Error("El programa ha repetido un bucle más de '+LIMITE_VUELTAS+' veces y se ha detenido: probablemente es un bucle infinito. Comprueba que la condición llega a ser falsa");';
  let s="",i=0;
  const esLetra=ch=>/[\w$]/.test(ch||"");
  while(i<cod.length){
    const c=cod[i], d=cod[i+1];
    if(c==="/"&&d==="/"){const j=cod.indexOf("\n",i); const k=j<0?cod.length:j; s+=cod.slice(i,k); i=k; continue;}
    if(c==="/"&&d==="*"){const j=cod.indexOf("*/",i+2); const k=j<0?cod.length:j+2; s+=cod.slice(i,k); i=k; continue;}
    if(c==='"'||c==="'"||c==="`"){const j=finCadena(cod,i); s+=cod.slice(i,j); i=j; continue;}
    const m=!esLetra(cod[i-1])&&/^(for|while|do)\b/.exec(cod.slice(i,i+6));
    if(m){
      let j=i+m[1].length;
      s+=m[1];
      if(m[1]!=="do"){
        while(/\s/.test(cod[j]||""))s+=cod[j++];
        if(cod[j]!=="("){i=j; continue;}
        let prof=0;
        do{
          const ch=cod[j];
          if(ch==='"'||ch==="'"||ch==="`"){const k=finCadena(cod,j); s+=cod.slice(j,k); j=k; continue;}
          if(ch==="(")prof++; else if(ch===")")prof--;
          s+=ch; j++;
        }while(prof>0&&j<cod.length);
      }
      let k=j; while(/\s/.test(cod[k]||""))k++;
      if(cod[k]==="{"){s+=cod.slice(j,k+1)+guarda; i=k+1;} else i=j;
      continue;
    }
    s+=c; i++;
  }
  return "let __vueltas=0;\n"+s;
}

/* compara la salida obtenida con la esperada y describe la primera diferencia */
const normLinea=t=>String(t).replace(/\s+/g," ").trim();
function difLineas(esp,obt){
  const n=Math.max(esp.length,obt.length);
  for(let i=0;i<n;i++){
    const a=esp[i], b=obt[i];
    if(a===undefined)return "sobra la línea "+(i+1)+": «"+b+"»";
    if(b===undefined)return "falta la línea "+(i+1)+": «"+a+"»";
    if(normLinea(a)!==normLinea(b))return "línea "+(i+1)+": se esperaba «"+a+"» y aparece «"+b+"»";
  }
  return "";
}

/* salida esperada, para mostrarla en el enunciado */
function salidaEsperada(lineas){
  return '<span class="codigo" style="display:block;margin-top:6px">'+lineas.map(l=>'<span class="l">'+esc(l||" ")+'</span>').join("")+'</span>';
}

/* comprobador de un programa:
   casos: [{nombre, entradas:[valores de prompt()], espera:[líneas] | (líneas,salida)=>({ok,obt})}]
   reglas: [{desc, test:(códigoSinComentarios, códigoOriginal)=>bool, obt}]
   ayuda: (código, filas, ejecuciones)=>texto con un consejo cuando falla */
function chkPrograma(o){
  return function(cod){
    const limpio=sinComentarios(cod), filas=[], ejec=[];
    for(const c of o.casos){
      const r=ejecutarPrograma(protegerBucles(cod),c.entradas);
      const lin=r.salida.map(x=>x.txt);
      let ok,obt="";
      if(!r.ok){ok=false; obt=(r.err&&r.err.name||"Error")+": "+(r.err&&r.err.message||r.err);}
      else if(typeof c.espera==="function"){const v=c.espera(lin,r.salida); ok=!!v.ok; obt=v.obt||"";}
      else{obt=difLineas(c.espera,lin); ok=!obt;}
      filas.push({desc:c.nombre,ok,obt});
      ejec.push({c,r,ok});
    }
    (o.reglas||[]).forEach(g=>{const ok=!!g.test(limpio,cod); filas.push({desc:g.desc,ok,obt:ok?"":(g.obt||"no se cumple")});});
    const ok=filas.every(x=>x.ok);
    const ayuda=!ok&&o.ayuda?o.ayuda(limpio,filas,ejec):"";
    const muestra=ejec.find(x=>!x.ok)||ejec[0];
    let h=(ok?(o.bien||"Correcto: el programa muestra exactamente lo esperado."):filas.filter(x=>x.ok).length+" de "+filas.length+" comprobaciones correctas. Revisa las marcadas con ✖.")+
      (ayuda?"<p>"+ayuda+"</p>":"")+tablaCasos(filas);
    if(muestra){
      if(!muestra.r.ok)h+="<p>"+mensajeError(muestra.r.err)+"</p>";
      if(o.casos.length>1)h+='<p style="margin-top:8px"><b>'+esc(muestra.c.nombre)+'</b>'+(muestra.c.entradas&&muestra.c.entradas.length&&!/prompt\(\)/.test(muestra.c.nombre)?' · <code>prompt()</code> recibe: '+muestra.c.entradas.map(x=>x===null?"Cancelar":"«"+esc(x)+"»").join(", "):"")+'</p>';
      h+=htmlSalida(muestra.r.salida);
    }
    return {ok,html:h};
  };
}

/* reglas habituales */
const R={
  sinVar:{desc:"No usa var",test:c=>!/\bvar\b/.test(c),obt:"aparece var: usa const o let"},
  plantilla:{desc:"Construye los mensajes con plantillas literales",test:c=>/`[^`]*\$\{/.test(c),obt:"no hay ninguna plantilla literal con ${…}"},
  noEscrito:(n,que)=>({desc:(que||"El resultado")+": se calcula, no aparece "+n+" escrito en el código",test:c=>!new RegExp("(^|[^\\w.])"+String(n).replace(".","\\.")+"(?![\\w.])").test(c),obt:"has escrito "+n+" directamente"}),
  usa:(re,desc,obt)=>({desc,test:c=>re.test(c),obt})
};
