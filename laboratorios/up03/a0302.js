/* ================= A03.02 · La clase Evento ================= */
const LAB={id:"A03.02",parte:"a0302",unidad:"UP03",titulo:"Laboratorio de clases",subtitulo:"La clase Evento",KEY:"dwec-a0302-lab-v1",
  propias:[],cadena:[],bloqueFinal:"instancias",siguiente:"A03.03",ejemploLibre:'typeof class {}'};

const LINEAS_PARTES=[
 H+" Evento {",
 "  nombre: string;",
 "",
 "  "+H+"(nombre: string) {",
 "    "+H+".nombre = nombre;",
 "  }",
 "}",
 "",
 "const festival = "+H+" Evento(\"Festival Mediterránea\");"
];

const CLASE_ACCESO=`class Evento {
  protected categoria = "Música";
  constructor(public readonly id: number, public nombre: string, private entradasVendidas: number) {}
  vender(): void { this.entradasVendidas++; }
}
class Concierto extends Evento {
  mostrar(): string { return this.categoria; }
}
const e = new Evento(1, "Festival", 0);`;

const IEVENTO=`type CategoriaEvento = "Música" | "Teatro" | "Deporte" | "Tecnología" | "Gastronomía";

interface IEvento {
  readonly id: number;
  nombre: string;
  categoria: CategoriaEvento;
  localidad: string;
  fecha: string;
  precioEntrada: number;
  aforoTotal: number;
  destacado: boolean;
  recinto?: string;
}
`;
const ESQ_CLASE=IEVENTO+`
// Clase Evento: implementa IEvento con la declaración abreviada en el constructor.
// Orden de los parámetros: id, nombre, categoria, localidad, fecha, precioEntrada,
// aforoTotal, destacado (por defecto, false) y recinto (opcional).
// Las entradas vendidas son privadas y empiezan en 0.
`;
const CLASE_REF=`class Evento implements IEvento {
  private entradasVendidas = 0;

  constructor(
    public readonly id: number,
    public nombre: string,
    public categoria: CategoriaEvento,
    public localidad: string,
    public fecha: string,
    public precioEntrada: number,
    public aforoTotal: number,
    public destacado: boolean = false,
    public recinto?: string
  ) {}
}
`;
const REF_CLASE=IEVENTO+"\n"+CLASE_REF;
const NUEVO='new Evento(1, "Festival Mediterránea", "Música", "Tavernes de la Valldigna", "2027-07-18", 35, 5000, true, "Parc Central")';
const TIPOS_CLASE=[
 {codigo:"const e = "+NUEVO+";\nconst i: IEvento = e;",desc:"Un objeto Evento cumple la interfaz IEvento"},
 {codigo:'const e = new Evento(2, "Conferencia TypeScript", "Tecnología", "València", "2027-10-05", 0, 300);',desc:"Se puede crear sin indicar destacado ni recinto"},
 {codigo:"const e = "+NUEVO+";\ne.nombre = \"Festival Mediterránea 2027\";",desc:"El nombre se puede modificar"},
 {codigo:"const e = "+NUEVO+";\ne.id = 2;",desc:"El identificador es de solo lectura",error:true},
 {codigo:"const e = "+NUEVO+";\nconsole.log(e.entradasVendidas);",desc:"Las entradas vendidas no se pueden consultar desde fuera",error:true},
 {codigo:"const e = "+NUEVO.replace('"Música"','"Cine"')+";",desc:"Rechaza una categoría que no existe",error:true},
 {codigo:"const e = "+NUEVO.replace(', 35,',', "35",')+";",desc:"Rechaza un precio escrito como texto",error:true}
];
const EJEC_CLASE=`
const festival = ${NUEVO};
const conferencia = new Evento(2, "Conferencia TypeScript", "Tecnología", "València", "2027-10-05", 0, 300);
console.log(\`\${festival.id} · \${festival.nombre} · \${festival.recinto} · destacado: \${festival.destacado}\`);
console.log(\`\${conferencia.id} · \${conferencia.nombre} · \${conferencia.recinto} · destacado: \${conferencia.destacado}\`);
`;
const SAL_CLASE=["1 · Festival Mediterránea · Parc Central · destacado: true","2 · Conferencia TypeScript · undefined · destacado: false"];

const DATOS_INST=[["Festival Mediterránea","Música","Tavernes de la Valldigna","2027-07-18",35,5000,true,"Parc Central"],
 ["La función inesperada","Teatro","València","2027-09-25",18,400,false,"Teatre Principal"],
 ["Carrera nocturna","Deporte","València","2027-10-03",12,1500,false,null]];
const ESQ_INST=REF_CLASE+`
// 1. Crea las tres instancias de la tabla.

// 2. Cambia el precio de la carrera a 15 €.

// 3. Muestra una línea por evento.
`;
const REF_INST=REF_CLASE+`
const festival = new Evento(1, "Festival Mediterránea", "Música", "Tavernes de la Valldigna", "2027-07-18", 35, 5000, true, "Parc Central");
const funcion = new Evento(2, "La función inesperada", "Teatro", "València", "2027-09-25", 18, 400, false, "Teatre Principal");
const carrera = new Evento(3, "Carrera nocturna", "Deporte", "València", "2027-10-03", 12, 1500);

carrera.precioEntrada = 15;

console.log(\`\${festival.nombre}: \${festival.precioEntrada} €\`);
console.log(\`\${funcion.nombre}: \${funcion.precioEntrada} €\`);
console.log(\`\${carrera.nombre}: \${carrera.precioEntrada} €\`);
`;
const SAL_INST=["Festival Mediterránea: 35 €","La función inesperada: 18 €","Carrera nocturna: 15 €"];
const tablaInst='<table class="casos" style="margin-top:6px">'+DATOS_INST.map((d,i)=>'<tr><td>'+(i+1)+'</td><td>'+d.slice(0,7).join(" · ")+(d[7]?" · "+d[7]:" · sin recinto")+'</td></tr>').join("")+'</table>';

const BLOQUES=[
 {id:"clases",titulo:"1. Clases e instancias",intro:"Qué es una clase, qué es una instancia y cómo se escribe cada parte. (Apartados 4.1 a 4.3.)"},
 {id:"acceso",titulo:"2. Modificadores",intro:"<code>public</code>, <code>private</code>, <code>protected</code> y <code>readonly</code>: qué deja hacer TypeScript desde fuera de la clase. (Apartados 4.5 y 4.6.)"},
 {id:"clase",titulo:"3. La clase Evento",intro:"La clase de la A03.02, comprobada con el compilador de TypeScript: el laboratorio crea eventos con tu clase e intenta hacer cosas que deben estar prohibidas. (Apartados 4.4 a 4.7.)"},
 {id:"instancias",titulo:"4. Instancias",intro:"Tres eventos independientes creados con la misma clase."}
];

const RETOS=[
 {id:"partes",b:"clases",tipo:"huecos",sinPagina:true,t:"Las partes de una clase",lineas:LINEAS_PARTES,
  ref:["class","constructor","this","new"],
  req:["Completa la palabra reservada que falta en cada hueco (apartados 4.1 a 4.3)."],
  pista:"Se declara con una palabra, se inicializa en un método especial, dentro de él se usa la instancia actual y fuera se crea la instancia con un operador.",
  chk:chkHuecos([{desc:"Declarar la clase",acepta:["class"]},{desc:"Método que se ejecuta al crear la instancia",acepta:["constructor"]},{desc:"La instancia actual",acepta:["this"]},{desc:"Crear la instancia",acepta:["new"]}])},
 {id:"conceptos",b:"clases",tipo:"test",t:"Clases e instancias",
  req:["Responde a las cuatro preguntas (apartados 4.1 a 4.4)."],
  preguntas:[
   ["¿Qué diferencia hay entre la clase <code>Evento</code> y <code>festival</code>?",["La clase es la plantilla; <code>festival</code> es una instancia con sus propios valores.","Ninguna.","<code>festival</code> es una copia de la clase."],0,
    "De una misma clase se crean tantas instancias como se necesiten, y cada una guarda sus propios datos."],
   ["¿Cuándo se ejecuta el <code>constructor</code>?",["Cada vez que se crea una instancia con <code>new</code>.","Una sola vez, al declarar la clase.","Cuando se llama a <code>Evento.constructor()</code>."],0,
    "Recibe los datos iniciales y los asigna a las propiedades de la nueva instancia."],
   ["¿Qué hace <code>constructor(public nombre: string) {}</code>?",["Declara la propiedad <code>nombre</code> y le asigna el parámetro: es la declaración abreviada.","Nada: el cuerpo está vacío.","Declara un parámetro que no se guarda."],0,
    "Equivale a declarar <code>nombre: string;</code> y escribir <code>this.nombre = nombre;</code>."],
   ["¿Qué comprueba <code>class Evento implements IEvento</code>?",["Que la clase tiene todas las propiedades que exige la interfaz, con sus tipos.","Que la clase hereda el código de la interfaz.","Que cada instancia se guarda en la interfaz."],0,
    "Una interfaz no contiene código: solo es un contrato que TypeScript comprueba."]
  ]},
 {id:"modif",b:"acceso",tipo:"clasificar",t:"¿Qué permite TypeScript?",
  texto:'Con esta clase:<span class="codigo" style="display:block;margin-top:6px">'+CLASE_ACCESO.split("\n").map(l=>'<span class="l">'+esc(l)+'</span>').join("")+'</span>',
  req:["Indica si TypeScript acepta cada instrucción escrita después de la clase (apartados 4.5 y 4.6)."],
  opciones:["Lo acepta","Error de compilación"],
  items:[["<code>e.nombre = \"Otro\";</code>",0],["<code>e.id = 2;</code>",1],["<code>console.log(e.id);</code>",0],["<code>console.log(e.entradasVendidas);</code>",1],
         ["<code>e.vender();</code>",0],["<code>console.log(e.categoria);</code>",1],["<code>new Concierto(2, \"Jazz\", 0).mostrar();</code>",0],["<code>new Evento(\"1\", \"Jazz\", 0);</code>",1]],
  pista:"<code>private</code>: solo dentro de la clase. <code>protected</code>: dentro de la clase y de sus subclases. <code>readonly</code>: se lee, pero no se reasigna. Un método público puede modificar una propiedad privada."},
 {id:"clase",b:"clase",tipo:"texto",t:"La clase Evento",alto:460,esq:ESQ_CLASE,ref:REF_CLASE,
  texto:"Escribe la clase <code>Evento</code> que implementa la interfaz. Después, el laboratorio ejecutará este código con ella:"+salidaEsperada(EJEC_CLASE.trim().split("\n"))+"y la consola deberá mostrar:"+salidaEsperada(SAL_CLASE),
  req:["TypeScript no marca errores y la clase implementa <code>IEvento</code>.","Usa la declaración abreviada en el constructor.","<code>id</code> es de solo lectura; <code>entradasVendidas</code> es privada y empieza en 0; <code>destacado</code> vale <code>false</code> por defecto y <code>recinto</code> es opcional.","El laboratorio comprueba siete usos de la clase: debe aceptar los correctos y rechazar los incorrectos."],
  pista:"<code>constructor(public readonly id: number, public nombre: string, …, public destacado: boolean = false, public recinto?: string) {}</code>. Las entradas vendidas se declaran fuera del constructor: <code>private entradasVendidas = 0;</code> (apartados 4.4 a 4.7).",
  chk:chkTS({tipos:TIPOS_CLASE,ejecucion:EJEC_CLASE,casos:[{nombre:"Ejecución del código de prueba",espera:SAL_CLASE}],
    reglas:[R.usa(/\bimplements\s+IEvento\b/,"La clase implementa IEvento"),R.usa(/constructor\s*\(\s*public\b/,"Usa la declaración abreviada","el constructor no declara las propiedades con public"),R.usa(/private\s+entradasVendidas\s*(:\s*number\s*)?=\s*0/,"Las entradas vendidas son privadas y empiezan en 0")],
    ayuda:c=>/private\s+entradasVendidas/.test(c)&&/entradasVendidas\s*:\s*number\s*;/.test(c)&&/interface[\s\S]*entradasVendidas/.test(c)?"Si la interfaz exige <code>entradasVendidas</code>, la clase no puede hacerla privada: quítala de la interfaz.":""})},
 {id:"instancias",b:"instancias",tipo:"texto",t:"Tres eventos",alto:420,esq:ESQ_INST,ref:REF_INST,
  texto:"Crea con la clase los tres eventos de la tabla (identificadores 1, 2 y 3), cambia después el precio de la carrera a 15 € y muestra el nombre y el precio de cada uno:"+tablaInst+salidaEsperada(SAL_INST),
  req:["TypeScript no marca errores.","Se crean tres instancias con <code>new</code>.","El precio de la carrera se cambia después de crearla, sin afectar a los otros eventos."],
  pista:"La carrera no tiene recinto: no hace falta pasar los dos últimos argumentos. Para cambiar el precio: <code>carrera.precioEntrada = 15;</code> (apartado 4.3).",
  chk:chkTS({casos:[{nombre:"Ejecución del programa",espera:SAL_INST}],
    reglas:[{desc:"Crea tres instancias con new",test:c=>(c.match(/new\s+Evento\s*\(/g)||[]).length>=3,obt:"hay menos de tres «new Evento(»"},R.usa(/\.\s*precioEntrada\s*=\s*15\b/,"Cambia el precio con una asignación a la instancia")]})}
];
