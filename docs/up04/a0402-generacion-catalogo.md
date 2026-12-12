---

title: A04.02 · Generación dinámica del catálogo

---

## A04.02. Generación dinámica del catálogo

En esta actividad eliminaremos las tarjetas escritas directamente en el HTML y las generaremos dinámicamente desde TypeScript.

Cada evento se almacenará como un objeto y se transformará en una tarjeta mediante los métodos de creación y modificación del DOM.

Es la actividad de la **sesión 2** y pone en práctica el apartado 4. Antes de escribir el código en el proyecto, ensayaremos la construcción de la tarjeta en el **Laboratorio del DOM**, que comprueba cada instrucción al momento y genera un informe en PDF.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 2 · Crear y modificar elementos (apartado 4) |
| Criterios | CE03-c, CE03-d, CE06-b, CE06-d |
| Duración | 1,5 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vite, TypeScript, Git (Git Flow), DevTools y Laboratorio del DOM |
| Punto de partida | Proyecto de la A04.01 |
| Resultado | Catálogo generado dinámicamente a partir de un array de `IEvento` |
| Entrega | Informe PDF del laboratorio, en Aules |

### 2. Preparar el proyecto

Desde `develop`, inicia con Git Flow la funcionalidad `a04-02-generacion-catalogo`. Confirma los cambios al terminar cada paso que modifique el proyecto.

Inicia el servidor con `npm run dev` y comprueba que FestWeb continúa funcionando correctamente.

### 3. Vaciar el catálogo HTML

Abre `index.html` y localiza el contenedor del catálogo.

Elimina los elementos `<article>` que contiene. El resultado debe ser:

```html
<div id="catalogo" class="catalogo">
  <!-- Las tarjetas se generarán desde TypeScript -->
</div>
```

!!! importante "Contenido estático y dinámico"

    El HTML conservará la estructura general de FestWeb. TypeScript generará únicamente los elementos del catálogo que dependen de los datos.

Comprueba que la página sigue cargándose aunque el catálogo aparezca vacío.

### 4. Adaptar el modelo al catálogo

En la UP03, la interfaz `IEvento` describía los datos que necesitaba la clase `Evento` para gestionar reservas. Ahora la usaremos para otra cosa: describir **lo que muestra cada tarjeta del catálogo**. Sustituye el contenido de `src/domain/IEvento.ts`:

```ts
export type CategoriaEvento = "Música" | "Teatro" | "Deporte" | "Tecnología" | "Gastronomía";

export interface IEvento {
  id: number;
  nombre: string;
  categoria: string;
  localidad: string;
  fecha: string;
  imagen: string;
  textoAlternativo: string;
  destacado: boolean;
}
```

| Cambio { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Motivo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `imagen` y `textoAlternativo` | Cada tarjeta muestra una imagen con su texto alternativo. |
| `categoria: string` | El catálogo incluye categorías nuevas, como «Música electrónica». El tipo `CategoriaEvento` se conserva para la clase `Evento`. |
| Sin precio, aforo ni recinto | Las tarjetas todavía no los muestran. Volverán a la interfaz en la UP05, cuando el catálogo informe del precio y de las entradas disponibles. |

La clase `Evento` de la UP03 conserva todos sus datos y su comportamiento, pero ya no cumple esta interfaz. En `src/domain/Evento.ts`, quita `implements IEvento` de la declaración de la clase y deja la importación así:

```ts
import type { CategoriaEvento } from "./IEvento";
```

Ejecuta `npx tsc`: no debe mostrar errores. Confirma el cambio.

!!! nota "Una interfaz describe un uso"

    Una interfaz no tiene por qué describir todo lo que sabemos de un evento, sino lo que necesita una parte concreta del programa. Más adelante podrían convivir varias: una para el catálogo, otra para las reservas…

### 5. Importar el modelo y preparar los datos

Abre `src/main.ts` y borra el código de los pasos 6 a 10 de la A04.01: ya ha cumplido su función, sigue guardado en el historial del repositorio y declara constantes, como `catalogo`, `tarjeta` o `boton`, que vamos a necesitar ahora. Deja solo las importaciones y el mensaje de carga.

Importa la interfaz con `import type`, debajo de las importaciones que ya tiene:

```ts
import "./style.css";
import { nombreAplicacion } from "./configuracion";
import type { IEvento } from "./domain/IEvento";
```

Añade el listado de eventos:

```ts
const eventos: IEvento[] = [
  {
    id: 1,
    nombre: "Festival Mediterránea",
    categoria: "Música",
    localidad: "Gandia, Valencia",
    fecha: "14 de agosto de 2027",
    imagen: "/imagenes/mediterranea.svg",
    textoAlternativo: "Escenario del Festival Mediterránea",
    destacado: true,
  },
  {
    id: 2,
    nombre: "Medusa Festival",
    categoria: "Música electrónica",
    localidad: "Cullera, Valencia",
    fecha: "16 de agosto de 2027",
    imagen: "/imagenes/medusa.svg",
    textoAlternativo: "Escenario del Medusa Festival",
    destacado: false,
  },
  {
    id: 3,
    nombre: "Nits al Castell",
    categoria: "Teatro",
    localidad: "Xàtiva, Valencia",
    fecha: "21 de agosto de 2027",
    imagen: "/imagenes/teatro.svg",
    textoAlternativo: "Representación teatral al aire libre",
    destacado: false,
  },
];
```

TypeScript comprobará que todos los objetos cumplen la estructura definida por `IEvento`.

### 6. Seleccionar el catálogo

Localiza el contenedor en el que se insertarán las tarjetas:

```ts
const catalogo =
  document.querySelector<HTMLElement>("#catalogo");

if (catalogo === null) {
  throw new Error("No se ha encontrado el catálogo");
}
```

Lanzamos un error porque la aplicación no puede generar las tarjetas si el contenedor principal no existe.

### 7. Ensayar en el laboratorio del DOM

Antes de crear las tarjetas en tu proyecto, practica en el laboratorio. Trabaja sobre la página de FestWeb con el catálogo vacío y muestra qué ocurre con cada instrucción.

[Abrir el laboratorio en una pestaña nueva](../assets/up04/laboratorio-catalogo.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up04/laboratorio-catalogo.html"
        title="Laboratorio del DOM: generación del catálogo"
        style="width:100%;height:860px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

El laboratorio tiene cinco bloques, que coinciden con los apartados siguientes de la actividad:

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes escribir { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Crear la tarjeta | La creación del `<article>`, su clase, su identificador y la clase opcional. |
| 2. Imagen y textos | El dato de `primerEvento` que corresponde a cada elemento. |
| 3. Construir e insertar | Los argumentos de `append()` para montar la tarjeta e incorporarla al catálogo. |
| 4. Función y recorrido | El cuerpo de `crearTarjetaEvento()` y el recorrido del listado. |
| 5. Comprobaciones | Las expresiones que cuentan las tarjetas generadas. |

Funcionamiento:

1. Escribe tu respuesta en el hueco y pulsa **Probar** o la tecla **Intro**.
2. En los tres primeros bloques verás el HTML de la tarjeta **en memoria**, tal como queda tras cada instrucción.
3. Cuando la tarjeta se inserta en el catálogo, aparece en la página y en el árbol DOM.
4. La función del bloque 4 se corrige con una lista de pruebas automáticas. En el editor, ejecuta con **Ctrl + Intro**.
5. Tras dos intentos fallidos podrás pedir una pista.

!!! nota "TypeScript y JavaScript"

    El laboratorio ejecuta JavaScript. Verás los tipos de TypeScript en el código de cada reto, pero tú no debes escribirlos en los huecos. En tu proyecto sí los escribirás.

!!! importante "Un elemento creado no está en el documento"

    Fíjate en el momento exacto en que la tarjeta aparece en la página. Hasta entonces existe, puede modificarse y puede recibir hijos, pero el usuario no la ve.

Cuando termines, abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga el PDF:

`A04.02_Laboratorio_Nombre_Apellido.pdf`

Súbelo a la tarea correspondiente de Aules.

### 8. Crear la primera tarjeta

Ahora traslada a tu proyecto lo que has ensayado, en `main.ts`. Utiliza el primer evento del listado:

```ts
const primerEvento = eventos[0];
```

Crea el elemento principal:

```ts
const tarjeta = document.createElement("article");
```

Todas las tarjetas deben tener la clase `.evento`, que contiene sus estilos generales:

```ts
tarjeta.classList.add("evento");
```

Guarda también el identificador mediante un atributo `data-evento-id`:

```ts
tarjeta.dataset.eventoId =
  primerEvento.id.toString();
```

Si el evento está marcado como destacado, añade la clase `.destacado`:

```ts
if (primerEvento.destacado) {
  tarjeta.classList.add("destacado");
}
```

El resultado generado será equivalente a:

```html
<article
  class="evento destacado"
  data-evento-id="1"
>
</article>
```

Para un evento no destacado se generará:

```html
<article
  class="evento"
  data-evento-id="2"
>
</article>
```

| Clase { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Función { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `.evento` | Aplica la estructura y apariencia general de la tarjeta. |
| `.destacado` | Diferencia visualmente los eventos destacados. |

!!! importante "Una clase base y otra opcional"

    La clase `.evento` debe añadirse siempre. La clase `.destacado` solamente se añade cuando la propiedad `destacado` del objeto contiene `true`.

### 9. Crear la imagen y el contenido

Crea la imagen de la tarjeta:

```ts
const imagen = document.createElement("img");

imagen.src = /* TODO */;
imagen.alt = /* TODO */;
```

Crea el contenedor interior:

```ts
const contenido = document.createElement("div");

contenido.classList.add("evento__contenido");
```

Crea los elementos de información:

```ts
const categoria = document.createElement("p");

categoria.classList.add("evento__categoria");
categoria.textContent = /* TODO */;

const titulo = document.createElement("h3");

titulo.classList.add("evento__titulo");
titulo.textContent = /* TODO */;

const localidad = document.createElement("p");

localidad.classList.add("evento__localidad");
localidad.textContent = /* TODO */;

const fecha = document.createElement("p");

fecha.classList.add("evento__fecha");
fecha.textContent = /* TODO */;
```

Crea el botón:

```ts
const boton = document.createElement("button");

boton.classList.add("boton-inscripcion");
boton.type = "button";
boton.dataset.accion = "inscribir";
boton.textContent = /* TODO */;
```

El botón todavía no realizará ninguna acción. Los eventos se trabajarán en el siguiente apartado.

### 10. Construir e insertar la tarjeta

Añade los elementos informativos al contenedor interior:

```ts
contenido.append(
  categoria,
  titulo,
  localidad,
  fecha,
  boton
);
```

Añade la imagen y el contenido a la tarjeta:

```ts
tarjeta.append(imagen, contenido);
```

Incorpora la tarjeta al catálogo:

```ts
catalogo.append(tarjeta);
```

Comprueba desde DevTools que el nuevo `<article>` contiene la misma estructura que tenían las tarjetas originales.

### 11. Crear una función reutilizable

La creación de la tarjeta debe poder repetirse para cualquier evento.

Traslada el código anterior a una función:

```ts
function crearTarjetaEvento(
  evento: IEvento
): HTMLElement {
  const tarjeta = document.createElement("article");

  // TODO: configurar la tarjeta.

  // TODO: crear la imagen.

  // TODO: crear el contenedor interior.

  // TODO: crear los textos y el botón.

  // TODO: construir la estructura.

  return tarjeta;
}
```

La función:

- Recibe un objeto que cumple la interfaz `IEvento`.
- Crea y configura los elementos necesarios.
- Devuelve el `<article>` completo.
- No añade directamente la tarjeta al documento.

!!! pregunta "Separación de responsabilidades"

    ¿Por qué es preferible que la función devuelva la tarjeta en lugar de insertarla directamente en el catálogo?

Cuando la función esté preparada, elimina el código temporal utilizado para generar manualmente la primera tarjeta.

### 12. Generar todo el catálogo

Recorre el listado y crea una tarjeta para cada evento:

```ts
eventos.forEach((evento) => {
  const tarjetaEvento =
    crearTarjetaEvento(evento);

  catalogo.append(tarjetaEvento);
});
```

El resultado debe contener tres tarjetas generadas completamente desde TypeScript.

### 13. Estructura del proyecto

El repositorio debe quedar así:

```text
festweb/
├── public/
│   └── imagenes/
│       ├── logo-festweb.svg
│       ├── mediterranea.svg
│       ├── medusa.svg
│       └── teatro.svg
├── src/
│   ├── domain/
│   │   ├── IEvento.ts        ← datos del catálogo
│   │   ├── Evento.ts         ← clases de la UP03
│   │   ├── Ubicacion.ts
│   │   ├── Organizador.ts
│   │   └── Reserva.ts
│   ├── configuracion.ts
│   ├── main.ts               ← eventos, crearTarjetaEvento() y recorrido
│   └── style.css
├── index.html                ← catálogo vacío
├── package.json
└── tsconfig.json
```

### 14. Pruebas que debes realizar

Utiliza las herramientas de desarrollo para comprobar que:

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `npx tsc` | No muestra errores. |
| Ver el código fuente de la página (`Ctrl + U`) | El catálogo está vacío en el HTML. |
| Panel **Elementos** | El catálogo contiene tres `<article class="evento">`, cada uno con su `data-evento-id`; solo el primero tiene `.destacado`. |
| Imágenes | Tienen `src` y `alt`. |
| Botones | Tienen `type="button"` y `data-accion="inscribir"`. |
| Consola | No muestra errores. |

Ejecuta también estas comprobaciones en la consola:

```ts
console.log(
  "Tarjetas generadas:",
  document.querySelectorAll(".evento").length
);

console.log(
  "Eventos destacados:",
  document.querySelectorAll(".evento.destacado").length
);
```

El resultado esperado es:

```text
Tarjetas generadas: 3
Eventos destacados: 1
```

Añade un cuarto evento al array, recarga y comprueba que aparece su tarjeta sin tocar el HTML. Después quítalo.

### 15. Finalizar la funcionalidad

Con `git status` limpio, finaliza la funcionalidad con Git Flow y comprueba que se ha integrado en `develop`.

!!! tip "Para practicar más (opcional)"

    Escribe una función `crearElementoTexto(etiqueta: string, clase: string, texto: string): HTMLElement` que cree un elemento, le añada la clase y le asigne el texto. Úsala en `crearTarjetaEvento()` para la categoría, el título, la localidad y la fecha. ¿Cuántas líneas te ahorras?

### 16. Resultado esperado

Al finalizar la actividad:

- `IEvento` describe los datos del catálogo y la clase `Evento` de la UP03 sigue compilando sin implementarla.
- El HTML no contiene tarjetas: `main.ts` las genera a partir de un array de tres `IEvento`.
- `crearTarjetaEvento()` recibe un evento y devuelve su `<article>` completo, sin insertarlo.
- Los textos se asignan con `textContent`, el identificador con `dataset` y la clase `.destacado` solo cuando corresponde.
- La rama `feature/a04-02-generacion-catalogo` está integrada en `develop`.
- El informe del laboratorio está entregado en Aules.

### 17. Cierre de la actividad

Responde brevemente:

1. ¿Por qué hemos eliminado las tarjetas del HTML?
2. ¿Por qué hemos cambiado `IEvento` y qué ha pasado con la clase `Evento`?
3. ¿Cuándo aparece en el documento un elemento creado con `document.createElement()`?
4. ¿Para qué utilizamos `dataset.eventoId`?
5. ¿Qué responsabilidad tiene `crearTarjetaEvento()`? ¿Por qué no inserta la tarjeta?
6. ¿Por qué utilizamos `textContent` para mostrar los datos?
7. ¿Qué ventaja tiene generar las tarjetas desde una colección?
