---

title: UP01 · Arquitecturas y tecnologías de programación web en cliente · Programación mediante guiones

---

JavaScript nació para escribir pequeños **guiones** (*scripts*) que añadían algo de comportamiento a las páginas. Hoy permite desarrollar aplicaciones completas, pero conserva rasgos propios de los lenguajes de guion que conviene conocer para evitar errores.

### 7.1. El concepto de *script*

Un **script** es un conjunto de instrucciones que se ejecuta **dentro de un programa anfitrión**, que le proporciona el entorno y las capacidades. En el desarrollo web, el anfitrión es el navegador: descarga el código, lo ejecuta en el dispositivo y le ofrece las APIs para interactuar con la página.

Esto lo diferencia de la **programación tradicional**, en la que el programa se compila de antemano y se ejecuta directamente sobre el sistema operativo, como una aplicación de escritorio escrita en Java o C#.

El mismo lenguaje puede ejecutarse en otros anfitriones, como **Node.js**, pero las capacidades cambian: Node.js puede leer archivos del disco y no tiene `document`; el navegador tiene `document` y no puede leer el disco.

### 7.2. Características de la programación mediante guiones

| Característica { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Consecuencia { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipado dinámico { .table-cl-secundario .table-text-bold } | Una variable puede guardar valores de tipos distintos a lo largo del programa |
| Conversión automática de tipos { .table-cl-secundario .table-text-bold } | JavaScript convierte valores por su cuenta, a veces de forma inesperada |
| Ejecución por un motor { .table-cl-secundario .table-text-bold } | No hay un paso previo de compilación: el motor analiza, ejecuta y optimiza (JIT) |
| Programación dirigida por eventos { .table-cl-secundario .table-text-bold } | Gran parte del código espera a que ocurra algo: un clic, la carga de la página, una respuesta |
| Operaciones asíncronas { .table-cl-secundario .table-text-bold } | El programa puede esperar un resultado sin bloquear la interfaz |
| Código visible { .table-cl-secundario .table-text-bold } | Cualquiera puede inspeccionarlo y modificarlo |
| *Sandbox* { .table-cl-secundario .table-text-bold } | El anfitrión limita el acceso al dispositivo y a otros orígenes |
| Dependencia del entorno { .table-cl-secundario .table-text-bold } | Las APIs disponibles varían según el anfitrión y su versión |

El tipado dinámico aporta flexibilidad, pero puede producir resultados sorprendentes:

```js
const precio = "20";
const gastosEnvio = 5;

console.log(precio + gastosEnvio); // "205"
```

Como `precio` es una cadena, el operador `+` **concatena** en lugar de sumar. Una conversión explícita evita la ambigüedad:

```js
console.log(Number(precio) + gastosEnvio); // 25
```

TypeScript, que veremos en la UP03, detecta este tipo de error antes de ejecutar el programa.

### 7.3. Tipos de errores

Como no hay compilación previa, muchos errores solo aparecen al ejecutar el código. Distinguiremos tres tipos:

| Tipo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué ocurre { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Ejemplo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| De sintaxis { .table-cl-secundario .table-text-bold } | El código no respeta las reglas del lenguaje: el script ni siquiera empieza | Falta un paréntesis: `console.log("Hola"` |
| De ejecución { .table-cl-secundario .table-text-bold } | Una instrucción falla mientras el programa se ejecuta y lo detiene | Usar una variable que no existe |
| Lógicos { .table-cl-secundario .table-text-bold } | El programa termina sin avisar, pero el resultado es incorrecto | `"20" + 5` da `"205"` |

Los errores lógicos son los más difíciles: la consola no muestra nada en rojo. Solo se descubren **probando** el programa con datos conocidos y comparando el resultado con el esperado.

### 7.4. Programación dirigida por eventos

Una aplicación web pasa la mayor parte del tiempo **esperando**: a que termine de cargar el documento, a que alguien pulse un botón, a que llegue una respuesta del servidor. Cuando ocurre uno de estos **eventos**, el navegador ejecuta la función asociada.

```js
const boton = document.querySelector("#inscribirse");

boton.addEventListener("click", () => {
  console.log("La persona quiere inscribirse");
});
```

El programa no decide cuándo se ejecuta la función: lo decide la persona al hacer clic. Estudiaremos los eventos a fondo en la UP04.

### 7.5. Ventajas e inconvenientes

| Ventajas { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Inconvenientes { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Respuesta inmediata e interfaces dinámicas | El código se puede inspeccionar y modificar |
| Actualización parcial del contenido | No puede guardar secretos ni garantizar la seguridad por sí solo |
| Menos peticiones para las operaciones locales | El rendimiento depende del dispositivo de cada persona |
| Funciona en cualquier navegador compatible | Puede haber diferencias entre navegadores |
| Desarrollo rápido: se escribe y se prueba al momento | Algunos errores solo aparecen al ejecutar |

!!! example "Práctica guiada · El error de los 205 euros"

    1. Abre la consola de las herramientas de desarrollo.
    2. Escribe `const precio = "20";` y pulsa <kbd>Intro</kbd>. Después escribe `precio + 5`. ¿Qué tipo de error es: de sintaxis, de ejecución o lógico?
    3. Escribe `typeof precio`. ¿Explica el resultado?
    4. Corrige el cálculo con `Number(precio) + 5`.
    5. Ahora escribe `console.log(totl)`. ¿Qué mensaje aparece? ¿Qué tipo de error es?

### Resumen de la sesión 2

- El **navegador** es el entorno de ejecución del cliente: descarga recursos, construye la página, ejecuta JavaScript, guarda datos y aplica la seguridad. Sus motores principales son el de **renderizado** y el de **JavaScript**.
- La página se construye en fases: **DOM** y **CSSOM**, árbol de renderizado, disposición y pintado. El DOM representa el documento, no lo que se ve.
- JavaScript aporta el **lenguaje**; el navegador, las **APIs** (`document`, eventos, almacenamiento, `fetch`…). Antes de usar una API conviene comprobar que existe.
- El navegador aísla el código en un ***sandbox*** y separa los sitios por su **origen** (protocolo, dominio y puerto). El cliente no es un entorno de confianza: nada secreto en su código.
- Los motores actuales combinan interpretación y **compilación JIT**. Los **estándares** garantizan la compatibilidad, pero hay que comprobarla y probar en varios navegadores.
- **HTML** estructura, **CSS** presenta y **JavaScript** da comportamiento. **TypeScript** añade tipos y se transforma en JavaScript. Un **framework** como Vue organiza la aplicación en componentes. **Vite** prepara todo para el navegador.
- Un **script** se ejecuta dentro de un anfitrión que le da sus capacidades. La programación mediante guiones tiene **tipado dinámico**, conversiones automáticas y está **dirigida por eventos**.
- Los errores pueden ser de **sintaxis**, de **ejecución** o **lógicos**. Los lógicos no muestran mensajes: solo se detectan probando con datos conocidos.

### Autoevaluación de la sesión 2

Responde cada pregunta antes de abrir su solución.

??? question "1. Chrome y Edge son navegadores distintos. ¿Por qué una página suele verse y funcionar igual en los dos?"

    Porque comparten los mismos motores: Blink para el renderizado y V8 para JavaScript. Lo que cambia es la interfaz y algunos servicios del navegador (apartado 5.2).

??? question "2. Un elemento tiene `display: none`. ¿Está en el DOM? ¿Y en el árbol de renderizado?"

    Está en el DOM, porque forma parte del documento, pero no en el árbol de renderizado, que solo contiene los elementos visibles (apartado 5.3).

??? question "3. En `document.querySelector("#inscribirse")`, ¿qué parte es del lenguaje JavaScript y qué parte del navegador?"

    `document` y su método `querySelector()` los proporciona el navegador a través de la API del DOM. Del lenguaje son la sintaxis, las variables, las cadenas o las funciones. Por eso este código no funciona en Node.js (apartados 5.4 y 7.1).

??? question "4. ¿Tienen el mismo origen `https://festweb.es` y `https://api.festweb.es`? ¿Qué necesitaría la API para que FestWeb pudiera leer sus respuestas?"

    No, porque cambia el dominio. La API tendría que autorizar el origen de FestWeb mediante las cabeceras de CORS (apartado 5.5).

??? question "5. ¿Por qué se dice que JavaScript «ya no es solo interpretado»?"

    Porque los motores actuales empiezan interpretando el código pero compilan a código máquina optimizado las partes que se ejecutan muchas veces, durante la propia ejecución: es la compilación JIT (apartado 5.6).

??? question "6. ¿Qué diferencia hay entre una librería y un framework?"

    Con una librería, nuestro código decide cuándo llamar a sus funciones. Un framework impone una estructura a la aplicación y es él quien llama a nuestro código en el momento adecuado (apartado 6.5).

??? question "7. ¿Puede el navegador ejecutar directamente un archivo `.ts`? ¿Qué ocurre antes?"

    No. El código TypeScript se transforma antes en JavaScript, eliminando los tipos. Durante el curso de eso se encarga Vite (apartados 6.4 y 6.7).

??? question "8. Un programa calcula el total de una compra, no muestra ningún error y el resultado es `"3510"` en lugar de `45`. ¿Qué tipo de error es y cómo se detecta?"

    Es un error lógico: el programa termina, pero el resultado es incorrecto (probablemente `"35" + 10` con un precio en texto). Se detecta probando con datos conocidos y comparando con el resultado esperado (apartados 7.2 y 7.3).

!!! salto-pagina-pdf ""
