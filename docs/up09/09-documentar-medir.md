---

title: UP09 · Aplicaciones Vue con TypeScript · Documentar y medir

---

### 9.1. Qué parte del código se ha probado

La **cobertura** dice qué porcentaje del código se ha ejecutado al pasar las pruebas:

```bash
npm run coverage
```

```text
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
-------------------|---------|----------|---------|---------|------------------
 utils             |         |          |         |         |
  consulta.ts      |   84.61 |    55.55 |   33.33 |   84.61 | 35-37
  errores.ts       |    62.5 |     37.5 |     100 |    62.5 | 3,7,11
```

| Columna { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué mide { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `Stmts`, `Lines` | Instrucciones y líneas ejecutadas. |
| `Branch` | Caminos: cada `if`, cada `?:` y cada `??` tiene dos. |
| `Funcs` | Funciones llamadas al menos una vez. |
| `Uncovered Line` | **Las líneas que nadie ha ejecutado.** Es lo más útil. |

El informe completo está en `coverage/index.html`, con cada línea coloreada. Es un resultado que se genera, así que la carpeta va en `.gitignore`.

Una línea sin cubrir **seguro** que no está probada. Una línea cubierta solo se ha **ejecutado**: puede que nadie haya comprobado el resultado. Por eso un 100 % no garantiza nada, y perseguirlo lleva a escribir pruebas sin `expect()`.

| Merece pruebas primero { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Puede esperar { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Cálculos, validaciones y conversiones | Un componente que solo coloca otros |
| Lo que ya ha fallado alguna vez | Lo que hace una librería |
| Lo que usan muchas partes | Textos y estilos |

Cuando aparezca un defecto, escribe primero una prueba que lo reproduzca y después corrígelo. No volverá sin avisar.

### 9.2. Las pruebas también documentan

```text
✓ obligatorio > rechaza un texto vacío o con solo espacios
✓ desdeHoy > acepta hoy y los días siguientes
✓ desdeHoy > rechaza ayer
✓ primerError > devuelve solo el primer error y no ejecuta las reglas siguientes
```

Cualquiera que lea esta lista sabe qué hace el módulo, y con la seguridad de que es verdad: si dejara de serlo, la prueba fallaría. Un comentario, en cambio, puede quedarse antiguo sin que nadie lo note.

### 9.3. Qué merece un comentario

El código ya dice **qué** hace. Un comentario vale la pena cuando cuenta lo que el código no puede decir:

| Merece la pena { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Ejemplo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| El motivo | `// El error del servidor deja de tener sentido cuando se corrige el campo.` |
| Un caso especial | `/** Un campo vacío se da por bueno. */` |
| Un ejemplo | `/** «35,50» → 35.5 */` |
| La fuente | El enlace a la norma que explica el cálculo de la letra del DNI. |

Sobra lo que ya se lee en el código, como `// Suma uno al total` o `/** Función leerPrecio. */`. También el nombre de quien lo escribió y la fecha, que están en Git, y el código antiguo comentado «por si acaso».

Un comentario que **ya no es verdad** es peor que ninguno. Si cambias el código, revisa el suyo.

### 9.4. TSDoc, donde hace falta

En la UP05 (apartado 11) documentaste funciones con TSDoc. El editor enseña esa ayuda al pasar el ratón por la función, en cualquier archivo:

```ts
/**
 * Separa el texto que se busca de los filtros escritos en él.
 *
 * @param escrito Lo que ha escrito la persona en el buscador.
 * @returns El texto, el lugar y el precio máximo. Si no hay precio, es `null`.
 *
 * @example
 * interpretarBusqueda("port en:valència hasta:20");
 * // { texto: "port", lugar: "valència", precioMaximo: 20 }
 */
export const interpretarBusqueda = (escrito: string): Consulta => {
```

Los tipos no se repiten, porque ya están en el código. No todo lo que se exporta necesita tres etiquetas: `limpiarEspacios()` se entiende con una línea.

**En un componente** se documentan las propiedades y los eventos que no se explican por su nombre:

```ts
const props = defineProps<{
  etiqueta: string;
  /** Mensaje del error. Con un texto vacío se muestra la ayuda. */
  error: string;
  ayuda?: string;
}>();
```

**Una expresión regular** siempre merece una línea con lo que acepta y un ejemplo.

### 9.5. El README

Es la portada del proyecto: lo primero que lee quien lo abre, y a menudo lo único. Responde a cinco preguntas:

| Pregunta { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Contenido { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| ¿Qué es? | Dos frases y, si se puede, una captura. |
| ¿Qué necesito? | Versión de Node y otros programas. |
| ¿Cómo lo pongo en marcha? | Los comandos, en orden y listos para copiar. |
| ¿Cómo está organizado? | Las carpetas principales y qué contiene cada una. |
| ¿Cómo sé que funciona? | Cómo se ejecutan las pruebas. |

La mejor forma de probarlo es que otra persona lo siga sin preguntarte. Si tiene que preguntar, falta algo.

!!! example "Práctica guiada · Instrucciones que funcionan"

    1. Clona FestWeb en otra carpeta con `git clone`.
    2. Sigue **solo** lo que dice tu README, sin usar nada que sepas de memoria.
    3. Anota cada paso que falte o que no funcione y corrígelo.

---

### Resumen de la sesión 4

- Un componente se prueba desde fuera: lo que recibe, lo que se ve, lo que emite y a quién llama.
- `get()` falla si el elemento no está; `find()` sirve para comprobar que no está.
- `setValue()`, `trigger()` y `setProps()` van con `await`, porque Vue actualiza la página un instante después.
- `vi.mock()` sustituye un módulo por dobles. Así se prueban las respuestas y los errores sin servidor.
- La cobertura enseña lo que no se ha probado. Lo ejecutado no siempre se ha comprobado.
- Un comentario cuenta lo que el código no puede decir. Si ya no es verdad, estorba.
- El README explica qué es el proyecto, cómo se pone en marcha y cómo se prueba.

### Autoevaluación de la sesión 4

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Por qué no conviene comprobar el nombre de una variable interna?"

    Porque la prueba fallaría al cambiarlo, aunque el componente haga lo mismo. Se prueba el comportamiento (apartado 8.1).

??? question "2. Envías el formulario en la prueba y no aparece ningún error. A mano sí aparece. ¿Qué revisas?"

    Si falta `await` delante de `trigger("submit")` (apartado 8.3).

??? question "3. ¿Cómo compruebas que un elemento no está en la página?"

    Con `expect(componente.find(".x").exists()).toBe(false)`. Con `get()` la prueba fallaría antes (apartado 8.2).

??? question "4. ¿Qué ganas al simular `crearEvento()`?"

    La prueba no necesita un servidor, no crea datos, es rápida y puede provocar cualquier respuesta, también los errores (apartado 8.4).

??? question "5. `emitted('creado')` devuelve `[[evento]]`. ¿Por qué dos corchetes?"

    El primero es la lista de veces que se ha emitido y el segundo, la lista de datos de esa vez (apartado 8.4).

??? question "6. Todas las líneas están cubiertas. ¿Puede haber defectos?"

    Sí. Se han ejecutado, pero quizá nadie comprueba el resultado, o falta un caso (apartado 9.1).

??? question "7. ¿Qué comentario pondrías en `total += 1`?"

    Ninguno, si solo repite la instrucción. Si hay un motivo que no se ve, se explica el motivo (apartado 9.3).

??? question "8. ¿Qué debe aparecer en el README para que otra persona ejecute las pruebas?"

    Los requisitos, `npm install` y el comando, `npm run test:run`, con lo que se espera ver (apartado 9.5).

!!! salto-pagina-pdf ""
