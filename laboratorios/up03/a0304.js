/* ================= A03.04 · Modelo de objetos de FestWeb ================= */
const LAB={id:"A03.04",parte:"a0304",unidad:"UP03",titulo:"Laboratorio del modelo",subtitulo:"Modelo de objetos de FestWeb",KEY:"dwec-a0304-lab-v1",
  propias:[],cadena:[],bloqueFinal:"herencia",siguiente:"",ejemploLibre:'({ n: 1 }) === ({ n: 1 })'};

const EVENTO_DADO=`// Clase Evento (ya terminada): no la modifiques.
class Evento {
  private entradasVendidas = 0;
  private organizador?: Organizador;

  constructor(
    public readonly id: number,
    public nombre: string,
    public precioEntrada: number,
    public aforoTotal: number,
    public ubicacion: Ubicacion
  ) {}

  asignarOrganizador(organizador: Organizador): void {
    this.organizador = organizador;
  }

  get nombreOrganizador(): string {
    return this.organizador !== undefined ? this.organizador.nombre : "Sin organizador";
  }

  calcularDisponibles(): number {
    return this.aforoTotal - this.entradasVendidas;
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
}
`;
const ESQ_MOD=EVENTO_DADO+`
// 1. Clase Ubicacion: recinto y localidad.

// 2. Clase Organizador: nombre y correo.

// 3. Clase Reserva: código (solo lectura), evento, cantidad y si está confirmada (privada).
//    Métodos: confirmar(), cancelar() y calcularImporte().
`;
const REF_MOD=EVENTO_DADO+`
class Ubicacion {
  constructor(
    public recinto: string,
    public localidad: string
  ) {}
}

class Organizador {
  constructor(
    public nombre: string,
    public correo: string
  ) {}
}

class Reserva {
  private confirmada = false;

  constructor(
    public readonly codigo: string,
    public evento: Evento,
    public cantidad: number
  ) {}

  confirmar(): boolean {
    if (this.confirmada) {
      return false;
    }
    this.confirmada = this.evento.reservarEntradas(this.cantidad);
    return this.confirmada;
  }

  cancelar(): boolean {
    if (!this.confirmada) {
      return false;
    }
    this.evento.cancelarReserva(this.cantidad);
    this.confirmada = false;
    return true;
  }

  calcularImporte(): number {
    return this.cantidad * this.evento.precioEntrada;
  }
}
`;
const EJEC_MOD=`
const parc = new Ubicacion("Parc Central", "Tavernes de la Valldigna");
const productora = new Organizador("FestWeb Producciones", "info@festweb.test");
const festival = new Evento(1, "Festival Mediterránea", 35, 100, parc);
festival.asignarOrganizador(productora);
console.log(\`Evento creado: \${festival.nombre} (\${festival.ubicacion.recinto}, \${festival.ubicacion.localidad})\`);
console.log(\`Organiza: \${festival.nombreOrganizador}\`);
console.log(\`Entradas disponibles: \${festival.calcularDisponibles()}\`);
const r1 = new Reserva("R-001", festival, 20);
if (r1.confirmar()) {
  console.log(\`Reserva \${r1.codigo} confirmada: \${r1.cantidad} entradas, \${r1.calcularImporte()} €\`);
}
console.log(\`Entradas disponibles: \${festival.calcularDisponibles()}\`);
const r2 = new Reserva("R-002", festival, 90);
if (!r2.confirmar()) {
  console.log(\`No hay suficientes entradas para \${r2.codigo}\`);
}
if (r1.cancelar()) {
  console.log(\`Reserva \${r1.codigo} cancelada\`);
}
console.log(\`Entradas disponibles: \${festival.calcularDisponibles()}\`);
if (!r1.cancelar()) {
  console.log(\`No se puede cancelar \${r1.codigo}: no está confirmada\`);
}
parc.recinto = "Parc Central (zona norte)";
console.log(\`Recinto actualizado: \${festival.ubicacion.recinto}\`);
`;
const SAL_MOD=["Evento creado: Festival Mediterránea (Parc Central, Tavernes de la Valldigna)","Organiza: FestWeb Producciones","Entradas disponibles: 100",
 "Reserva R-001 confirmada: 20 entradas, 700 €","Entradas disponibles: 80","No hay suficientes entradas para R-002","Reserva R-001 cancelada","Entradas disponibles: 100",
 "No se puede cancelar R-001: no está confirmada","Recinto actualizado: Parc Central (zona norte)"];
const PREP='const u = new Ubicacion("Parc Central", "Tavernes");\nconst ev = new Evento(1, "Festival", 35, 100, u);';
const TIPOS_MOD=[
 {codigo:PREP+'\nconst r = new Reserva("R-1", ev, 2);\nconst ok: boolean = r.confirmar();',desc:"confirmar() devuelve un booleano"},
 {codigo:PREP+'\nconst r = new Reserva("R-1", ev, 2);\nconst importe: number = r.calcularImporte();',desc:"calcularImporte() devuelve un número"},
 {codigo:PREP+'\nconst r = new Reserva("R-1", ev, 2);\nr.codigo = "R-9";',desc:"El código de la reserva es de solo lectura",error:true},
 {codigo:PREP+'\nconst r = new Reserva("R-1", ev, 2);\nconsole.log(r.confirmada);',desc:"El estado de confirmación es privado",error:true},
 {codigo:PREP+'\nconst r = new Reserva("R-1", ev, "2");',desc:"La cantidad debe ser un número",error:true},
 {codigo:'const r = new Reserva("R-1", "Festival", 2);',desc:"La reserva exige un objeto Evento, no su nombre",error:true},
 {codigo:'const ev = new Evento(1, "Festival", 35, 100, "Parc Central");',desc:"El evento exige un objeto Ubicacion",error:true}
];

const BASE_HER=`class Evento {
  constructor(
    public nombre: string,
    public precioEntrada: number
  ) {}

  mostrarResumen(): string {
    return \`\${this.nombre}: \${this.precioEntrada} €\`;
  }
}
`;
const ESQ_HER=BASE_HER+`
// Clase EventoOnline: hereda de Evento, añade la plataforma y adapta mostrarResumen().

const festival = new Evento("Festival Mediterránea", 35);
const conferencia = new EventoOnline("Conferencia TypeScript", 10, "FestWeb Live");
console.log(festival.mostrarResumen());
console.log(conferencia.mostrarResumen());
`;
const REF_HER=BASE_HER+`
class EventoOnline extends Evento {
  constructor(
    nombre: string,
    precioEntrada: number,
    public plataforma: string
  ) {
    super(nombre, precioEntrada);
  }

  mostrarResumen(): string {
    return \`\${super.mostrarResumen()} · \${this.plataforma}\`;
  }
}

const festival = new Evento("Festival Mediterránea", 35);
const conferencia = new EventoOnline("Conferencia TypeScript", 10, "FestWeb Live");
console.log(festival.mostrarResumen());
console.log(conferencia.mostrarResumen());
`;
const SAL_HER=["Festival Mediterránea: 35 €","Conferencia TypeScript: 10 € · FestWeb Live"];
const TIPOS_HER=[
 {codigo:'const e: Evento = new EventoOnline("Charla", 0, "FestWeb Live");',desc:"Un EventoOnline es un Evento"},
 {codigo:'const o = new EventoOnline("Charla", 0, "FestWeb Live");\nconst p: string = o.plataforma;',desc:"La plataforma es un texto público"},
 {codigo:'const o = new EventoOnline("Charla", 0);',desc:"La plataforma es obligatoria",error:true},
 {codigo:'const e = new Evento("Festival", 35);\nconsole.log(e.plataforma);',desc:"Un Evento normal no tiene plataforma",error:true}
];

const BLOQUES=[
 {id:"relaciones",titulo:"1. Relaciones",intro:"Asociación, composición y herencia. (Apartados 6.4 y 6.5.)"},
 {id:"referencias",titulo:"2. Referencias",intro:"Qué ocurre al asignar o pasar un objeto. (Apartados 6.1 a 6.3.)"},
 {id:"modelo",titulo:"3. El modelo",intro:"Las clases <code>Ubicacion</code>, <code>Organizador</code> y <code>Reserva</code> de la A03.04, colaborando con la clase <code>Evento</code>. (Apartados 6.1 a 6.4 y 6.7.)"},
 {id:"herencia",titulo:"4. Herencia",intro:"Un tipo especial de evento que reutiliza todo lo de <code>Evento</code>. (Apartados 6.5 y 6.6.)"}
];

const RETOS=[
 {id:"rel",b:"relaciones",tipo:"clasificar",t:"¿Qué relación es?",
  req:["Elige el tipo de relación de cada caso (apartados 6.4 y 6.5)."],
  opciones:["Asociación","Composición","Herencia"],
  items:[["Un organizador gestiona varios eventos y existe aunque no tenga ninguno",0],["Un evento online <b>es un</b> evento con una plataforma",2],
         ["Cada evento tiene su propia ubicación, que se crea con él",1],["Un concierto <b>es un</b> evento con un cartel de artistas",2],
         ["Se asigna un organizador a un evento con <code>asignarOrganizador()</code>",0],["Una entrada forma parte de una reserva y desaparece con ella",1]],
  pista:"Herencia: «es un». Composición: «forma parte de» y no tiene sentido por separado. Asociación: colaboran, pero cada uno existe por su cuenta."},
 {id:"refs",b:"referencias",tipo:"test",t:"Referencias a objetos",
  texto:'Analiza este código:<span class="codigo" style="display:block;margin-top:6px"><span class="l">const parc = new Ubicacion("Parc Central", "Tavernes");</span><span class="l">const festival = new Evento(1, "Festival", 35, 100, parc);</span><span class="l">const jazz = new Evento(2, "Jazz", 20, 50, parc);</span><span class="l">const otra = parc;</span><span class="l">otra.localidad = "Cullera";</span></span>',
  req:["Responde a las cuatro preguntas (apartados 6.1 a 6.3)."],
  preguntas:[
   ["¿Qué vale <code>parc.localidad</code> al final?",["<code>\"Cullera\"</code>","<code>\"Tavernes\"</code>","Da un error"],0,
    "<code>otra</code> y <code>parc</code> son dos nombres para el mismo objeto: no se ha hecho ninguna copia."],
   ["¿Y <code>jazz.ubicacion.localidad</code>?",["<code>\"Cullera\"</code>","<code>\"Tavernes\"</code>","<code>undefined</code>"],0,
    "Los dos eventos guardan una referencia a la misma ubicación."],
   ["¿Cuántos objetos <code>Ubicacion</code> hay en memoria?",["Uno","Tres","Dos"],0,
    "Solo se ha usado <code>new Ubicacion</code> una vez."],
   ["Si cada evento debe tener su propia ubicación independiente, ¿qué hay que hacer?",["Crear una ubicación con <code>new</code> para cada evento.","Asignarla con <code>const otra = parc;</code>.","Declararla con <code>let</code>."],0,
    "Asignar un objeto copia la referencia, no el objeto."]
  ]},
 {id:"modelo",b:"modelo",tipo:"texto",t:"Ubicación, organizador y reserva",alto:560,esq:ESQ_MOD,ref:REF_MOD,
  texto:"La clase <code>Evento</code> ya está escrita. Añade debajo las clases <code>Ubicacion</code> (<code>recinto</code> y <code>localidad</code>), <code>Organizador</code> (<code>nombre</code> y <code>correo</code>) y <code>Reserva</code>: <code>codigo</code> de solo lectura, <code>evento</code>, <code>cantidad</code> y una propiedad privada <code>confirmada</code> que empieza en <code>false</code>. <code>confirmar()</code> reserva las entradas en el evento y devuelve si lo ha conseguido (una reserva ya confirmada no se vuelve a confirmar); <code>cancelar()</code> solo funciona si está confirmada; <code>calcularImporte()</code> devuelve cantidad × precio del evento. El laboratorio ejecutará la secuencia de la actividad, y la consola deberá mostrar:"+salidaEsperada(SAL_MOD),
  req:["TypeScript no marca errores.","La secuencia de operaciones produce exactamente la salida esperada.","La reserva delega en el evento: no modifica sus entradas vendidas directamente.","El laboratorio comprueba siete usos de las clases con TypeScript."],
  pista:"En <code>confirmar()</code>: <code>this.confirmada = this.evento.reservarEntradas(this.cantidad);</code>. La última línea demuestra que el evento guarda una referencia a la ubicación, no una copia (apartados 6.1 a 6.3).",
  chk:chkTS({tipos:TIPOS_MOD,ejecucion:EJEC_MOD,casos:[{nombre:"Secuencia de operaciones",espera:SAL_MOD}],
    reglas:[R.usa(/class\s+Ubicacion\b/,"Clase Ubicacion"),R.usa(/class\s+Organizador\b/,"Clase Organizador"),R.usa(/class\s+Reserva\b/,"Clase Reserva"),
      R.usa(/this\.evento\.reservarEntradas\s*\(/,"La reserva usa reservarEntradas() del evento","la reserva no llama a this.evento.reservarEntradas()")],
    ayuda:(c,f,e)=>{const t=e[0]&&e[0].r.salida.map(x=>x.txt).join("|")||"";
      if(/Reserva R-001 cancelada.*Reserva R-001 cancelada/.test(t)||!/no está confirmada/.test(t)&&/cancelada/.test(t))return "Después de cancelar, la reserva deja de estar confirmada: no se puede volver a cancelar.";
      if(/Entradas disponibles: 80\|.*Entradas disponibles: 80/.test(t))return "Al cancelar la reserva, hay que devolver las entradas al evento con <code>cancelarReserva()</code>.";
      return "";}})},
 {id:"herencia",b:"herencia",tipo:"texto",t:"EventoOnline",alto:420,esq:ESQ_HER,ref:REF_HER,
  texto:"Escribe la clase <code>EventoOnline</code>: hereda de <code>Evento</code>, añade la propiedad pública <code>plataforma</code> y adapta <code>mostrarResumen()</code> para que añada la plataforma al resumen de la clase base. La consola debe mostrar:"+salidaEsperada(SAL_HER),
  req:["TypeScript no marca errores.","La salida coincide con la esperada.","La clase usa <code>extends</code>, llama a <code>super(…)</code> en el constructor y reutiliza <code>super.mostrarResumen()</code> en lugar de repetir el texto.","El laboratorio comprueba cuatro usos de la clase con TypeScript."],
  pista:"<code>constructor(nombre: string, precioEntrada: number, public plataforma: string) { super(nombre, precioEntrada); }</code>. En el método: <code>return `${super.mostrarResumen()} · ${this.plataforma}`;</code> (apartados 6.5 y 6.6).",
  chk:chkTS({tipos:TIPOS_HER,casos:[{nombre:"Ejecución del programa",espera:SAL_HER}],
    reglas:[R.usa(/class\s+EventoOnline\s+extends\s+Evento\b/,"EventoOnline extiende Evento"),R.usa(/super\s*\(/,"Llama a super() en el constructor"),R.usa(/super\.mostrarResumen\s*\(/,"Reutiliza super.mostrarResumen()","el resumen se repite en lugar de reutilizar el de Evento")]})}
];
