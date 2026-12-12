/* ================= Arranque ================= */
fijarUnidad(LAB.unidad);
/* las opciones de los tests se rotan para que la correcta no esté siempre en el mismo sitio */
RETOS.forEach(r=>{if(r.tipo==="test"&&!r.fijo)r.preguntas=r.preguntas.map((q,i)=>{const n=q[1].length,k=(i*2+1)%n; return [q[0],q[1].map((x,j)=>q[1][(j+k)%n]),(q[2]-k+n)%n,q[3]];});});
const porId=Object.fromEntries(RETOS.map(r=>[r.id,r]));
const PREVIOS=LAB.previos||RETOS.filter(r=>r.tipo!=="auto").map(r=>r.id);
PRE=programa(O_VACIO);
pestana=(LAB.necesita&&!listo(cargar()))?"partida":BLOQUES.find(b=>!b.partida).id;
montarPagina().then(()=>{
  if(!stoOk)$("avisoSto").hidden=false;
  pintar();
  if(pestana==="partida"){ALM=nuevoAlm(); ejecutar(PRE);} else prepararPagina();
  setTimeout(ajustar,300);
});
window.__lab={cargar,guardar,upd,estado,porId,FN,sinTipos,programa,ejecutar,probarFuncion,correrCasos,PRE:()=>PRE,informe,construyePDF,exportarProyecto,leerProyecto,parteProyecto,tarjetas,titulos,ALM:()=>ALM,probar,pintar,irA:(p)=>{pestana=p; pintar(); if(p!=="libre"&&p!=="informe"&&p!=="partida")prepararPagina();}};
