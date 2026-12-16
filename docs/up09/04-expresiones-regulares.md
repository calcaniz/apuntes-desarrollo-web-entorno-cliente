---

title: UP09 · Aplicaciones Vue con TypeScript · Expresiones regulares

---

!!! abstract "Sesión 2 · Expresiones regulares"

    **Apartados:** 4. Expresiones regulares · 5. Grupos y reemplazos

    **Al terminar la sesión serás capaz de:**

    - Leer una expresión regular y decir qué textos acepta.
    - Escribir patrones para validar un texto completo.
    - Extraer partes de un texto con grupos.
    - Limpiar y transformar textos con `replace()`.
    - Reconocer cuándo una expresión regular no es la herramienta adecuada.

    **Actividad de la sesión:** A09.02. Patrones para validar.

### 4.1. Describir la forma de un texto

¿Cómo compruebas que `FW-0042` es un código de reserva? Podrías mirar si empieza por `FW-`, quitar esos tres caracteres, recorrer el resto y asegurarte de que todos son cifras. O puedes describir **la forma** que debe tener:

```ts
const CODIGO_RESERVA = /^FW-\d{4,}$/;

CODIGO_RESERVA.test("FW-0042"); // true
CODIGO_RESERVA.test("FW-42"); // false
```

Eso es una **expresión regular**: un patrón, escrito entre barras, que se compara con un texto. Se lee de izquierda a derecha: «empieza, `FW-`, una cifra cuatro veces o más, termina».

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué devuelve { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `patron.test(texto)` | `true` o `false`. El que usaremos para validar. |
| `texto.match(patron)` | Lo que ha encontrado, o `null`. |
| `texto.matchAll(patron)` | Todas las coincidencias, una a una. |
| `texto.replace(patron, nuevo)` | Un texto nuevo, con los cambios. |
| `texto.split(patron)` | El texto, dividido en una lista. |

### 4.2. Las piezas

**Qué carácter puede haber:**

| Pieza { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Significa { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `a`, `7`, `-` | Ese carácter. |
| `.` | Cualquier carácter, salvo el salto de línea. |
| `\d` | Una cifra. |
| `\w` | Una letra **sin tilde**, una cifra o `_`. |
| `\s` | Un espacio, un tabulador o un salto de línea. |
| `\D`, `\W`, `\S` | Lo contrario de cada una. |
| `[abc]` | Uno de los tres. |
| `[a-z]` | Una letra de la `a` a la `z`. |
| `[^abc]` | Cualquiera que **no** sea uno de los tres. |

**Cuántas veces:**

| Pieza { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Significa { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `?` | Ninguna o una: es opcional. |
| `*` | Ninguna o más. |
| `+` | Una o más. |
| `{4}` | Exactamente cuatro. |
| `{1,4}` | De una a cuatro. |
| `{4,}` | Cuatro o más. |

**Dónde:**

| Pieza { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Significa { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `^` | El principio del texto. |
| `$` | El final del texto. |
| `\b` | El límite de una palabra. |

Los símbolos con significado propio se escriben con una barra delante cuando se buscan tal cual: `\.`, `\?`, `\+`, `\(`. Dentro de unos corchetes, la mayoría no la necesita: `[.,]` es un punto o una coma.

### 4.3. Validar es comprobar el texto entero

El error más frecuente al validar es olvidar `^` y `$`:

```ts
/\d{5}/.test("tel. 612345678"); // true: hay cinco cifras seguidas
/^\d{5}$/.test("tel. 612345678"); // false
/^\d{5}$/.test("46800"); // true
```

Sin ellos, la pregunta es «¿contiene algo así?». Con ellos, «¿es así?». Para **buscar** interesa la primera; para **validar**, siempre la segunda.

### 4.4. Construir un patrón paso a paso

Queremos admitir un precio escrito como `35`, `35,5` o `35.50`. Antes de escribir nada, hacemos dos listas:

| Debe aceptar { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Debe rechazar { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `0`, `35`, `35,5`, `35.50` | texto vacío, `35,`, `,5`, `35,505`, `-5`, `35 €` |

Ahora vamos por partes, comprobando las listas en cada paso:

| Paso { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Patrón { .table-content .table-bg-principal .table-cl-secundario } | Qué falla todavía { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Solo cifras | `/^\d+$/` | Rechaza `35,5`. |
| Con decimales | `/^\d+[.,]\d+$/` | Rechaza `35`. |
| Decimales opcionales | `/^\d+([.,]\d+)?$/` | Acepta `35,505`. |
| Con límites | `/^\d{1,4}([.,]\d{1,2})?$/` | Nada. |

Los paréntesis agrupan la coma y sus cifras para que el `?` las haga opcionales **juntas**. Con `[.,]?\d*` cada parte sería opcional por su cuenta y se aceptaría `35,`.

!!! tip "Herramientas"

    En [regex101.com](https://regex101.com), con el tipo **ECMAScript (JavaScript)**, puedes pegar un patrón y las dos listas: explica cada pieza y marca qué coincide. No pegues datos reales de personas.

### 4.5. Letras de verdad

`/^[a-z ]+$/i` parece un buen patrón para un nombre de localidad, hasta que alguien escribe `Xàtiva`, `Alcúdia` o `Logroño`. `[a-z]` son 26 letras y ninguna lleva tilde. `\w` tiene el mismo problema.

La solución es `\p{L}`: «cualquier letra de cualquier idioma». Necesita la opción `u`, detrás de la barra final:

```ts
export const LOCALIDAD = /^\p{L}[\p{L}' -]*(, \p{L}[\p{L}' -]*)?$/u;
```

Empieza por una letra; siguen letras, apóstrofos, espacios o guiones; y, opcionalmente, una coma, un espacio y la provincia. Acepta `L'Alcúdia`, `Vila-real` y `Gandia, Valencia`.

El guion va **al final** de los corchetes. En medio significaría «desde… hasta…», como en `a-z`.

### 4.6. Las opciones

Se escriben detrás de la barra final y se pueden combinar:

| Opción { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué hace { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `i` | No distingue mayúsculas de minúsculas. |
| `u` | Entiende Unicode. Permite `\p{L}`. |
| `g` | Encuentra **todas** las coincidencias, no solo la primera. |
| `m` | `^` y `$` funcionan en cada línea. |

!!! warning "No uses `g` para validar"

    Con `g`, la expresión **recuerda** dónde terminó la última vez, en su propiedad `lastIndex`, y sigue desde ahí:

    ```ts
    const patron = /^\d+$/g;

    patron.test("46"); // true
    patron.test("46"); // false
    ```

    Es un defecto muy difícil de encontrar: el formulario funciona una vez sí y otra no.

### 4.7. Saber parar

Un patrón comprueba la **forma**, no el significado:

| Dato { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Lo que dice el patrón { .table-content .table-bg-principal .table-cl-secundario } | Lo que no puede decir { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `2027-02-31` | Tiene forma de fecha. | Que ese día no existe. |
| `ana@correo.es` | Tiene forma de correo. | Si existe o si es tuyo. |
| `12345678A` | Tiene ocho cifras y una letra. | Si la letra corresponde a ese número. |

El caso del correo es famoso. Las reglas completas permiten direcciones tan raras que el patrón que las cubre ocupa varias líneas, y aun así no sabe si la dirección existe. Es más útil uno sencillo, que evite los despistes, y **enviar un mensaje de confirmación**:

```ts
export const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
```

«Algo sin espacios ni arrobas, una arroba, algo, un punto y dos caracteres o más».

Tampoco sirven para analizar HTML, XML o JSON, que tienen estructuras dentro de otras: para eso están `DOMParser` y `JSON.parse()`.

!!! nota "Patrones que se atascan"

    Algunos patrones, como `/^(a+)+$/`, obligan a probar tantas combinaciones que un texto de treinta letras puede bloquear la página. Ocurre cuando hay **una repetición dentro de otra** y las dos pueden quedarse con los mismos caracteres. Evítalas y limita la longitud del campo.

!!! example "Práctica guiada · Leer antes de escribir"

    Sin ejecutarlas, di qué acepta cada una y escribe un texto que debería rechazar:

    1. `/^\d{2}:\d{2}$/`
    2. `/^#[0-9a-f]{6}$/i`
    3. `/^[A-Z]{3}\d?$/`
    4. `/^https?:\/\//`

    Después, pruébalas en la consola. ¿La primera acepta las `29:75`? ¿Cómo lo corregirías?

!!! salto-pagina-pdf ""
