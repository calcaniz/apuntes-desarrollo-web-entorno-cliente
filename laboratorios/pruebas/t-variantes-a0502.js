const R=['obtenerCategorias(eventos.value)','ordenarEventos(filtrarEventos(eventos.value, filtros.value), orden.value)','calcularResumen(lista)','busqueda','eventosVisibles'];
const m=(i,v)=>{const c=R.slice(); c[i]=v; return c;};
window.__VARS=[["bus",m(3,'busqueda.value')],["bus",m(4,'eventosVisibles.value')],["bus",m(0,'obtenerCategorias(eventos)')],["bus",m(1,'filtrarEventos(eventos.value, filtros.value)')],["bus",m(1,'ordenarEventos(filtrarEventos(eventos.value, filtros), orden.value)')],["bus",m(4,'eventos')]];
(async function(){
const out=[]; const S=ms=>new Promise(r=>setTimeout(r,ms));
try{
await S(600); const L=window.__lab, q=s=>document.querySelector(s);
const a=q('[data-act="p-defecto"]'); if(a){a.click(); await S(150);}
for(const [id,vals] of window.__VARS){
  const r=L.porId[id]; q('[data-tab="'+r.b+'"]').click(); await S(80);
  if(r.tipo==="huecos")document.querySelectorAll('input[data-reto="'+id+'"]').forEach(i=>{i.value=vals[+i.dataset.n];});
  else q('textarea[data-reto="'+id+'"]').value=vals;
  q('[data-probar="'+id+'"]').click(); await S(150);
  out.push("== "+id+" "+JSON.stringify(vals).slice(0,90)+"\n"+q("#fb-"+id).innerText.replace(/\n+/g,"\n").slice(0,700));
}
}catch(e){out.push("EXC "+e.stack);}
const p=document.createElement("pre");p.id="RESULT";p.textContent=out.join("\n");document.body.appendChild(p);
})();
