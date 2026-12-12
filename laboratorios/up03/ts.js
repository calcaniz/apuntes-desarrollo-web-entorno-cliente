/* ================= TypeScript en los laboratorios de la UP03 =================
   Usa el compilador real (typescript.min.js) y las declaraciones de ts-entorno.js, que la página
   carga antes que este código. Comprueba los tipos como el editor, transpila y ejecuta.
   Se apoya en ejecutarPrograma()/htmlSalida() (up01/funciones.js) y en protegerBucles(),
   difLineas(), salidaEsperada() y R (up02/programas.js). */

const OPC_TS={strict:true,noLib:true,noEmit:true,target:99,useDefineForClassFields:true,noFallthroughCasesInSwitch:true};
let TS_LIB_SF=null, TS_PREVIO=null;
const tsDisponible=()=>typeof ts!=="undefined"&&typeof TS_LIB==="string";
function prepararTS(){
  if(TS_LIB_SF)return;
  OPC_TS.target=ts.ScriptTarget.ES2022;
  if(typeof TS_ES==="object"&&ts.setLocalizedDiagnosticMessages)ts.setLocalizedDiagnosticMessages(TS_ES);
  TS_LIB_SF=ts.createSourceFile("lib.d.ts",TS_LIB,ts.ScriptTarget.ES2022,true);
}

/* errores de TypeScript del código, con su línea, como en el panel Problemas del editor */
function diagnosticosTS(codigo){
  prepararTS();
  const main=ts.createSourceFile("main.ts",codigo,ts.ScriptTarget.ES2022,true);
  const host={
    getSourceFile:n=>n==="lib.d.ts"?TS_LIB_SF:n==="main.ts"?main:undefined,
    getDefaultLibFileName:()=>"lib.d.ts",writeFile:()=>{},getCurrentDirectory:()=>"/",getCanonicalFileName:f=>f,
    useCaseSensitiveFileNames:()=>true,getNewLine:()=>"\n",fileExists:n=>n==="lib.d.ts"||n==="main.ts",readFile:()=>"",
    directoryExists:()=>true,getDirectories:()=>[]
  };
  const prog=ts.createProgram({rootNames:["lib.d.ts","main.ts"],options:OPC_TS,host,oldProgram:TS_PREVIO||undefined});
  TS_PREVIO=prog;
  return prog.getSyntacticDiagnostics(main).concat(prog.getSemanticDiagnostics(main)).map(d=>{
    const p=d.start!=null?main.getLineAndCharacterOfPosition(d.start):{line:0,character:0};
    return {linea:p.line+1,col:p.character+1,codigo:d.code,msg:ts.flattenDiagnosticMessageText(d.messageText,"\n")};
  });
}
const cortar=(t,n=180)=>t.length>n?t.slice(0,n-1)+"…":t;
const transpilarTS=c=>ts.transpileModule(c,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext,useDefineForClassFields:true}}).outputText;

function htmlProblemas(lista){
  return '<p style="margin-top:8px"><b>Problemas que marca TypeScript en tu código:</b></p><div class="codigo">'+
    lista.slice(0,8).map(d=>'<span class="l err" style="white-space:normal;padding-left:1.4em;text-indent:-1.4em">✖ Línea '+d.linea+': '+esc(d.msg)+' <span class="atenuada">ts('+d.codigo+')</span></span>').join("")+
    (lista.length>8?'<span class="l atenuada">… y '+(lista.length-8)+' más</span>':'')+'</div>';
}

/* comprobador de un reto de TypeScript:
   tipos: [{codigo, desc, error:true|false}] — comprobaciones de tipos; las de error:true deben ser rechazadas
          por TypeScript (se escriben con // @ts-expect-error). No se ejecutan.
   ejecucion: código que se añade al de la persona para ejecutarlo (usa sus clases y variables)
   casos: [{nombre, entradas, espera}] como en chkPrograma; si no hay casos no se ejecuta nada
   reglas: [{desc, test, obt}] sobre el código sin comentarios */
function chkTS(o){
  return function(cod){
    if(!tsDisponible())return {ok:false,html:"No se ha podido cargar TypeScript. Abre el laboratorio desde los apuntes (o en una pestaña nueva) y recarga la página."};
    const lineasAlumno=cod.split("\n").length;
    const tipos=o.tipos||[];
    let arnes="\nfunction __comprobacionesDeTipos(): void {\n", lineaDe=[];
    let n=lineasAlumno+3; // línea del primer «{»: código, línea vacía y cabecera de la función
    /* cada comprobación va en su propio bloque; la directiva @ts-expect-error se coloca antes de su última línea */
    tipos.forEach((t,i)=>{
      arnes+="  {\n"; n++;
      const ls=t.codigo.split("\n");
      ls.forEach((l,k)=>{
        if(t.error&&k===ls.length-1){arnes+="    // @ts-expect-error\n"; lineaDe.push({i,linea:n}); n++;}
        arnes+="    "+l+"\n"; lineaDe.push({i,linea:n}); n++;
      });
      arnes+="  }\n"; n++;
    });
    arnes+="}\n";
    const inicioEjec=n+1, ejec=o.ejecucion||"";
    const total=cod+"\n"+arnes+ejec;
    const diag=diagnosticosTS(total);
    const propios=diag.filter(d=>d.linea<=lineasAlumno);
    const filas=[{desc:"TypeScript no marca ningún error en tu código",ok:!propios.length,obt:propios.length?propios.length+" error"+(propios.length>1?"es":"")+"; el primero, en la línea "+propios[0].linea:""}];
    tipos.forEach((t,i)=>{
      const lin=lineaDe.filter(x=>x.i===i), ds=diag.filter(d=>lin.some(x=>x.linea===d.linea));
      const sinUsar=ds.some(d=>d.codigo===2578), otros=ds.filter(d=>d.codigo!==2578);
      const ok=t.error?!sinUsar:!otros.length;
      filas.push({desc:t.desc,ok,obt:ok?"":t.error?"TypeScript lo acepta y debería rechazarlo":"TypeScript lo rechaza: "+cortar(otros[0].msg)});
    });
    const enEjec=diag.filter(d=>d.linea>=inicioEjec);
    if(ejec&&enEjec.length)filas.push({desc:"El código de prueba del laboratorio se puede usar con tu código",ok:false,obt:cortar(enEjec[0].msg)});
    const ejecuciones=[];
    const sintaxis=diag.some(d=>d.codigo<2000);
    if((o.casos||[]).length){
      if(sintaxis)o.casos.forEach(c=>filas.push({desc:c.nombre,ok:false,obt:"no se puede ejecutar: hay errores de sintaxis"}));
      else{
        const js=protegerBucles(transpilarTS(cod+"\n"+ejec));
        o.casos.forEach(c=>{
          const r=ejecutarPrograma(js,c.entradas);
          let ok,obt="";
          if(!r.ok){ok=false; obt=(r.err&&r.err.name||"Error")+": "+(r.err&&r.err.message||r.err);}
          else if(typeof c.espera==="function"){const v=c.espera(r.salida.map(x=>x.txt),r.salida); ok=!!v.ok; obt=v.obt||"";}
          else{obt=difLineas(c.espera,r.salida.map(x=>x.txt)); ok=!obt;}
          filas.push({desc:c.nombre,ok,obt}); ejecuciones.push({c,r,ok});
        });
      }
    }
    const limpio=sinComentarios(cod);
    (o.reglas||[]).forEach(g=>{const ok=!!g.test(limpio,cod); filas.push({desc:g.desc,ok,obt:ok?"":(g.obt||"no se cumple")});});
    const ok=filas.every(x=>x.ok);
    const ayuda=!ok&&o.ayuda?o.ayuda(limpio,filas,ejecuciones,diag):"";
    let h=(ok?(o.bien||"Correcto: TypeScript acepta tu código, rechaza lo que debe rechazar y el programa hace lo esperado."):filas.filter(x=>x.ok).length+" de "+filas.length+" comprobaciones correctas. Revisa las marcadas con ✖.")+
      (ayuda?"<p>"+ayuda+"</p>":"")+tablaCasos(filas);
    if(propios.length)h+=htmlProblemas(propios);
    const m=ejecuciones.find(x=>!x.ok)||ejecuciones[0];
    if(m){
      if(!m.r.ok)h+="<p>"+mensajeError(m.r.err)+"</p>";
      if(o.casos.length>1)h+='<p style="margin-top:8px"><b>'+esc(m.c.nombre)+'</b></p>';
      h+=htmlSalida(m.r.salida);
    }
    return {ok,html:h};
  };
}
