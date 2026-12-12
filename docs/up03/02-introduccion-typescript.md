---

title: UP03 · Programación con TypeScript · Introducción a TypeScript

---

!!! abstract "Sesión 1 · TypeScript e interfaces"

    **Apartados:** 2. Introducción a TypeScript · 3. Objetos, tipos e interfaces

    **Al terminar la sesión serás capaz de:**

    - Explicar qué aporta TypeScript y por qué el navegador sigue ejecutando JavaScript.
    - Anotar tipos, aprovechar la inferencia y usar tipos unión.
    - Distinguir `any` de `unknown` y estrechar tipos con `typeof`.
    - Configurar TypeScript en un proyecto de Vite.
    - Describir objetos con interfaces y alias de tipo, con propiedades opcionales y de solo lectura.

    **Actividad de la sesión:** A03.01. Modelado inicial.

**TypeScript** es un lenguaje de programación desarrollado sobre JavaScript que incorpora un sistema de tipos estático. Todo código JavaScript válido puede formar parte de un programa TypeScript, pero TypeScript añade herramientas que permiten detectar errores antes de ejecutar la aplicación.

Los navegadores no ejecutan TypeScript directamente. El código debe transformarse previamente en JavaScript mediante un proceso denominado **transpilación**.

```mermaid
flowchart LR
    A["Código TypeScript"] --> B["Transpilador"]
    B --> C["Código JavaScript"]
    C --> D["Navegador"]
```

### 2.1. Ventajas de TypeScript

El uso de TypeScript aporta principalmente:

- Detección anticipada de errores.
- Mayor claridad sobre los datos utilizados.
- Mejor autocompletado en el editor.
- Facilita la modificación y el mantenimiento del código.
- Permite describir objetos mediante tipos e interfaces.
- Mejora el trabajo con aplicaciones de tamaño medio o grande.

JavaScript permite cambiar el tipo de una variable durante la ejecución:

```js
let precio = 35;
precio = "treinta y cinco";
```

TypeScript puede detectar esta modificación como un error:

```ts
let precio: number = 35;
precio = "treinta y cinco";
```

!!! importante "Importante"

    TypeScript ayuda a prevenir errores durante el desarrollo, pero el código que finalmente se ejecuta en el navegador continúa siendo JavaScript.


!!! salto-pagina-pdf ""

### 2.2. Anotación e inferencia de tipos

Podemos indicar explícitamente el tipo de una variable mediante una **anotación de tipo**:

```ts
const nombreEvento: string = "Festival Mediterránea";
const precioEntrada: number = 35;
const disponible: boolean = true;
```

Sin embargo, TypeScript también puede deducir el tipo a partir del valor asignado. Este mecanismo se denomina **inferencia de tipos**:

```ts
const nombreEvento = "Festival Mediterránea";
const precioEntrada = 35;
const disponible = true;
```

En ambos casos, TypeScript considera que `nombreEvento` es una cadena, `precioEntrada` es un número y `disponible` es un valor booleano.

Siempre que el tipo resulte evidente, se recomienda aprovechar la inferencia para evitar anotaciones innecesarias.

### 2.3. Tipos básicos

Los tipos básicos utilizados inicialmente serán:

| Tipo | Finalidad | Ejemplo |
|---|---|---|
| `string` | Representar texto | `"FestWeb"` |
| `number` | Representar valores numéricos | `25.50` |
| `boolean` | Representar condiciones lógicas | `true` |
| `null` | Indicar la ausencia intencionada de un valor | `null` |
| `undefined` | Indicar que todavía no existe un valor | `undefined` |

```ts
const titulo: string = "Festival de verano";
const aforo: number = 5000;
const requiereMayoriaEdad: boolean = false;
let fechaCancelacion: null = null;
```

!!! salto-pagina-pdf ""

### 2.4. Tipos unión

Un **tipo unión** permite que una variable admita más de un tipo de dato. Las posibilidades se separan mediante el carácter `|`.

```ts
let identificador: number | string;

identificador = 25;
identificador = "EV-25";
```

También podemos limitar una variable a un conjunto concreto de valores:

```ts
let estado: "programado" | "agotado" | "cancelado";

estado = "programado";
```

Esta opción evita asignar estados no contemplados por la aplicación.

### 2.5. Los tipos `any` y `unknown`

El tipo `any` desactiva las comprobaciones de TypeScript sobre un valor:

```ts
let dato: any = "FestWeb";
dato = 45;
dato.metodoInexistente();
```

Su uso elimina gran parte de las ventajas del tipado, por lo que debe evitarse salvo que sea imprescindible.

El tipo `unknown` permite recibir un valor cuyo tipo todavía no conocemos, pero obliga a comprobarlo antes de utilizarlo:

```ts
let dato: unknown = "FestWeb";

if (typeof dato === "string") {
  console.log(dato.toUpperCase());
}
```

!!! tip "Buena práctica"

    Utiliza tipos concretos siempre que sea posible. Si el tipo de un dato es desconocido, resulta más seguro emplear `unknown` que `any`.

!!! salto-pagina-pdf ""

### 2.6. Comprobación de tipos

El operador `typeof` permite comprobar determinados tipos durante la ejecución:

```ts
const valor: string | number = "Festival Mediterránea";

if (typeof valor === "string") {
  console.log(valor.toUpperCase());
} else {
  console.log(valor.toFixed(2));
}
```

TypeScript analiza la condición y conoce el tipo concreto de `valor` dentro de cada bloque. Este proceso se denomina **estrechamiento de tipos** o *type narrowing*.

### 2.7. Errores de compilación y errores de ejecución

TypeScript puede detectar errores antes de ejecutar el programa:

```ts
const precio: number = "35";
```

Este código produce un **error de compilación** porque una cadena no puede asignarse a una variable numérica.

Sin embargo, TypeScript no impide todos los posibles fallos. Algunos problemas solo aparecen durante la ejecución, especialmente cuando se reciben datos externos o se aplica una lógica incorrecta.

!!! example "Práctica guiada · Errores antes de ejecutar"

    Abre el [Playground de TypeScript](https://www.typescriptlang.org/play) y escribe:

    ```ts
    let precio: number = 35;
    precio = "35";

    let estado: "programado" | "agotado" | "cancelado" = "programado";
    estado = "aplazado";

    let dato: unknown = "FestWeb";
    console.log(dato.toUpperCase());
    ```

    1. Lee el mensaje de cada error pasando el ratón por el subrayado rojo.
    2. Corrígelos sin usar `any`: para el último, comprueba antes el tipo con `typeof` (apartado 2.6).
    3. Abre la pestaña **.JS** del Playground. ¿Qué ha pasado con las anotaciones de tipo?

!!! salto-pagina-pdf ""

### 2.8. TypeScript en un proyecto de Vite

FestWeb es un proyecto de Vite escrito en JavaScript. Para pasarlo a TypeScript no hace falta crear otro proyecto: basta con instalar el compilador, configurarlo y cambiar la extensión de los archivos. Lo haremos en la A03.01.

Cada herramienta tiene una función:

| Herramienta { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué hace con el código TypeScript { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| **Editor** (VS Code) | Comprueba los tipos mientras escribes y subraya los errores. |
| **Vite** (`npm run dev`) | Quita los tipos y sirve el JavaScript resultante. **No comprueba** los tipos: la página se carga aunque haya errores. |
| **`tsc`** | Comprueba los tipos de todo el proyecto y muestra los errores en el terminal. |

Por eso el script de construcción del proyecto ejecuta primero `tsc` y después Vite:

```json
"scripts": {
  "dev": "vite",
  "build": "tsc && vite build",
  "preview": "vite preview"
}
```

Si `tsc` encuentra errores, la construcción se detiene y no se genera una versión con fallos de tipos.

La configuración de TypeScript se guarda en el archivo `tsconfig.json`, en la raíz del proyecto:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "types": ["vite/client"],
    "useDefineForClassFields": true,
    "verbatimModuleSyntax": true,
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

| Opción { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Significado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `target`, `lib` | Versión de JavaScript que se genera y APIs disponibles: las del lenguaje y las del navegador (`DOM`). |
| `module`, `moduleResolution` | Usamos módulos `import`/`export` resueltos al estilo de Vite: se importa sin extensión (`./configuracion`). |
| `types` | Añade los tipos de Vite, por ejemplo para poder importar archivos CSS. |
| `verbatimModuleSyntax` | Obliga a importar los tipos con `import type`, porque desaparecen al transpilar. |
| `strict` | Activa las comprobaciones estrictas. Es la configuración recomendada. |
| `noEmit` | `tsc` solo comprueba; los archivos JavaScript los genera Vite. |
| `include` | Carpetas que se comprueban. |

!!! warning "Las plantillas más recientes de Vite"

    Si creas un proyecto nuevo con `npm create vite@latest -- --template vanilla-ts`, su `tsconfig.json` incluye la opción `erasableSyntaxOnly`. Esa opción prohíbe, entre otras cosas, la declaración abreviada de propiedades en el constructor que usaremos en el apartado 4.4. En FestWeb no la usamos.

Con esta configuración, `main.ts` importa los módulos sin extensión y los tipos con `import type`:

```ts
import "./style.css";
import { nombreAplicacion } from "./configuracion";
import type { IEvento } from "./domain/IEvento";
```

!!! salto-pagina-pdf ""
