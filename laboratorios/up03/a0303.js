/* ================= A03.03 · Comportamiento y reservas ================= */
const LAB={id:"A03.03",parte:"a0303",unidad:"UP03",titulo:"Laboratorio de métodos",subtitulo:"Comportamiento y reservas",KEY:"dwec-a0303-lab-v1",
  propias:[],cadena:[],bloqueFinal:"reservas",siguiente:"A03.04",ejemploLibre:'Math.max(0, 100 - 120)'};

const CLASE_GET=`class Evento {
  private entradasVendidas = 0;
  constructor(private _precioEntrada: number, public aforoTotal: number) {}
  get vendidas(): number { return this.entradasVendidas; }
  get precioEntrada(): number { return this._precioEntrada; }
  set precioEntrada(precio: number) { if (precio >= 0) this._precioEntrada = precio; }
  calcularDisponibles(): number { return this.aforoTotal - this.entradasVendidas; }
}
const ev = new Evento(35, 100);`;

const ESQ_RES=`class Evento {
  private entradasVendidas = 0;

  constructor(
    public readonly id: number,
    public nombre: string,
    private _precioEntrada: number,
    public aforoTotal: number
  ) {}

  // Añade aquí los métodos.
}
`;
const REF_RES=`class Evento {
  private entradasVendidas = 0;

  constructor(
    public readonly id: number,
    public nombre: string,
    private _precioEntrada: number,
    public aforoTotal: number
  ) {}

  calcularDisponibles(): number {
    return this.aforoTotal - this.entradasVendidas;
  }

  estaAgotado(): boolean {
    return this.calcularDisponibles() === 0;
  }

  reservarEntradas(cantidad: number): boolean {
    if (cantidad <= 0 || cantidad > this.calcularDisponibles()) {
      return false;
    }
    this.entradasVendidas += cantidad;
    return true;
  }

  cancelarReserva(cantidad: number): boolean {
    if (cantidad <= 0 || cantidad > this.entradasVendidas) {
      return false;
    }
    this.entradasVendidas -= cantidad;
    return true;
  }

  calcularImporte(cantidad: number): number {
    return cantidad * this._precioEntrada;
  }

  get vendidas(): number {
    return this.entradasVendidas;
  }

  get precioEntrada(): number {
    return this._precioEntrada;
  }

  set precioEntrada(nuevoPrecio: number) {
    if (nuevoPrecio >= 0) {
      this._precioEntrada = nuevoPrecio;
    }
  }
}
`;
const EJEC_RES=`
const ev = new Evento(1, "Festival Mediterránea", 35, 100);
console.log(\`Reservar 20: \${ev.reservarEntradas(20)}\`);
console.log(\`Reservar 0: \${ev.reservarEntradas(0)}\`);
console.log(\`Reservar 90: \${ev.reservarEntradas(90)}\`);
console.log(\`Cancelar 5: \${ev.cancelarReserva(5)}\`);
console.log(\`Cancelar 50: \${ev.cancelarReserva(50)}\`);
console.log(\`Cancelar -3: \${ev.cancelarReserva(-3)}\`);
console.log(\`Vendidas: \${ev.vendidas} · Disponibles: \${ev.calcularDisponibles()} · Agotado: \${ev.estaAgotado()}\`);
ev.precioEntrada = 25;
console.log(\`Precio tras cambiarlo a 25: \${ev.precioEntrada}\`);
ev.precioEntrada = -10;
console.log(\`Precio tras cambiarlo a -10: \${ev.precioEntrada}\`);
console.log(\`Importe de 4 entradas: \${ev.calcularImporte(4)}\`);
console.log(\`Reservar 85: \${ev.reservarEntradas(85)} · Agotado: \${ev.estaAgotado()}\`);
`;
const SAL_RES=["Reservar 20: true","Reservar 0: false","Reservar 90: false","Cancelar 5: true","Cancelar 50: false","Cancelar -3: false",
 "Vendidas: 15 · Disponibles: 85 · Agotado: false","Precio tras cambiarlo a 25: 25","Precio tras cambiarlo a -10: 25","Importe de 4 entradas: 100","Reservar 85: true · Agotado: true"];
const NUEVO_EV='new Evento(1, "Festival Mediterránea", 35, 100)';
const TIPOS_RES=[
 {codigo:"const e = "+NUEVO_EV+";\nconst hecho: boolean = e.reservarEntradas(2);",desc:"reservarEntradas() devuelve un booleano"},
 {codigo:"const e = "+NUEVO_EV+";\nconst n: number = e.vendidas;",desc:"Las vendidas se consultan con get, sin paréntesis"},
 {codigo:"const e = "+NUEVO_EV+";\ne.vendidas = 3;",desc:"Las vendidas no se pueden asignar desde fuera",error:true},
 {codigo:"const e = "+NUEVO_EV+";\ne.entradasVendidas = 3;",desc:"entradasVendidas sigue siendo privada",error:true},
 {codigo:"const e = "+NUEVO_EV+";\ne.calcularImporte(\"4\");",desc:"calcularImporte() exige un número",error:true},
 {codigo:"const e = "+NUEVO_EV+";\nconst a: boolean = e.estaAgotado();",desc:"estaAgotado() devuelve un booleano"}
];

const BLOQUES=[
 {id:"metodos",titulo:"1. Métodos y this",intro:"Cómo se declaran y se usan los métodos. (Apartados 5.1 a 5.4.)"},
 {id:"accesores",titulo:"2. get y set",intro:"Propiedades calculadas y asignaciones controladas, comprobadas con TypeScript. (Apartados 5.6 y 5.7.)"},
 {id:"reservas",titulo:"3. Las reservas",intro:"El comportamiento de la clase <code>Evento</code> de la A03.03. El laboratorio ejecuta con tu clase la secuencia de operaciones de la actividad. (Apartados 5.3 a 5.8.)"}
];

const RETOS=[
 {id:"met",b:"metodos",tipo:"test",t:"Métodos",
  req:["Responde a las cinco preguntas (apartados 5.1 a 5.5)."],
  preguntas:[
   ["Dentro de un método, ¿a qué se refiere <code>this</code>?",["A la instancia sobre la que se ha llamado al método.","A la clase.","Al primer parámetro."],0,
    "Por eso <code>festival.mostrarResumen()</code> y <code>conferencia.mostrarResumen()</code> devuelven textos distintos."],
   ["¿Qué indica <code>venderEntradas(cantidad: number): void</code>?",["Que recibe un número y no devuelve ningún valor.","Que no recibe nada.","Que devuelve <code>undefined</code> o un número."],0,
    "<code>void</code> se usa en los métodos que solo realizan una operación."],
   ["¿Por qué <code>reservarEntradas()</code> devuelve un booleano en lugar de <code>void</code>?",["Para que quien lo llama sepa si la reserva se ha hecho o se ha rechazado.","Porque todos los métodos deben devolver algo.","Para poder usarlo con <code>get</code>."],0,
    "Con ese valor, el programa puede mostrar «Reserva confirmada» o «No hay suficientes entradas»."],
   ["¿Qué ventaja tiene que <code>entradasVendidas</code> sea privada?",["Solo se puede cambiar mediante los métodos de la clase, que validan cada operación.","Ocupa menos memoria.","Se puede leer más rápido."],0,
    "Es la encapsulación: nadie puede asignar <code>-500</code> desde fuera."],
   ["¿Qué método debería encargarse de comprobar si quedan entradas?",["Un método de la clase <code>Evento</code>, porque los datos son suyos.","Cada parte del programa que venda entradas.","Una variable global."],0,
    "Si la lógica está en la clase, se escribe una vez y se usa en todas partes (apartado 5.8)."]
  ]},
 {id:"accesos",b:"accesores",tipo:"clasificar",t:"¿Cómo se usan get y set?",
  texto:'Con esta clase:<span class="codigo" style="display:block;margin-top:6px">'+CLASE_GET.split("\n").map(l=>'<span class="l">'+esc(l)+'</span>').join("")+'</span>',
  req:["Indica si TypeScript acepta cada instrucción (apartados 5.6 y 5.7)."],
  opciones:["Lo acepta","Error de compilación"],
  items:[["<code>console.log(ev.vendidas);</code>",0],["<code>ev.vendidas();</code>",1],["<code>ev.vendidas = 5;</code>",1],["<code>ev.precioEntrada = 40;</code>",0],
         ["<code>ev.precioEntrada(40);</code>",1],["<code>const d: number = ev.calcularDisponibles;</code>",1],["<code>const d: number = ev.calcularDisponibles();</code>",0],["<code>ev.precioEntrada = \"40\";</code>",1]],
  pista:"<code>get</code> y <code>set</code> se usan como propiedades: sin paréntesis. Si solo hay <code>get</code>, la propiedad es de solo lectura. Los métodos normales sí necesitan paréntesis."},
 {id:"setter",b:"accesores",tipo:"test",t:"Asignaciones controladas",
  req:["Responde a las dos preguntas (apartado 5.7)."],
  preguntas:[
   ["Con el <code>set</code> de la clase anterior, ¿qué vale <code>ev.precioEntrada</code> tras <code>ev.precioEntrada = -10;</code>?",["El precio anterior: el <code>set</code> descarta los valores negativos.","-10","<code>undefined</code>"],0,
    "El <code>set</code> decide si acepta el valor. TypeScript no lo impide (es un número), pero la clase sí."],
   ["¿Por qué la propiedad interna se llama <code>_precioEntrada</code>?",["Porque <code>precioEntrada</code> ya es el nombre del <code>get</code> y el <code>set</code>.","Porque es obligatorio empezar por guion bajo las propiedades privadas.","Para que sea más rápida."],0,
    "Es una convención: el guion bajo indica que es el dato interno que hay detrás del accesor."]
  ]},
 {id:"reservas",b:"reservas",tipo:"texto",t:"Reservas controladas",alto:520,esq:ESQ_RES,ref:REF_RES,
  texto:"Añade a la clase los métodos <code>calcularDisponibles()</code>, <code>estaAgotado()</code>, <code>reservarEntradas(cantidad)</code>, <code>cancelarReserva(cantidad)</code> y <code>calcularImporte(cantidad)</code>, un <code>get vendidas</code> y un <code>get</code>/<code>set precioEntrada</code> que rechace los precios negativos. Reservar y cancelar devuelven <code>true</code> o <code>false</code>: solo se aceptan cantidades positivas, no se reserva más de lo disponible ni se cancela más de lo vendido. El laboratorio ejecutará la secuencia de la actividad y la consola deberá mostrar:"+salidaEsperada(SAL_RES),
  req:["TypeScript no marca errores.","La secuencia de operaciones produce exactamente la salida esperada.","<code>entradasVendidas</code> sigue siendo privada y solo cambia dentro de los métodos.","El laboratorio comprueba seis usos de la clase con TypeScript."],
  pista:"<code>estaAgotado()</code> puede reutilizar <code>this.calcularDisponibles()</code>. En <code>reservarEntradas()</code>, comprueba primero los casos no válidos y devuelve <code>false</code>; si no, actualiza y devuelve <code>true</code> (apartados 5.3 a 5.7).",
  chk:chkTS({tipos:TIPOS_RES,ejecucion:EJEC_RES,casos:[{nombre:"Secuencia de operaciones",espera:SAL_RES}],
    reglas:[R.usa(/\bget\s+vendidas\s*\(/,"Tiene un get vendidas"),R.usa(/\bset\s+precioEntrada\s*\(/,"Tiene un set precioEntrada"),R.usa(/private\s+entradasVendidas/,"entradasVendidas es privada")],
    ayuda:(c,f,e)=>{const t=e[0]&&e[0].r.salida.map(x=>x.txt).join("|")||"";
      if(/Reservar 0: true/.test(t))return "Una reserva de 0 entradas no tiene sentido: rechaza las cantidades que no sean positivas.";
      if(/Reservar 90: true/.test(t))return "Quedan 80 entradas: no se pueden reservar 90.";
      if(/Cancelar 50: true/.test(t))return "Solo hay 15 vendidas: no se pueden cancelar 50.";
      if(/-10: -10/.test(t))return "El <code>set</code> debe ignorar los precios negativos.";
      return "";}})}
];
