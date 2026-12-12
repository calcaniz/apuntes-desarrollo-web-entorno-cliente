/* ================= Simulador de Git (subconjunto) =================
   Interpreta una secuencia de comandos y reconstruye el historial: commits, ramas, etiquetas.
   No modela archivos: «git add» marca que hay cambios preparados para el próximo commit. */
function partirComando(l){
  const r=[]; const re=/"([^"]*)"|'([^']*)'|(\S+)/g; let m;
  while((m=re.exec(l)))r.push(m[1]!==undefined?m[1]:m[2]!==undefined?m[2]:m[3]);
  return r;
}
function simularGit(texto){
  const S={iniciado:false,commits:[],ramas:{},etiquetas:{},head:null,preparado:false,eventos:[],errores:[],n:0};
  const nuevo=(msg,padres,merge)=>{const id=(0x1a2b3c+S.n*7919).toString(16).slice(-7); S.n++; S.commits.push({id,msg,padres,rama:S.head,merge:!!merge}); return id;};
  const lineas=texto.split("\n");
  for(let i=0;i<lineas.length;i++){
    const l=lineas[i].replace(/#.*$/,"").trim(); if(!l)continue;
    const a=partirComando(l), num="línea "+(i+1)+" («"+l+"»)";
    const err=m=>{S.errores.push(num+": "+m);};
    if(a[0]!=="git"){ if(/^(npm|cd|code|ls|mkdir)$/.test(a[0]))continue; err("no es un comando de Git."); continue; }
    const c=a[1], arg=a.slice(2);
    if(c==="init"){ const b=arg[0]==="-b"?arg[1]:"main"; S.iniciado=true; S.head=b; S.ramaInicial=b; S.eventos.push({t:"init",rama:b}); continue; }
    if(!S.iniciado){err("todavía no hay repositorio: empieza con git init."); continue;}
    if(c==="status"||c==="log"||c==="diff")continue;
    if(c==="flow"){err("el simulador no admite «git flow»: escribe los comandos equivalentes del apartado 10.6 (switch, merge, tag)."); continue;}
    if(c==="add"){ if(!arg.length){err("indica qué añadir, por ejemplo git add ."); continue;} S.preparado=true; continue; }
    if(c==="commit"){
      const k=arg.indexOf("-m"); if(k<0||!arg[k+1]){err("el commit necesita un mensaje con -m \"…\"."); continue;}
      if(!S.preparado){err("no hay cambios preparados: haz antes git add."); continue;}
      const padre=S.ramas[S.head]; const id=nuevo(arg[k+1],padre?[padre]:[]); S.ramas[S.head]=id; S.preparado=false;
      S.eventos.push({t:"commit",rama:S.head,id}); continue;
    }
    if(c==="switch"||c==="checkout"){
      const crea=arg[0]==="-c"||arg[0]==="-b"; const nombre=crea?arg[1]:arg[0]; const base=crea?arg[2]:null;
      if(!nombre){err("falta el nombre de la rama."); continue;}
      if(crea){
        if(S.ramas[nombre]!==undefined){err("la rama "+nombre+" ya existe."); continue;}
        const desde=base||S.head; const punta=S.ramas[desde];
        if(punta===undefined){err(base?"la rama "+base+" no existe.":"no se puede crear una rama antes del primer commit."); continue;}
        S.ramas[nombre]=punta; S.eventos.push({t:"rama",rama:nombre,desde}); S.head=nombre; continue;
      }
      if(S.ramas[nombre]===undefined){err("la rama "+nombre+" no existe."); continue;}
      S.head=nombre; continue;
    }
    if(c==="merge"){
      const noff=arg.includes("--no-ff"); const k=arg.indexOf("-m"); const msg=k>=0?arg[k+1]:null;
      const otra=arg.filter((x,j)=>x!=="--no-ff"&&!(k>=0&&(j===k||j===k+1)))[0];
      if(!otra||S.ramas[otra]===undefined){err("la rama que quieres integrar no existe."); continue;}
      if(otra===S.head){err("no puedes integrar una rama en sí misma."); continue;}
      const antes=S.ramas[S.head], suya=S.ramas[otra];
      if(alcanza(S,antes,suya)){S.eventos.push({t:"merge",en:S.head,de:otra,vacio:true}); continue;}
      if(!noff&&alcanza(S,suya,antes)){ S.ramas[S.head]=suya; S.eventos.push({t:"merge",en:S.head,de:otra,ff:true}); continue; }
      const id=nuevo(msg||"Merge branch '"+otra+"' into "+S.head,[antes,suya],true); S.ramas[S.head]=id;
      S.eventos.push({t:"merge",en:S.head,de:otra,id}); continue;
    }
    if(c==="branch"){
      if(arg[0]==="-d"||arg[0]==="-D"){ const n=arg[1]; if(S.ramas[n]===undefined){err("la rama "+n+" no existe."); continue;} if(n===S.head){err("no puedes borrar la rama en la que estás."); continue;}
        delete S.ramas[n]; S.eventos.push({t:"borrar",rama:n}); continue; }
      if(arg[0]){ if(S.ramas[S.head]===undefined){err("no se puede crear una rama antes del primer commit."); continue;} S.ramas[arg[0]]=S.ramas[S.head]; S.eventos.push({t:"rama",rama:arg[0],desde:S.head}); continue; }
      continue;
    }
    if(c==="tag"){
      const nombre=arg.filter(x=>x!=="-a")[0]; const k=arg.indexOf("-m");
      if(!nombre||nombre==="-m"){err("falta el nombre de la etiqueta."); continue;}
      if(arg.includes("-a")&&(k<0||!arg[k+1])){err("una etiqueta anotada (-a) necesita un mensaje con -m."); continue;}
      S.etiquetas[nombre]=S.ramas[S.head]; S.eventos.push({t:"tag",nombre,rama:S.head}); continue;
    }
    err("comando no reconocido por el simulador.");
  }
  return S;
}
/* ¿se llega a «objetivo» siguiendo los padres desde «desde»? */
function alcanza(S,desde,objetivo){
  if(desde===undefined||objetivo===undefined)return false;
  const porId=Object.fromEntries(S.commits.map(c=>[c.id,c])); const pila=[desde], visto=new Set();
  while(pila.length){const x=pila.pop(); if(x===objetivo)return true; if(visto.has(x))continue; visto.add(x); (porId[x]?porId[x].padres:[]).forEach(p=>pila.push(p));}
  return false;
}
/* historial al estilo de git log --oneline --all, del más reciente al más antiguo */
function logGit(S){
  const deco={}; Object.entries(S.ramas).forEach(([r,id])=>{(deco[id]=deco[id]||[]).push((r===S.head?"HEAD -> ":"")+r);});
  Object.entries(S.etiquetas).forEach(([t,id])=>{(deco[id]=deco[id]||[]).push("tag: "+t);});
  return S.commits.slice().reverse().map(c=>(c.merge?"◆ ":"● ")+c.id+(deco[c.id]?" ("+deco[c.id].join(", ")+")":"")+" "+c.msg+"   [hecho en "+c.rama+"]");
}
