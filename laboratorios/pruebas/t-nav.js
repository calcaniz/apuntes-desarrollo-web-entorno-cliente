window.__PARTIDA="p-navegador"; window.__INFORME=1;
/* resuelve todos los retos con la solución de referencia a través de la interfaz.
   window.__MAL: id de un reto a resolver mal primero; window.__PARTIDA: acción de partida */
(async function(){
const out=[]; const S=ms=>new Promise(r=>setTimeout(r,ms));
const fin=()=>{const p=document.createElement("pre");p.id="RESULT";p.textContent=out.join("\n");document.body.appendChild(p);};
try{
  await S(600);
  const listo=async id=>{for(let k=0;k<100&&/Ejecutando las pruebas/.test((document.querySelector("#fb-"+id)||{}).textContent||"");k++)await S(50);};
  const L=window.__lab; const q=s=>document.querySelector(s);
  const clic=el=>el.dispatchEvent(new MouseEvent("click",{bubbles:true}));
  if(q('[data-act="p-defecto"]')||q('[data-act="p-navegador"]')){
    const a=q('[data-act="'+(window.__PARTIDA||"p-defecto")+'"]'); if(!a){out.push("SIN BOTÓN "+window.__PARTIDA);} else {clic(a); await S(150); out.push("partida: "+L.cargar().origen);}
  }
  const ids=Object.keys(L.porId);
  for(const id of ids){
    const r=L.porId[id];
    clic(q('[data-tab="'+r.b+'"]')); await S(80);
    const rellenar=(bien)=>{
      if(r.tipo==="editor"){q('textarea[data-reto="'+id+'"]').value=bien?(r.ref||L.FN[id].ref):"return 42;";}
      else if(r.tipo==="texto"){q('textarea[data-reto="'+id+'"]').value=bien?r.ref:"nada";}
      else if(r.tipo==="huecos"){document.querySelectorAll('input[data-reto="'+id+'"]').forEach(i=>{i.value=bien?r.ref[+i.dataset.n]:"x";});}
      else if(r.tipo==="test"){r.preguntas.forEach((p,i)=>{const v=bien?p[2]:(p[2]+1)%p[1].length; q('input[name="'+id+'-'+i+'"][value="'+v+'"]').checked=true;});}
      else if(r.tipo==="clasificar"){document.querySelectorAll('select[data-reto="'+id+'"]').forEach(s=>{const k=r.items[+s.dataset.n][1]; s.value=String(bien?k:(k+1)%r.opciones.length);});}
    };
    if(window.__MAL===id||window.__MAL==="*"){ if(r.tipo!=="auto"){rellenar(false); clic(q('[data-probar="'+id+'"]')); await S(80); await listo(id);
      out.push("MAL "+id+": ok="+L.estado(L.cargar(),id).ok);} }
    rellenar(true);
    const b=q('[data-probar="'+id+'"]'); if(!b||b.disabled){out.push("NO SE PUEDE "+id); continue;}
    clic(b); await S(120); await listo(id);
    const e=L.estado(L.cargar(),id), fb=q("#fb-"+id);
    out.push((e.ok?"ok  ":"MAL ")+id+(e.ok?"":" :: "+(fb?fb.innerText.slice(0,900):"")));
  }
  const o=L.cargar(); out.push("retos ok: "+ids.filter(i=>L.estado(o,i).ok).length+"/"+ids.length);
  o.alumno="Ana García López"; L.guardar(o);
  const p=L.informe(L.cargar()); out.push("informe líneas: "+p.length+" · pdf bytes: "+L.construyePDF(p).length);
  if(window.__INFORME)out.push(p.map(x=>x.t).join("\n"));
  const proy=L.leerProyecto(); out.push("proyecto: "+JSON.stringify(proy).slice(0,window.__LARGO||400));
  if(window.__TRAS)await window.__TRAS(out,L,S,clic,q);
}catch(e){out.push("EXCEPCIÓN "+e.stack);}
fin();
})();
