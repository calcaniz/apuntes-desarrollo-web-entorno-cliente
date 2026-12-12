---

title: A04.01 · Radiografía de FestWeb

---

## A04.01. Radiografía de FestWeb

En esta actividad incorporaremos al repositorio una nueva página de FestWeb, preparada para trabajar con el DOM, y utilizaremos el BOM y el DOM para inspeccionarla y seleccionar sus elementos.

Es la actividad de la **sesión 1** y pone en práctica los apartados 2 y 3. Se realizará mediante **programación guiada** durante la sesión síncrona.

Antes de escribir el código en el proyecto, ensayaremos los selectores en el **Laboratorio del DOM**, que comprueba cada respuesta al momento y genera un informe en PDF.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 1 · El navegador y el DOM (apartados 2 y 3) |
| Criterios | CE03-b, CE03-c, CE06-a, CE06-b, CE06-c |
| Duración | 1,5 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vite, TypeScript, Git (Git Flow), DevTools y Laboratorio del DOM |
| Punto de partida | Repositorio de FestWeb con la versión `v0.3.0` |
| Resultado | Nueva página de FestWeb y selección de sus elementos desde `main.ts` |
| Entrega | Informe PDF del laboratorio, en Aules |

### 2. Preparar el proyecto

Desde `develop`, con `git status` limpio, inicia con Git Flow la funcionalidad `a04-01-radiografia-festweb`. Confirma los cambios al terminar cada paso que modifique el proyecto.

### 3. Incorporar la nueva página de FestWeb

La página de la UP01 no tiene los identificadores ni los atributos que necesitamos para trabajar con el DOM. La sustituiremos por una versión preparada para esta unidad:

[Descargar la página de FestWeb para la UP04](../recursos/esquema-festweb-a0401.zip){ .md-button .md-button--primary download }

Descomprime el archivo. Dentro encontrarás esta estructura:

```text
esquema-festweb-a0401/
├── public/
│   └── imagenes/
├── src/
│   └── style.css
└── index.html
```

1. Sustituye `index.html` y `src/style.css` del proyecto por los del archivo descargado.
2. Copia la carpeta `public` en la raíz del proyecto. Lo que está en `public` se sirve tal cual: `public/imagenes/medusa.svg` se pide como `/imagenes/medusa.svg`.
3. Las imágenes de la UP01 ya no se usan: bórralas con `git rm -r src/assets`.
4. El código de prueba de la UP03 ya ha cumplido su función: las clases siguen en `src/domain`. Deja `src/main.ts` así:

    ```ts
    import "./style.css";
    import { nombreAplicacion } from "./configuracion";

    console.log(`${nombreAplicacion} se ha cargado`);
    ```

5. Comprueba que el nuevo `index.html` carga `/src/main.ts` y arranca el servidor:

    ```bash
    npm run dev
    ```

Antes de continuar, comprueba que:

- FestWeb se muestra con su nueva cabecera y las tres tarjetas del catálogo.
- Las imágenes se cargan y los estilos se aplican.
- La consola muestra «FestWeb se ha cargado» y ningún error.

Confirma el cambio, por ejemplo con el mensaje «Incorporar la página de FestWeb para la UP04».

!!! importante "No modificar todavía el HTML"

    La página contiene los identificadores, clases y atributos que usaremos durante la unidad. En esta actividad aprenderemos a localizar sus elementos sin modificar su estructura.

### 4. Analizar la estructura HTML

Abre las herramientas de desarrollo y accede al panel **Elementos**.

Localiza visualmente:

- La cabecera.
- El logotipo.
- La barra de navegación.
- El contenedor principal.
- El catálogo de eventos.
- Las tarjetas de evento.
- Los botones de inscripción.
- El pie de página.

Para cada elemento, identifica qué selector permitiría localizarlo:

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Selector posible { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Cabecera |  |
| Navegación |  |
| Catálogo |  |
| Primera tarjeta |  |
| Botones de inscripción |  |
| Pie de página |  |

### 5. Ensayar en el laboratorio del DOM

Antes de completar el código en tu proyecto, practica en el laboratorio. Trabaja sobre la misma página de FestWeb y te indica al momento qué devuelve cada instrucción.

[Abrir el laboratorio en una pestaña nueva](../assets/up04/laboratorio-dom.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up04/laboratorio-dom.html"
        title="Laboratorio del DOM"
        style="width:100%;height:860px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

El laboratorio tiene cinco bloques, que coinciden con los apartados siguientes de la actividad:

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes escribir { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. BOM | La expresión que devuelve cada dato del navegador. |
| 2. Elementos únicos | El selector de `querySelector()`. |
| 3. Colecciones | El selector de `querySelectorAll()`. |
| 4. Dentro de una tarjeta | El selector de una búsqueda contextualizada. |
| 5. Relaciones | Las expresiones que recorren el árbol DOM. |

Funcionamiento:

1. Escribe tu respuesta en el hueco y pulsa **Probar** o la tecla **Intro**.
2. Los elementos seleccionados se resaltan sobre la página y en el árbol DOM.
3. Si el resultado no es el esperado, el laboratorio explica qué ha devuelto tu código.
4. Tras dos intentos fallidos podrás pedir una pista.
5. En la **Consola libre** puedes probar cualquier expresión sin que cuente para el informe.

!!! nota "TypeScript y JavaScript"

    El laboratorio ejecuta JavaScript. Verás el tipo de TypeScript en el código de cada reto, pero tú solo debes escribir el contenido del hueco. En tu proyecto sí escribirás los tipos.

Cuando termines, abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga el PDF:

`A04.01_Laboratorio_Nombre_Apellido.pdf`

Súbelo a la tarea correspondiente de Aules.

### 6. Consultar información del navegador

Ahora traslada a tu proyecto lo que has ensayado. Escribe el código de los pasos 6 a 10 en `src/main.ts`, debajo del mensaje de carga. Completa las instrucciones para mostrar en la consola:

1. La dirección completa de la página.
2. El protocolo utilizado.
3. El idioma del navegador.
4. El estado de la conexión.
5. El ancho y el alto de la pantalla.

```ts
console.log("URL:", /* TODO */);
console.log("Protocolo:", /* TODO */);
console.log("Idioma:", /* TODO */);
console.log("Con conexión:", /* TODO */);
console.log("Anchura:", /* TODO */);
console.log("Altura:", /* TODO */);
```

!!! pregunta "Comprobación"

    ¿Qué objetos del BOM hemos utilizado para obtener esta información?

### 7. Seleccionar elementos únicos

Completa los selectores necesarios:

```ts
const cabecera =
  document.querySelector<HTMLElement>(/* TODO */);

const logotipo =
  document.querySelector<HTMLImageElement>(/* TODO */);

const catalogo =
  document.querySelector<HTMLElement>(/* TODO */);

const tituloCatalogo =
  document.querySelector<HTMLHeadingElement>(/* TODO */);

const piePagina =
  document.querySelector<HTMLElement>(/* TODO */);
```

Muestra los resultados:

```ts
console.log("Cabecera:", cabecera);
console.log("Logotipo:", logotipo);
console.log("Catálogo:", catalogo);
console.log("Título:", tituloCatalogo);
console.log("Pie:", piePagina);
```

Si alguno muestra `null`, revisa el selector mediante el panel **Elementos**.

### 8. Seleccionar colecciones

Selecciona todos los elementos de cada grupo:

```ts
const enlacesNavegacion =
  document.querySelectorAll<HTMLAnchorElement>(/* TODO */);

const tarjetas =
  document.querySelectorAll<HTMLElement>(/* TODO */);

const botonesInscripcion =
  document.querySelectorAll<HTMLButtonElement>(/* TODO */);

const titulosEventos =
  document.querySelectorAll<HTMLHeadingElement>(/* TODO */);
```

Recorre las colecciones:

```ts
enlacesNavegacion.forEach((enlace) => {
  console.log(enlace.textContent, enlace.href);
});

titulosEventos.forEach((titulo) => {
  console.log(titulo.textContent);
});
```

!!! pregunta "Comprobación"

    ¿Qué diferencia existe entre el resultado de `querySelector()` y el de `querySelectorAll()`?

### 9. Realizar una búsqueda contextualizada

Selecciona la primera tarjeta y busca únicamente dentro de ella:

- El título.
- La localidad.
- El botón de inscripción.

```ts
const primeraTarjeta =
  document.querySelector<HTMLElement>(".evento");

if (primeraTarjeta !== null) {
  const titulo =
    primeraTarjeta.querySelector<HTMLHeadingElement>(/* TODO */);

  const localidad =
    primeraTarjeta.querySelector<HTMLElement>(/* TODO */);

  const boton =
    primeraTarjeta.querySelector<HTMLButtonElement>(/* TODO */);

  console.log(titulo?.textContent);
  console.log(localidad?.textContent);
  console.log(boton);
}
```

Esta búsqueda evita seleccionar elementos pertenecientes a otras tarjetas.

### 10. Recorrer las relaciones del DOM

Partiendo del primer botón de inscripción:

1. Localiza la tarjeta que lo contiene mediante `closest()`.
2. Consulta el elemento padre de la tarjeta.
3. Consulta su siguiente elemento hermano.
4. Comprueba si tiene la clase `.destacado`.

```ts
const boton =
  document.querySelector<HTMLButtonElement>(".boton-inscripcion");

const tarjeta =
  boton?.closest<HTMLElement>(/* TODO */);

console.log("Tarjeta:", tarjeta);
console.log("Padre:", /* TODO */);
console.log("Siguiente:", /* TODO */);
console.log("Es destacada:", /* TODO */);
```

### 11. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `npx tsc` | No muestra errores: los elementos que pueden ser `null` se comprueban o se usan con `?.`. |
| Consola del navegador | La información del navegador y los elementos seleccionados, sin ningún `null`. |
| Enlaces de navegación | Tres enlaces, con su texto y su dirección. |
| Títulos de los eventos | Festival Mediterránea, Medusa Festival y Nits al Castell. |
| Relaciones | La tarjeta del primer botón es la del Festival Mediterránea, su padre es `#catalogo` y está destacada. |
| Cambiar un selector por otro que no exista | La consola muestra `null` y el código no se detiene gracias a las comprobaciones. |

### 12. Finalizar la funcionalidad

Con `git status` limpio, finaliza la funcionalidad con Git Flow y comprueba que se ha integrado en `develop`.

!!! tip "Para practicar más (opcional)"

    Añade a `main.ts` un manejador temporal que muestre en la consola `window.innerWidth` cada vez que cambie el tamaño de la ventana (`resize`). Compara el valor con `screen.width` (apartados 3.1 y 3.3). Bórralo antes de finalizar la funcionalidad o hazlo en otra rama.

### 13. Resultado esperado

Al finalizar la actividad:

- El repositorio contiene la nueva página de FestWeb, sus estilos y las imágenes de `public/imagenes`; las imágenes de la UP01 ya no están.
- `main.ts` muestra la información del navegador y selecciona elementos únicos, colecciones, elementos dentro de una tarjeta y relaciones del árbol DOM.
- `npx tsc` no muestra errores.
- La rama `feature/a04-01-radiografia-festweb` está integrada en `develop`.
- El informe del laboratorio está entregado en Aules.

### 14. Cierre de la actividad

Responde brevemente:

1. ¿Qué archivo contiene la estructura inicial de FestWeb? ¿Y qué carpeta contiene las imágenes que se sirven tal cual?
2. ¿Qué selector utilizarías para localizar un elemento único? ¿Y todas las tarjetas?
3. ¿Por qué un selector puede devolver `null`? ¿Cómo te obliga TypeScript a tenerlo en cuenta?
4. ¿Qué ventaja tiene buscar dentro de una tarjeta?
5. ¿Para qué se utiliza `closest()`?
6. ¿Qué información pertenece al BOM y cuál al DOM?
