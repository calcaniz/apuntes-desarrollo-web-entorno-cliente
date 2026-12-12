---

title: UP01 · Arquitecturas y tecnologías de programación web en cliente · Herramientas de desarrollo y prueba

---

Desarrollar una aplicación web requiere herramientas para editar, ejecutar, inspeccionar, depurar, transformar y versionar el código. En este apartado preparamos el entorno con el que trabajaremos todo el curso; el control de versiones tiene su propio apartado, el 10.

### 9.1. Entorno de trabajo

| Herramienta { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Función { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Visual Studio Code { .table-cl-secundario .table-text-bold } | Editar y organizar los archivos del proyecto |
| DevTools { .table-cl-secundario .table-text-bold } | Inspeccionar y depurar la aplicación en el navegador |
| Node.js { .table-cl-secundario .table-text-bold } | Ejecutar herramientas JavaScript fuera del navegador |
| npm { .table-cl-secundario .table-text-bold } | Instalar paquetes y ejecutar los comandos del proyecto |
| Vite { .table-cl-secundario .table-text-bold } | Servidor local de desarrollo y preparación para publicar |
| Git y SourceTree { .table-cl-secundario .table-text-bold } | Registrar y gestionar la evolución del código (apartado 10) |
| ESLint { .table-cl-secundario .table-text-bold } | Analizar el código y detectar posibles problemas |
| Prettier { .table-cl-secundario .table-text-bold } | Aplicar un formato uniforme al código |
| TypeScript { .table-cl-secundario .table-text-bold } | Comprobar tipos y transformar TypeScript en JavaScript |

En Visual Studio Code hay que abrir **la carpeta completa** del proyecto (*Archivo → Abrir carpeta*), no un archivo suelto: así el editor entiende su estructura y las relaciones entre archivos.

### 9.2. Las herramientas de desarrollo del navegador

Las **DevTools** se abren con <kbd>F12</kbd> o <kbd>Ctrl</kbd> + <kbd>Mayús</kbd> + <kbd>I</kbd> (<kbd>Cmd</kbd> + <kbd>Opción</kbd> + <kbd>I</kbd> en macOS).

| Panel { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Para qué sirve { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Elementos (*Elements*) { .table-cl-secundario .table-text-bold } | Examinar y modificar temporalmente el HTML y el CSS |
| Consola (*Console*) { .table-cl-secundario .table-text-bold } | Ver errores y mensajes, y ejecutar JavaScript |
| Fuentes (*Sources*) { .table-cl-secundario .table-text-bold } | Ver los archivos y depurar el código paso a paso |
| Red (*Network*) { .table-cl-secundario .table-text-bold } | Analizar las peticiones, las respuestas y los tiempos de carga |
| Aplicación (*Application*) { .table-cl-secundario .table-text-bold } | Consultar cookies, almacenamiento y caché |
| Rendimiento (*Performance*) { .table-cl-secundario .table-text-bold } | Analizar la velocidad de la página |

Desde el código podemos escribir en la consola mensajes de distinto nivel:

```js
console.log("Aplicación iniciada");
console.warn("Quedan pocas entradas");
console.error("No se han podido cargar los eventos");
```

Los cambios hechos desde el panel Elementos son **temporales**: desaparecen al recargar la página.

### 9.3. Depuración de JavaScript

**Depurar** es localizar, comprender y corregir un error. El panel **Fuentes** permite detener el programa con un **punto de interrupción** (*breakpoint*) y examinar su estado:

| Herramienta { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Función { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Punto de interrupción { .table-cl-secundario .table-text-bold } | Detiene la ejecución antes de una línea |
| Ámbito (*Scope*) { .table-cl-secundario .table-text-bold } | Muestra las variables accesibles y sus valores |
| Inspección (*Watch*) { .table-cl-secundario .table-text-bold } | Vigila las expresiones que elijamos |
| Pila de llamadas (*Call Stack*) { .table-cl-secundario .table-text-bold } | Muestra la cadena de funciones que han llevado hasta ese punto |
| Reanudar (*Resume*) { .table-cl-secundario .table-text-bold } | Continúa hasta el siguiente punto de interrupción |
| Paso por encima (*Step over*) { .table-cl-secundario .table-text-bold } | Ejecuta la línea sin entrar en las funciones que llama |
| Paso a paso dentro (*Step into*) { .table-cl-secundario .table-text-bold } | Entra en la función llamada |
| Paso para salir (*Step out*) { .table-cl-secundario .table-text-bold } | Termina la función actual y vuelve a la anterior |

La instrucción `debugger` también detiene la ejecución cuando las DevTools están abiertas. Hay que eliminarla antes de publicar.

#### Ejemplo guiado

Este programa pretende sumar cinco euros de envío:

```js
function calcularConEnvio(subtotal) {
  const gastosEnvio = 5;
  return subtotal + gastosEnvio;
}

const precio = prompt("Precio del producto");
console.log(calcularConEnvio(precio));
```

Si se introduce `20`, el resultado es `205`. Con un punto de interrupción en el `return`, el panel Ámbito muestra:

```text
subtotal: "20"
gastosEnvio: 5
```

`prompt()` siempre devuelve una cadena, y `+` concatena. La corrección es convertir el dato al recibirlo:

```js
const precio = Number(prompt("Precio del producto"));
```

El proceso de depuración es siempre el mismo:

1. **Reproducir** el error.
2. **Formular** una posible causa.
3. **Detener** la ejecución donde se sospecha el problema.
4. **Inspeccionar** variables y tipos.
5. **Avanzar** paso a paso.
6. **Corregir** la causa, no el síntoma.
7. **Probar** de nuevo con datos diferentes.

!!! importante "Depurar no es cambiar cosas al azar"

    Antes de modificar el código hay que entender qué está ocurriendo y comprobar después que la corrección resuelve la causa.

### 9.4. Node.js, npm y Vite

**Node.js** ejecuta JavaScript fuera del navegador. En este módulo lo usaremos para ejecutar las herramientas de desarrollo, no para programar el servidor de FestWeb.

**npm** instala las dependencias del proyecto y ejecuta los comandos registrados en el archivo `package.json`. Los paquetes descargados se guardan en la carpeta `node_modules/`, que **no se copia ni se versiona**: se regenera con `npm install`.

**Vite** proporciona un servidor local con recarga instantánea, gestiona los módulos, integra TypeScript y prepara la aplicación para publicarla. Para crear un proyecto:

```bash
npm create vite@latest festweb -- --template vanilla
cd festweb
npm install
npm run dev
```

El último comando arranca el servidor en una dirección local como `http://localhost:5173`. Los comandos del proyecto quedan registrados en `package.json`:

| Comando { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué hace { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `npm install` { .table-cl-secundario .table-text-bold } | Descarga las dependencias en `node_modules/` |
| `npm run dev` { .table-cl-secundario .table-text-bold } | Arranca el servidor de desarrollo |
| `npm run build` { .table-cl-secundario .table-text-bold } | Genera la versión para publicar en la carpeta `dist/` |
| `npm run preview` { .table-cl-secundario .table-text-bold } | Sirve la versión generada para comprobarla |

### 9.5. Calidad del código y pruebas

Estas herramientas tienen funciones distintas y complementarias:

| Herramienta { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Función principal { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| ESLint { .table-cl-secundario .table-text-bold } | Detectar posibles errores y aplicar reglas de calidad |
| Prettier { .table-cl-secundario .table-text-bold } | Formatear el código de manera uniforme |
| TypeScript { .table-cl-secundario .table-text-bold } | Comprobar los tipos y generar JavaScript |
| Babel { .table-cl-secundario .table-text-bold } | Transformar sintaxis JavaScript |
| Vite { .table-cl-secundario .table-text-bold } | Coordinar el desarrollo y la construcción |

Un programa puede superar todas estas comprobaciones y seguir teniendo errores lógicos. Por eso también hay que **probarlo**:

| Tipo de prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Alcance { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Ejemplo en FestWeb { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Manual { .table-cl-secundario .table-text-bold } | Uso directo de la interfaz | Probar el formulario en varios navegadores |
| Unitaria { .table-cl-secundario .table-text-bold } | Una función aislada | Calcular el precio de una inscripción |
| De integración { .table-cl-secundario .table-text-bold } | Varias partes relacionadas | Obtener los eventos y crear sus tarjetas |
| De extremo a extremo { .table-cl-secundario .table-text-bold } | La aplicación completa | Iniciar sesión e inscribirse en un evento |

En proyectos con Vite y Vue se usan herramientas como **Vitest** para las pruebas unitarias y **Playwright** o **Cypress** para las de extremo a extremo. Las veremos cuando la aplicación lo necesite; los laboratorios de las actividades ya hacen pruebas automáticas sobre tu código.

!!! example "Práctica guiada · Depurar el error de los 205 euros"

    1. Crea un archivo `depuracion.html` con el programa del ejemplo guiado dentro de un `<script>` y ábrelo en el navegador.
    2. En el panel **Fuentes**, pon un punto de interrupción en la línea del `return`.
    3. Recarga, introduce `20` y observa en **Ámbito** el valor y el tipo de `subtotal`.
    4. Corrige el programa y comprueba que ahora muestra `25`.

!!! salto-pagina-pdf ""
