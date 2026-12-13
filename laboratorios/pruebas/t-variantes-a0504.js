window.__VARS=[
 ["b1",'const suma = eventos\n  .map((evento) => evento.precioEntrada)\n  .reduce((total, precio) => total + precio);\n\nreturn suma / eventos.length;'],
 ["b1",'const suma = eventos.reduce((t, e) => t + e.precioEntrada, 0);\nreturn suma / eventos.length;'],
 ["b2",'const porcentaje = descuento || 10;\nreturn precio - (precio * porcentaje) / 100;'],
 ["b3",'return eventos.find((evento) => evento.id == idTexto);'],
 ["b3",'return eventos.find((evento) => evento.id === idTexto);'],
 ["b4",'return eventos.sort((a, b) => a.precioEntrada - b.precioEntrada).slice(0, cantidad);'],
 ["doc1",'/**\n * Resumen.\n * @param lista Los eventos\n */'],
 ["doc2",'// Añade o quita un favorito de la lista\n'],
 ["imp",["datos/eventosIniciales","./utils/colecciones.ts","./services/almacenamiento","./components/CatalogoEventos.vue","./EventoCard.vue","type","./utils/formato","../domain/IEvento","export"]],
 ["imp",["./datos/eventosIniciales","./utils/colecciones","./services/almacenamiento","./components/CatalogoEventos","./EventoCard","type","../utils/formato","../domain/IEvento","export"]]
];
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
