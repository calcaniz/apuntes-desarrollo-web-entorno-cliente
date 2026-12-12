/* Prueba en Node los comprobadores de programas de un laboratorio de la UP02.
   Uso: node t-programas.js a0201 variantes.json
   variantes.json: [{"reto":"primer","esperado":false,"codigo":"...", "nota":"..."}] */
const fs=require("fs"), path=require("path"), vm=require("vm");
const [lab,varFile]=process.argv.slice(2);
const U=path.join(__dirname,"..");
const ctx={console,H:"\u0000"};
ctx.globalThis=ctx; ctx.window=ctx; vm.createContext(ctx);
const up=lab.slice(1,3);
if(up==="03"){ /* compilador y entorno de TypeScript, como en la página */
  const A=path.join(U,"..","docs","assets","up03");
  vm.runInContext(fs.readFileSync(path.join(A,"typescript.min.js"),"utf8"),ctx);
  vm.runInContext(fs.readFileSync(path.join(A,"ts-entorno.js"),"utf8"),ctx);
}
const stubs=`const esc=s=>String(s); const win=()=>globalThis; function texto(v){return typeof v==="string"?v:v===undefined?"undefined":JSON.stringify(v);}
function tablaCasos(l){return l.map(x=>(x.ok?"  ✔ ":"  ✖ ")+x.desc+(x.ok||!x.obt?"":"  ← "+x.obt)).join("\\n");}
function mensajeError(e){return "["+e.name+": "+e.message+"]";}`;
const src=stubs+fs.readFileSync(path.join(U,"up01/funciones.js"),"utf8")+fs.readFileSync(path.join(U,"up02/programas.js"),"utf8")+(up==="03"?fs.readFileSync(path.join(U,"up03/ts.js"),"utf8"):"")+fs.readFileSync(path.join(U,"up"+up,lab+".js"),"utf8")+"\nglobalThis.RETOS=RETOS;";
vm.runInContext(src,ctx);
const vars=JSON.parse(fs.readFileSync(varFile,"utf8"));
let mal=0;
for(const v of vars){
  const r=ctx.RETOS.find(x=>x.id===v.reto);
  const res=r.chk(v.codigo===undefined?r.ref:v.codigo);
  const bien=res.ok===v.esperado; if(!bien)mal++;
  console.log((bien?"OK  ":"FALLO ")+v.reto+" · "+(v.nota||"")+" → ok="+res.ok);
  if(!bien||v.ver)console.log(res.html.replace(/<[^>]+>/g," ").replace(/ +/g," "));
}
console.log(mal?mal+" variantes no se comportan como se esperaba":"todas las variantes se comportan como se esperaba");
