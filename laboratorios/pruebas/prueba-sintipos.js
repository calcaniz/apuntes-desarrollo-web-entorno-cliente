const fs=require("fs"),path=require("path"),R=n=>fs.readFileSync(path.join(__dirname,"..",n),"utf8"); eval(R("up05/funciones.js")+R("motor/sintipos.js")+";global.FN=FN;global.sinTipos=sinTipos;global.CONSTANTES=CONSTANTES;");
let ok=0, mal=0;
for(const [id,f] of Object.entries(FN)){
  const js=sinTipos(f.ref);
  try{ new Function(CONSTANTES+f.js+"\n"+js+"\n};"); ok++; }catch(e){ mal++; console.log("MAL",id,e.message,"\n"+js); }
}
const extra=[
 'const nombres: string[] = eventos.map((e: IEvento): string => e.nombre);\nreturn nombres;',
 'const total = eventos.reduce((acc: number, e: IEvento) => acc + e.precioEntrada, 0);\nreturn total;',
 'const unicas = new Set<string>(eventos.map((e) => e.categoria));\nreturn Array.from(unicas);',
 'return [...eventos].sort((a: IEvento, b: IEvento): number => a.precioEntrada - b.precioEntrada);',
 'const d = JSON.parse(texto) as unknown;\nconst lista = d as IEvento[];\nreturn lista;',
 'try { JSON.parse(x); } catch (error: unknown) { return []; }',
 'const filtros: FiltrosCatalogo = { texto: "", categoria: "", soloDisponibles: false };\nreturn filtros;',
 'return eventos.filter(function (e: IEvento): boolean { return e.id > 0; });',
 'const r = eventos.find((e) => e.id === id)!;\nreturn r.nombre;',
 'const z = a < b ? a : b;\nreturn z < 3 ? (y: number) => y : null;',
 'const opciones = { ...BUSQUEDA_INICIAL, ...(datos as object) };',
 'return eventos.filter(({ categoria }: IEvento) => categoria === "Teatro");',
 'const m = new Map<string, number>();\nreturn m;'
];
for(const c of extra){const js=sinTipos(c); try{new Function("eventos","texto","x","a","b","id","datos",js); ok++;}catch(e){mal++; console.log("MAL extra:",e.message,"\n  "+c+"\n=>"+js);}}
console.log("ok",ok,"mal",mal);
console.log(sinTipos(FN.rf.ref)); console.log(sinTipos(FN.ve.ref).slice(0,140));
