/* ================= Quitar los tipos de TypeScript =================
   Cubre lo que se escribe en los cuerpos de las funciones de la unidad: anotaciones de variables
   y parámetros, tipos de retorno (también predicados «x is T»), genéricos en llamadas, «as», «satisfies» y «!». */
function quitarTipoParametros(lista){
  /* separa por comas de primer nivel y quita «: tipo» y «?» de cada parámetro, conservando los valores por defecto */
  const partes=[]; let prof=0, act="";
  for(const ch of lista){
    if("([{<".includes(ch))prof++;
    else if(")]}>".includes(ch))prof--;
    if(ch===","&&prof===0){partes.push(act); act="";} else act+=ch;
  }
  partes.push(act);
  return partes.map(p=>{
    const m=p.match(/^(\s*(?:\.\.\.)?\s*(?:[\w$]+|\{[^}]*\}|\[[^\]]*\]))\s*\??\s*(?::\s*([^=]+?))?(\s*=[\s\S]*)?\s*$/);
    return m?m[1]+(m[3]||""):p;
  }).join(",");
}
function sinTipos(c){
  let s=String(c);
  s=s.replace(/^\s*import\s+type\b[^\n]*\n?/gm,"");
  /* genéricos en llamadas y constructores: new Set<string>(), lista.reduce<number>(), querySelector<HTMLElement>() */
  const T="(?:[A-Z][\\w.]*|string|number|boolean|unknown|any|void|null|undefined)(?:\\s*\\[\\])*";
  s=s.replace(new RegExp("([\\w$\\]\\)])\\s*<\\s*"+T+"(?:\\s*[|,]\\s*"+T+")*\\s*>(?=\\s*\\()","g"),"$1");
  /* «as Tipo», «as const», «satisfies Tipo» */
  s=s.replace(/\s+(?:as|satisfies)\s+(?:const\b|readonly\s+)?(?:[A-Za-z_$][\w.$]*)(?:\s*<[^<>;\n]*>)?(?:\s*\[\])*(?:\s*\|\s*[A-Za-z_$][\w.$]*(?:\[\])*)*/g,"");
  /* parámetros tipados de funciones flecha y tipo de retorno: (a: T, b: U = 1): R => */
  s=s.replace(/\(([^()]*)\)\s*(?::\s*([^=;{}()]+?|[\w$]+\s+is\s+[^=;{}()]+?))?\s*=>/g,(m,ps)=>"("+quitarTipoParametros(ps)+") =>");
  /* function nombre(a: T): R { */
  s=s.replace(/\bfunction(\s+[\w$]+)?\s*\(([^()]*)\)\s*(?::\s*[^{;]+?)?\s*\{/g,(m,n,ps)=>"function"+(n||"")+"("+quitarTipoParametros(ps)+") {");
  /* const x: T = …   let x: T;   const [a, b]: T = … */
  s=s.replace(/\b(const|let|var)\s+([\w$]+|\[[^\]]*\]|\{[^}]*\})\s*:\s*[^=;]+?(?=\s*[=;])/g,"$1 $2");
  /* catch (e: unknown) */
  s=s.replace(/catch\s*\(\s*([\w$]+)\s*:\s*[\w$]+\s*\)/g,"catch ($1)");
  /* operador «!» de no nulo */
  s=s.replace(/([\w$)\]])!(?=[.;,)\s\]])/g,"$1");
  return s;
}
