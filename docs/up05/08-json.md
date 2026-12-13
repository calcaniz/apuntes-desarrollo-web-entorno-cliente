---

title: UP05 · Funciones, colecciones, objetos y módulos · JSON

---

!!! abstract "Sesión 3 · Persistencia"

    **Apartados:** 8. JSON · 9. Almacenamiento web

    **Al terminar la sesión serás capaz de:**

    - Convertir objetos y arrays en texto JSON y recuperarlos.
    - Explicar qué se pierde al convertir a JSON una instancia de una clase y cómo reconstruirla.
    - Validar los datos recuperados antes de utilizarlos.
    - Guardar, recuperar y eliminar información con `localStorage` y `sessionStorage`.
    - Evitar que unos datos ausentes o dañados detengan la aplicación.
    - Guardar automáticamente el estado de un componente cuando cambia, con `watch()`.

    **Actividad de la sesión:** A05.03. Favoritos y datos guardados.

Todo lo que crea un programa (variables, arrays, objetos) vive en la memoria y **desaparece al recargar la página**. Si una persona marca un evento como favorito en FestWeb o da de alta un evento nuevo, al recargar lo perderá. Para conservar los datos hay que guardarlos fuera del programa: en el navegador, en un archivo o en un servidor. En todos los casos, los datos viajan **como texto**, y el formato de texto más utilizado para ello es JSON.

### 8.1. El formato JSON

**JSON** (*JavaScript Object Notation*) es un formato de texto para representar datos estructurados. Su sintaxis procede de los objetos y arrays de JavaScript, pero es más estricta:

```json
{
  "id": 3,
  "nombre": "Nits al Castell",
  "categoria": "Teatro",
  "precioEntrada": 0,
  "destacado": false,
  "etiquetas": ["aire libre", "familiar"],
  "ubicacion": { "localidad": "Xàtiva", "provincia": "Valencia" },
  "observaciones": null
}
```

| En JSON se puede escribir { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | En JSON no se puede escribir { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Cadenas, **siempre con comillas dobles**. | Comillas simples ni plantillas de texto. |
| Números, `true`, `false` y `null`. | `undefined`, `NaN` ni `Infinity`. |
| Arrays y objetos, anidados. | Funciones ni métodos. |
| Nombres de propiedad entre comillas dobles. | Comentarios ni comas después del último elemento. |

JSON no es exclusivo de JavaScript: lo leen y escriben prácticamente todos los lenguajes. Por eso es el formato habitual para intercambiar datos con un servidor, como veremos en una unidad posterior.

### 8.2. De objeto a texto y de texto a objeto

El objeto predefinido `JSON` tiene dos métodos:

- `JSON.stringify(valor)` convierte un valor de JavaScript en una cadena JSON.
- `JSON.parse(texto)` convierte una cadena JSON en un valor de JavaScript.

```ts
const favorito = { id: 3, nombre: "Nits al Castell", precioEntrada: 0 };

const texto = JSON.stringify(favorito);
// '{"id":3,"nombre":"Nits al Castell","precioEntrada":0}'

const recuperado = JSON.parse(texto);
recuperado.nombre;          // "Nits al Castell"
recuperado === favorito;    // false: es un objeto nuevo con los mismos datos.
```

Para obtener un texto indentado y legible, por ejemplo al descargar un archivo, se indican los espacios de sangría como tercer argumento: `JSON.stringify(eventos, null, 2)`.

`JSON.parse()` lanza un error si el texto no es JSON válido:

```ts
JSON.parse("{ nombre: 'Medusa' }");   // SyntaxError: faltan las comillas dobles.
JSON.parse("");                       // SyntaxError: texto vacío.
```

### 8.3. Lo que se pierde por el camino

`JSON.stringify()` solo conserva lo que JSON sabe representar. El resto se pierde o se transforma **sin avisar**:

```ts
const datos = {
  nombre: "Medusa Festival",
  observaciones: undefined,            // Se omite.
  fecha: new Date(2027, 7, 16),        // Se convierte en una cadena ISO.
  calcular: () => 42                   // Se omite.
};

JSON.stringify(datos);
// '{"nombre":"Medusa Festival","fecha":"2027-08-15T22:00:00.000Z"}'
```

La fecha se guarda como texto en UTC (por eso aparece el día 15 a las 22:00 si estamos en el horario de verano de España). Al recuperarla obtenemos una **cadena**, no un `Date`: hay que reconstruirla con `new Date(texto)`. Es una razón más para guardar las fechas de FestWeb como `"AAAA-MM-DD"` (apartado 2.4): un texto que JSON conserva tal cual.

### 8.4. Clases y JSON

En la UP03 modelamos los eventos con clases. Una instancia tiene **datos** (sus propiedades) y **comportamiento** (sus métodos). Veamos qué ocurre con ambos al pasar por JSON, con una versión reducida de la clase:

```ts
class Evento {
  constructor(
    public readonly id: number,
    public nombre: string,
    public aforoTotal: number,
    private _entradasVendidas: number = 0
  ) {}

  get entradasVendidas(): number {
    return this._entradasVendidas;
  }

  vender(cantidad: number): boolean {
    if (this._entradasVendidas + cantidad > this.aforoTotal) {
      return false;
    }

    this._entradasVendidas += cantidad;
    return true;
  }
}

const medusa = new Evento(2, "Medusa Festival", 12000, 11970);
const texto = JSON.stringify(medusa);
// '{"id":2,"nombre":"Medusa Festival","aforoTotal":12000,"_entradasVendidas":11970}'
```

Observamos tres cosas:

1. Se guardan las propiedades, **incluida la privada**, con su nombre interno `_entradasVendidas`. `private` solo existe para TypeScript; en el objeto real, la propiedad está ahí.
2. El *getter* `entradasVendidas` no se guarda: no es una propiedad, sino un método disfrazado.
3. Al recuperar el texto obtenemos un **objeto literal**, no una instancia de `Evento`:

```ts
const recuperado = JSON.parse(texto);

recuperado instanceof Evento;   // false
recuperado.vender(10);          // TypeError: recuperado.vender is not a function
```

JSON guarda los datos, pero no la clase a la que pertenecían. Para recuperar el comportamiento hay que **reconstruir** la instancia con `new`, a partir de los datos guardados. Lo más limpio es describir esos datos con una interfaz y escribir dos funciones de conversión:

```ts
interface EventoGuardado {
  id: number;
  nombre: string;
  aforoTotal: number;
  entradasVendidas: number;
}

const aDatos = (evento: Evento): EventoGuardado => ({
  id: evento.id,
  nombre: evento.nombre,
  aforoTotal: evento.aforoTotal,
  entradasVendidas: evento.entradasVendidas
});

const aEvento = (datos: EventoGuardado): Evento =>
  new Evento(datos.id, datos.nombre, datos.aforoTotal, datos.entradasVendidas);
```

Con `aDatos()` decidimos qué se guarda y con qué nombre; con `aEvento()` volvemos a tener un objeto con sus métodos. En el proyecto de FestWeb de esta unidad los eventos ya son datos que cumplen la interfaz `IEvento`, sin métodos, así que pueden guardarse y recuperarse directamente.

### 8.5. Validar los datos recuperados

`JSON.parse()` devuelve un valor de tipo `any`: TypeScript no puede saber qué contendrá el texto, así que deja de comprobar los tipos. Es tentador escribir:

```ts
const eventos = JSON.parse(texto) as IEvento[];
```

Pero `as` **no comprueba nada**: solo le dice a TypeScript «confía en mí». Si el texto contiene otra cosa (datos de una versión anterior de la aplicación, un valor editado a mano, un error), el programa fallará más adelante, en un lugar difícil de relacionar con la causa.

La forma segura es tratar el resultado como `unknown` («no sé qué es») y **comprobarlo** antes de usarlo. Una función que comprueba si un valor cumple un tipo puede declararse como **predicado de tipo** con `dato is IEvento`: si devuelve `true`, TypeScript sabrá a partir de ahí que el valor es un `IEvento`.

```ts
const esEventoValido = (dato: unknown): dato is IEvento => {
  if (typeof dato !== "object" || dato === null) {
    return false;
  }

  const e = dato as Record<string, unknown>;

  return (
    typeof e.id === "number" &&
    typeof e.nombre === "string" &&
    typeof e.categoria === "string" &&
    typeof e.fecha === "string" &&
    typeof e.precioEntrada === "number" &&
    typeof e.aforoTotal === "number" &&
    typeof e.entradasVendidas === "number"
  );
};
```

`Record<string, unknown>` describe «un objeto con propiedades de cualquier nombre y valor desconocido»: nos permite leer `e.id` y comprobar su tipo. Para no alargar el ejemplo comprobamos las propiedades principales; en una aplicación real se comprobarían todas.

Con el predicado, recuperar un array de eventos válidos es una combinación de lo que ya sabemos:

```ts
const leerEventos = (texto: string): IEvento[] => {
  const datos: unknown = JSON.parse(texto);

  if (!Array.isArray(datos)) {
    return [];
  }

  return datos.filter(esEventoValido);
};
```

`Array.isArray()` comprueba si un valor es un array, y `filter()` con el predicado descarta los elementos que no son eventos. Fíjate en que `esEventoValido` se envía **sin paréntesis**: es un callback.

!!! example "Práctica guiada · JSON en la consola"

    1. Ejecuta `JSON.stringify({ nombre: "Medusa", precio: 49.9, fecha: new Date(), extra: undefined })`. ¿Qué propiedades aparecen y cómo se ha guardado la fecha?
    2. Guarda el texto anterior en una constante, recupéralo con `JSON.parse()` y comprueba con `typeof` el tipo de la propiedad `fecha`.
    3. Escribe `JSON.parse("{'nombre': 'Medusa'}")` y lee el error. Corrige el texto para que sea JSON válido.
    4. Copia en la consola la clase `Evento` del apartado 8.4 **sin los tipos ni los modificadores** (`public`, `private`, `readonly`): tendrás que asignar las propiedades en el constructor con `this.id = id;`, etc. Crea una instancia, conviértela a JSON, recupérala e intenta llamar a `vender(1)` sobre el objeto recuperado.
    5. Ejecuta `Array.isArray(JSON.parse("[1, 2]"))` y `Array.isArray(JSON.parse('{"a": 1}'))`.
