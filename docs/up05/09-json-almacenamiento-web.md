---

title: UP05 · Funciones, colecciones, objetos y módulos · JSON y almacenamiento web

---

Las variables y objetos creados por una aplicación desaparecen cuando la página se recarga. Para conservar información entre ejecuciones podemos utilizar el almacenamiento del navegador. Como `localStorage` y `sessionStorage` únicamente almacenan cadenas, antes de guardar objetos o arrays debemos convertirlos a texto mediante JSON.

### 9.1. Formato JSON

JSON (*JavaScript Object Notation*) es un formato de texto para representar datos estructurados:

```json
{
  "id": 1,
  "nombre": "Festival Mediterránea",
  "categoria": "Música",
  "precioEntrada": 35
}
```

Un documento JSON puede contener cadenas, números, booleanos, `null`, arrays y objetos. No puede representar funciones, métodos, valores `undefined` ni referencias circulares.

### 9.2. Conversión con `stringify()` y `parse()`

`JSON.stringify()` convierte un valor de JavaScript en una cadena JSON, y `JSON.parse()` realiza la operación inversa:

```ts
const evento = { id: 1, nombre: "Festival Mediterránea", precioEntrada: 35 };

const eventoJSON = JSON.stringify(evento);
console.log(eventoJSON);   // {"id":1,"nombre":"Festival Mediterránea","precioEntrada":35}

const eventoRecuperado = JSON.parse(eventoJSON);
console.log(eventoRecuperado.nombre);
```

Para obtener un texto indentado y más legible podemos escribir `JSON.stringify(eventos, null, 2)`, donde `2` es el número de espacios.

`JSON.parse()` devuelve un valor de tipo `any`: TypeScript no puede saber qué estructura tendrán los datos recuperados. Por eso describiremos esa estructura con una interfaz:

```ts
interface EventoGuardado {
  id: number;
  nombre: string;
  categoria: string;
  precioEntrada: number;
  aforoTotal: number;
  entradasVendidas: number;
}
```

### 9.3. Clases y JSON

JSON guarda los datos de un objeto, pero no sus métodos. Al recuperar una instancia de `Evento` obtenemos un objeto literal, por lo que `eventoRecuperado.mostrarResumen()` produciría un error.

Además, `JSON.stringify()` guarda las propiedades con su nombre interno (`_precioEntrada`, `_entradasVendidas`) y no incluye los *getters*. Por eso conviene convertir cada instancia en un objeto `EventoGuardado` antes de guardarla y reconstruir la instancia al recuperarla:

```ts
const aEventoGuardado = (evento: Evento): EventoGuardado => ({
  id: evento.id,
  nombre: evento.nombre,
  categoria: evento.categoria,
  precioEntrada: evento.precioEntrada,
  aforoTotal: evento.aforoTotal,
  entradasVendidas: evento.entradasVendidas
});

const aEvento = (datos: EventoGuardado, ubicacion: Ubicacion): Evento =>
  new Evento(
    datos.id,
    datos.nombre,
    datos.categoria,
    datos.precioEntrada,
    datos.aforoTotal,
    ubicacion,
    datos.entradasVendidas
  );
```

Para simplificar, en este ejemplo la ubicación no se guarda y se proporciona al reconstruir el evento.

!!! warning "Las fechas tampoco se recuperan como `Date`"

    Al convertir un objeto `Date` a JSON se guarda como una cadena en formato ISO, por ejemplo `"2027-08-12T18:00:00.000Z"`. Al recuperarla obtenemos esa cadena, y debemos reconstruir la fecha con `new Date(cadena)` para volver a utilizar sus métodos.

### 9.4. Almacenamiento web

El navegador ofrece dos mecanismos de almacenamiento, que guardan parejas formadas por una clave y un valor de tipo cadena:

| Mecanismo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Duración { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `localStorage` { .table-cl-secundario .table-text-bold } | Conserva los datos aunque se cierre el navegador. |
| `sessionStorage` { .table-cl-secundario .table-text-bold } | Conserva los datos mientras permanece abierta la pestaña. Útil para filtros de búsqueda o el paso actual de un formulario. |

Ambos ofrecen los mismos métodos:

```ts
localStorage.setItem("festweb-tema", "oscuro");          // Guardar.

const tema = localStorage.getItem("festweb-tema");       // Recuperar: string o null.

if (tema !== null) {
  console.log(tema);
}

localStorage.removeItem("festweb-tema");                 // Eliminar una clave.
```

`localStorage.clear()` elimina **todas** las claves del origen (protocolo, dominio y puerto). Durante el desarrollo, en `localhost:5173`, borraría también los datos de otros proyectos que utilicen ese mismo puerto, por lo que es preferible eliminar las claves una a una.

Conviene utilizar claves con un prefijo propio para evitar conflictos: `festweb-eventos`, `festweb-preferencias`, `festweb-reservas`.

### 9.5. Guardar y recuperar una colección

Para guardar una colección la convertimos previamente a JSON:

```ts
const guardarEventos = (eventos: EventoGuardado[]): void => {
  localStorage.setItem("festweb-eventos", JSON.stringify(eventos));
};

guardarEventos(eventos.map(aEventoGuardado));
```

Al recuperarla debemos tener en cuenta dos situaciones: que la clave no exista (`getItem()` devuelve `null`) y que el contenido no sea JSON válido (`JSON.parse()` lanza un error). Controlamos la segunda mediante `try...catch`, para que unos datos dañados no detengan toda la aplicación:

```ts
const recuperarEventos = (): EventoGuardado[] => {
  const contenido = localStorage.getItem("festweb-eventos");

  if (contenido === null) {
    return [];
  }

  try {
    return JSON.parse(contenido) as EventoGuardado[];
  } catch (error) {
    console.error("No se han podido recuperar los eventos", error);
    return [];
  }
};
```

!!! warning "Una conversión de tipo no valida los datos"

    La expresión `as EventoGuardado[]` indica a TypeScript cómo queremos tratar el resultado, pero no comprueba durante la ejecución que los datos tengan realmente esa estructura. Los datos procedentes del almacenamiento, de formularios o de servidores deben validarse antes de utilizarse en una aplicación real.

### 9.6. Limitaciones y seguridad

Web Storage resulta adecuado para pequeñas cantidades de información, pero tiene limitaciones: solo almacena cadenas, su capacidad es limitada, sus operaciones son síncronas y la persona usuaria puede consultar, modificar o eliminar los datos.

!!! danger "No almacenar información sensible"

    No debemos guardar contraseñas, datos bancarios, tokens sensibles ni información personal confidencial en `localStorage` o `sessionStorage`. Cualquier código JavaScript que se ejecute en la página puede leerlos.

Podemos consultar y modificar el contenido almacenado desde las herramientas de desarrollo del navegador, en el apartado **Aplicación** (Chrome) o **Almacenamiento** (Firefox), dentro de `Local Storage` o `Session Storage`.

!!! pregunta "Comprueba tu comprensión"

    ¿Por qué no podemos guardar directamente un array de eventos en `localStorage`?

??? success "Posible respuesta"

    Porque `localStorage` únicamente almacena cadenas. Antes de guardar el array debemos convertirlo mediante `JSON.stringify()`.

    Al recuperarlo, utilizaremos `JSON.parse()` para volver a obtener una estructura de datos de JavaScript. Si los elementos procedían de una clase, también será necesario reconstruir sus instancias para recuperar sus métodos.
