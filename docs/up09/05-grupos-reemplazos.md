---

title: UP09 · Aplicaciones Vue con TypeScript · Grupos y reemplazos

---

### 5.1. Los paréntesis guardan

En el apartado anterior usamos los paréntesis para agrupar. Además, **guardan** lo que ha encontrado su parte del patrón:

```ts
const partes = "2027-08-14".match(/^(\d{4})-(\d{2})-(\d{2})$/);

partes?.[0]; // "2027-08-14": la coincidencia completa
partes?.[1]; // "2027"
partes?.[2]; // "08"
```

`match()` devuelve `null` si no hay coincidencia. Por eso TypeScript obliga a comprobarlo, o a usar `?.`.

La barra vertical significa **«o»** y suele ir dentro de un grupo:

```ts
/^(0[1-9]|1[0-2])$/; // un mes: de 01 a 12
```

| Grupo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Para qué { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `( … )` | Agrupa y guarda. |
| `(?: … )` | Agrupa sin guardar. |
| `(?<nombre> … )` | Agrupa y guarda con un nombre. |

### 5.2. Grupos con nombre

Contar paréntesis es incómodo, y si añades uno al principio cambian todos los números. Es mejor ponerles nombre:

```ts
const FECHA = /^(?<anyo>\d{4})-(?<mes>\d{2})-(?<dia>\d{2})$/;
const grupos = FECHA.exec("2027-08-14")?.groups;

grupos?.mes; // "08"
```

`patron.exec(texto)` es casi igual que `texto.match(patron)`. `groups` es un objeto con una propiedad por cada grupo con nombre.

### 5.3. Cambiar un texto

`replace()` no modifica el texto: devuelve otro. Sin la opción `g` solo cambia la primera coincidencia:

```ts
"a  b   c".replace(/\s+/, " "); // "a b   c"
"a  b   c".replace(/\s+/g, " "); // "a b c"
```

En el texto nuevo, `$1` y `$2` son lo que han guardado los grupos:

```ts
"2027-08-14".replace(/^(\d+)-(\d+)-(\d+)$/, "$3/$2/$1"); // "14/08/2027"
```

Con esto se puede **ocultar** un dato personal sin hacerlo irreconocible para su dueño:

```ts
export const ocultarCorreo = (correo: string): string =>
  correo.replace(/^(.)[^@]*(@.+)$/, "$1•••$2");

ocultarCorreo("ana@correo.es"); // "a•••@correo.es"
```

El primer grupo es una letra; después va todo lo que no sea una arroba, **sin guardarlo**; y el segundo grupo es la arroba y el dominio. Los puntos son siempre tres, para no revelar cuántas letras faltan.

### 5.4. Limpiar antes que rechazar

Alguien pega ` Gandia ` con un espacio a cada lado. ¿Es un error? Para una persona, no. Antes de rechazar un dato, pregúntate si puedes arreglarlo:

| Lo que se escribe { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Lo que se guarda { .table-content .table-bg-principal .table-cl-secundario } | Cómo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `  Nits   al Castell ` | `Nits al Castell` | `trim()` y `/\s+/g` |
| `35,50` | `35.5` | Cambiar la coma por un punto. |
| `612 345 678` | `612345678` | Quitar los espacios. |

Lo que se pueda interpretar sin dudas se arregla. Lo que pueda significar dos cosas se pregunta.

### 5.5. De un patrón a una regla

Con una fábrica más, cualquier patrón entra en los esquemas de la sesión 1:

```ts
export const patron =
  (expresion: RegExp, mensaje: string): Regla =>
  (valor) =>
    valor.trim() === "" || expresion.test(valor.trim()) ? "" : mensaje;
```

```ts
precioEntrada: [obligatorio(), patron(PRECIO, "Escribe un precio como 35 o 35,50.")],
```

Un campo vacío se da por bueno: de que no lo esté se ocupa `obligatorio()`. Así, `patron()` sirve también para los campos opcionales, en los que solo se comprueba la forma **si** se ha escrito algo.

El mensaje explica **cómo se escribe** el dato, con un ejemplo. «Formato incorrecto» obliga a adivinar.

### 5.6. Encontrar todas las coincidencias

Queremos que el buscador de FestWeb entienda filtros escritos, como los de muchos programas de correo:

```text
port en:valència hasta:20
```

Aquí no validamos: **extraemos**. Cada filtro es una clave, dos puntos y un valor, que puede ir entre comillas si tiene espacios:

```ts
const FILTRO = /\b(?<clave>en|hasta):(?<valor>"[^"]+"|\S+)/gi;
```

| Pieza { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Significa { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `\b` | Empieza donde empieza una palabra. Así `almacen:3` no es un filtro. |
| `(?<clave>…)` | Guarda `en` o `hasta`. |
| `"[^"]+"` | Unas comillas con algo dentro. |
| `\S+` | O, si no, todo hasta el siguiente espacio. |
| `gi` | Todas las veces, en mayúsculas o en minúsculas. |

`matchAll()` las recorre con `for…of`. Exige la opción `g`:

```ts
for (const { groups } of escrito.matchAll(FILTRO)) {
  // groups?.clave y groups?.valor
}
```

Lo que queda al quitar los filtros es el texto que se busca: `escrito.replace(FILTRO, " ")`. El mismo patrón sirve para las dos cosas.

!!! nota "`matchAll()` y `replace()` no tienen el problema de `g`"

    Los dos empiezan siempre desde el principio. Quien recuerda la posición entre llamadas es `test()`, igual que `exec()`.

### 5.7. Patrones que otra persona pueda leer

Una expresión regular se escribe una vez y se lee muchas. Cuatro costumbres que ayudan:

- Guárdala en una constante **con nombre**, fuera de la función.
- Añade un comentario con lo que acepta y un ejemplo.
- Si ocupa más de una línea, divídela en varias comprobaciones.
- Acompáñala de pruebas. Es lo que haremos en la próxima sesión.

```ts
/** Un precio de hasta cuatro cifras, con uno o dos decimales opcionales: «35», «35,5» o «35.50». */
export const PRECIO = /^\d{1,4}([.,]\d{1,2})?$/;
```

!!! example "Práctica guiada · Un patrón con grupos"

    1. Escribe un patrón para una hora de 24 horas, de `00:00` a `23:59`, con los grupos `hora` y `minuto`.
    2. Haz las dos listas, con los casos del límite: `23:59`, `24:00`, `19:60` y `9:30`.
    3. Con `replace()`, convierte `20:30` en `20 h 30 min`.

---

### Resumen de la sesión 2

- Una expresión regular describe la forma de un texto: qué caracteres, cuántas veces y dónde.
- Para validar, el patrón empieza por `^` y termina en `$`, y no lleva la opción `g`.
- `[a-z]` y `\w` no incluyen las letras con tilde. `\p{L}`, con la opción `u`, sí.
- Antes de escribir un patrón se hacen dos listas: lo que debe aceptar y lo que debe rechazar.
- Los paréntesis guardan lo que encuentran. Con `(?<nombre>…)` se recupera por su nombre.
- `replace()` limpia y transforma. Lo que se pueda interpretar sin dudas se arregla en lugar de rechazarlo.
- Un patrón no sabe si una fecha existe, si un correo es tuyo o si la letra de un DNI es correcta.

### Autoevaluación de la sesión 2

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Qué acepta `/\d{4}/`?"

    Cualquier texto que contenga cuatro cifras seguidas, como `FW-0042` o `123456`. Sin `^` ni `$` no comprueba el texto entero (apartado 4.3).

??? question "2. ¿Qué diferencia hay entre `\d*` y `\d+`?"

    `\d+` exige al menos una cifra. `\d*` acepta también que no haya ninguna (apartado 4.2).

??? question "3. `/^35.50$/` acepta «35x50». ¿Por qué?"

    Porque el punto sin barra es cualquier carácter. Para un punto de verdad, `\.` (apartado 4.2).

??? question "4. Un formulario rechaza «Logroño». ¿Qué tiene su patrón?"

    Seguramente `[a-z]` o `\w`, que no incluyen la `ñ`. Hay que usar `\p{L}` con la opción `u` (apartado 4.5).

??? question "5. Validas dos veces el mismo texto y obtienes dos respuestas distintas. ¿Qué buscarías?"

    La opción `g` en un patrón que se usa con `test()`: recuerda la última posición (apartado 4.6).

??? question "6. ¿Para qué sirve `$2` en el segundo argumento de `replace()`?"

    Para colocar lo que ha guardado el segundo grupo (apartado 5.3).

??? question "7. ¿Por qué `patron()` da por bueno un campo vacío?"

    Porque comprueba la forma, no si el dato es obligatorio. Así sirve para los campos opcionales y se combina con `obligatorio()` (apartado 5.5).

??? question "8. ¿Qué patrón comprueba que un correo existe?"

    Ninguno. Solo se sabe enviando un mensaje a esa dirección y esperando la respuesta (apartado 4.7).

!!! salto-pagina-pdf ""
