---

title: UP01 · Arquitecturas y tecnologías de programación web en cliente · Control de versiones con Git Flow

---

FestWeb crecerá durante todo el curso: cada unidad añadirá funcionalidades sobre lo que ya funciona. Copiar la carpeta del proyecto antes de cada cambio no es una solución: ocupa espacio, no dice qué ha cambiado y, cuando algo se estropea, no sabemos qué copia es la buena. Un **sistema de control de versiones** resuelve todo esto.

### 10.1. Git: conceptos básicos

**Git** registra la historia de un proyecto como una serie de **fotografías** (*commits*). Cada *commit* guarda el estado de los archivos en un momento, quién lo hizo, cuándo y un mensaje que explica el cambio. Con esa historia podemos:

- Ver qué ha cambiado, cuándo y por qué.
- Volver a cualquier versión anterior.
- Trabajar en varias líneas de desarrollo a la vez, mediante **ramas**.
- Colaborar con otras personas sin pisarnos el trabajo.

Un proyecto controlado por Git es un **repositorio**. Sus archivos pasan por tres zonas:

| Zona { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué contiene { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Directorio de trabajo { .table-cl-secundario .table-text-bold } | Los archivos tal como los estamos editando |
| Área de preparación (*staging*) { .table-cl-secundario .table-text-bold } | Los cambios que hemos elegido para el próximo *commit* |
| Historial { .table-cl-secundario .table-text-bold } | Los *commits* ya confirmados, guardados en la carpeta oculta `.git` |

```text
Directorio de trabajo  ──git add──▶  Preparación  ──git commit──▶  Historial
```

Los comandos esenciales son:

| Comando { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué hace { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `git init` { .table-cl-secundario .table-text-bold } | Convierte la carpeta actual en un repositorio |
| `git status` { .table-cl-secundario .table-text-bold } | Muestra qué archivos han cambiado y cuáles están preparados |
| `git add .` { .table-cl-secundario .table-text-bold } | Prepara todos los cambios para el próximo *commit* |
| `git commit -m "Mensaje"` { .table-cl-secundario .table-text-bold } | Confirma los cambios preparados con un mensaje |
| `git log --oneline --graph` { .table-cl-secundario .table-text-bold } | Muestra el historial de forma compacta, con las ramas |
| `git restore archivo` { .table-cl-secundario .table-text-bold } | Descarta los cambios no confirmados de un archivo |

Durante el curso usaremos **SourceTree**, una interfaz gráfica que hace estas mismas operaciones con botones y muestra el historial como un gráfico. Conviene conocer también los comandos: son los mismos en cualquier equipo y en cualquier herramienta.

!!! importante "Qué no se guarda en el repositorio"

    El archivo `.gitignore` indica qué archivos debe ignorar Git. En un proyecto de Vite ya viene preparado e incluye `node_modules` (se regenera con `npm install`) y `dist` (se regenera con `npm run build`). Tampoco se versionan nunca contraseñas ni claves.

### 10.2. Buenos *commits*

Un historial útil se construye con *commits* **pequeños y con sentido**:

- Un *commit* por cada paso que deje el proyecto funcionando, no uno al final del día.
- Un mensaje que diga **qué** se ha hecho, en infinitivo y en pocas palabras: «Añadir el precio a las tarjetas», «Corregir el cálculo de entradas disponibles».
- Antes de confirmar, `git status` para revisar qué se va a incluir.

| Mensaje { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | ¿Útil? { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `cambios` | No: no dice nada |
| `arreglado` | No: ¿qué se ha arreglado? |
| `Añadir el contador de entradas vendidas` | Sí |
| `Corregir la suma del precio con gastos de envío` | Sí |

### 10.3. Ramas

Una **rama** es una línea de desarrollo independiente. Al crearla, parte del estado actual; los *commits* que hagamos en ella no afectan a las demás hasta que la **integremos** (*merge*).

```bash
git switch -c nueva-rama   # crea la rama y se sitúa en ella
git switch develop         # cambia a otra rama
git merge nueva-rama       # integra nueva-rama en la rama actual
git branch -d nueva-rama   # borra la rama ya integrada
```

Las ramas permiten trabajar en una funcionalidad sin estropear lo que ya funciona: si sale mal, basta con abandonar la rama.

### 10.4. El modelo Git Flow

**Git Flow** es una forma de organizar las ramas de un proyecto con unas reglas fijas. Es el modelo que seguiremos con FestWeb durante todo el curso:

| Rama { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Para qué sirve { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Nace de { .table-content .table-bg-principal .table-cl-secundario } | Se integra en { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| `main` { .table-cl-secundario .table-text-bold } | Versiones terminadas y publicables. Cada una lleva una etiqueta | — | — |
| `develop` { .table-cl-secundario .table-text-bold } | Integración: contiene todo lo terminado, pendiente de publicar | `main` | — |
| `feature/…` { .table-cl-secundario .table-text-bold } | Una funcionalidad nueva | `develop` | `develop` |
| `release/…` { .table-cl-secundario .table-text-bold } | Preparar una versión: solo pruebas y correcciones | `develop` | `main` y `develop` |
| `hotfix/…` { .table-cl-secundario .table-text-bold } | Corregir con urgencia un fallo de una versión publicada | `main` | `main` y `develop` |

```text
main     ●───────────────────────────────●  v0.1.0
          \                             /
develop    ●──────●────────────●───────●
                   \          /
feature/…           ●──●──●──●
```

Las reglas básicas son:

1. **Nunca se trabaja directamente en `main` ni en `develop`.** Todo cambio se hace en una rama `feature/`.
2. Cada funcionalidad **empieza** creando su rama desde `develop` y **termina** integrándola de nuevo en `develop`.
3. Cuando `develop` contiene todo lo previsto para una versión, se abre una rama `release/`, se prueba, se integra en `main` y se **etiqueta** con su número de versión.

!!! nota "`main` o `master`"

    En repositorios creados con versiones antiguas de Git o de SourceTree, la rama principal se llama `master`. Funciona exactamente igual: donde estos apuntes dicen `main`, usa el nombre que tenga tu repositorio.

### 10.5. Versiones y etiquetas

Una **etiqueta** (*tag*) marca un *commit* concreto con un nombre fijo, normalmente un número de versión. Usaremos el **versionado semántico** `MAYOR.MENOR.PARCHE`:

- **MAYOR** cambia cuando la aplicación deja de ser compatible con la anterior. Mientras FestWeb está en desarrollo, vale `0`.
- **MENOR** cambia al añadir funcionalidades. En FestWeb, una por unidad: `v0.1.0` al terminar la UP01, `v0.2.0` al terminar la UP02…
- **PARCHE** cambia al corregir fallos sin añadir nada: `v0.2.1`.

```bash
git tag -a v0.1.0 -m "FestWeb al final de la UP01"
```

### 10.6. Git Flow en FestWeb

Durante el curso seguiremos siempre las mismas convenciones:

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Convención { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Ejemplo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Rama de una actividad { .table-cl-secundario .table-text-bold } | `feature/aNN-NN-nombre-corto` | `feature/a02-01-datos-evento` |
| Versión de una unidad { .table-cl-secundario .table-text-bold } | `release/upNN` | `release/up02` |
| Etiqueta de una unidad { .table-cl-secundario .table-text-bold } | `v0.N.0` | `v0.2.0` |

Así se trabaja cada actividad, con SourceTree y con los comandos equivalentes:

| Momento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | En SourceTree { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Comandos equivalentes { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Empezar { .table-cl-secundario .table-text-bold } | **Git Flow → Iniciar nueva funcionalidad** | `git switch develop` · `git switch -c feature/…` |
| Durante | **Confirmar** (*Commit*) tras cada paso | `git add .` · `git commit -m "…"` |
| Terminar { .table-cl-secundario .table-text-bold } | **Git Flow → Finalizar funcionalidad** | `git switch develop` · `git merge --no-ff feature/…` · `git branch -d feature/…` |

La opción `--no-ff` crea siempre un *commit* de integración, para que en el historial se vea dónde empieza y dónde acaba cada actividad.

Y así se cierra cada unidad:

| Momento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | En SourceTree { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Comandos equivalentes { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Abrir la versión { .table-cl-secundario .table-text-bold } | **Git Flow → Iniciar nueva versión** | `git switch -c release/upNN develop` |
| Probar y corregir | **Confirmar** las correcciones | `npm run build` · `git commit` |
| Cerrar la versión { .table-cl-secundario .table-text-bold } | **Git Flow → Finalizar versión**, con la etiqueta | `git switch main` · `git merge --no-ff release/upNN` · `git tag -a v0.N.0` · `git switch develop` · `git merge --no-ff release/upNN` |

!!! example "Práctica guiada · Un repositorio de prueba"

    1. Crea una carpeta `prueba-git` con un archivo `notas.txt` y ábrela en SourceTree (**Crear** un repositorio local).
    2. Confirma el archivo con el mensaje «Crear las notas».
    3. Inicializa Git Flow (**Git Flow → Inicializar repositorio**) aceptando los nombres propuestos.
    4. Inicia la funcionalidad `primera-prueba`, añade una línea a `notas.txt`, confírmala y finaliza la funcionalidad.
    5. Observa el gráfico del historial: ¿en qué rama está tu cambio? ¿Ha llegado a `main`?

### Resumen de la sesión 3

- El código se incorpora con `<script>`, preferiblemente en un **archivo externo**. Un script convencional bloquea el análisis del HTML; `defer` y `type="module"` esperan a que el documento esté completo y respetan el orden; `async` se ejecuta en cuanto se descarga.
- Los **módulos** dividen el código en archivos que se comparten con `export` e `import`, tienen su propio ámbito, usan modo estricto y necesitan un servidor.
- Las **DevTools** permiten inspeccionar el documento, ver la consola, analizar la red y depurar con **puntos de interrupción**. Depurar es reproducir, formular una causa, inspeccionar y corregir la causa, no cambiar al azar.
- **Node.js** ejecuta las herramientas, **npm** gestiona dependencias y comandos, y **Vite** sirve el proyecto en desarrollo y lo prepara para publicar. `node_modules` y `dist` no se versionan.
- **ESLint**, **Prettier** y **TypeScript** mejoran la calidad, pero solo las **pruebas** detectan los errores lógicos.
- **Git** guarda la historia del proyecto en *commits*, con mensajes que dicen qué se ha hecho. Las **ramas** permiten desarrollar sin estropear lo que funciona.
- **Git Flow** organiza las ramas: `main` para las versiones, `develop` para la integración, `feature/` para cada funcionalidad y `release/` para preparar versiones. Nunca se trabaja directamente en `main` ni en `develop`.
- En FestWeb, cada actividad es una rama `feature/aNN-NN-…` y cada unidad termina con una versión `v0.N.0`.

### Autoevaluación de la sesión 3

Responde cada pregunta antes de abrir su solución.

??? question "1. Un script en `<head>` hace `document.querySelector("#comprar")` y obtiene `null`, aunque el botón existe. ¿Por qué? Da dos soluciones."

    Porque el script se ejecuta al encontrarlo, antes de que el navegador haya analizado el `<body>`: el botón todavía no está en el DOM. Soluciones: añadir `defer` (o usar `type="module"`), colocar el script al final de `<body>` o esperar al evento `DOMContentLoaded` (apartado 8.2).

??? question "2. Una página carga `utilidades.js` y después `main.js`, que usa funciones del primero. ¿Por qué no deben llevar `async`?"

    Porque `async` ejecuta cada script en cuanto termina de descargarse, sin respetar el orden. Si `main.js` llega antes, intentará usar funciones que aún no existen. `defer` o los módulos sí respetan el orden (apartado 8.2).

??? question "3. Abres `index.html` con doble clic y el módulo no se carga. ¿Qué ocurre?"

    Los módulos no funcionan con `file://`: necesitan un servidor web. Hay que abrir el proyecto con el servidor de Vite (`npm run dev`) (apartado 8.3).

??? question "4. ¿Por qué `node_modules` está en `.gitignore`?"

    Porque contiene las dependencias descargadas, que ocupan mucho y se pueden regenerar en cualquier momento con `npm install` a partir de `package.json` (apartados 9.4 y 10.1).

??? question "5. El programa del apartado 9.3 muestra `205`. ¿Qué panel de las DevTools usarías y qué buscarías?"

    El panel Fuentes, con un punto de interrupción en el `return`. En Ámbito se ve que `subtotal` vale `"20"`, una cadena, y por eso `+` concatena (apartado 9.3).

??? question "6. ¿Qué diferencia hay entre `git add` y `git commit`?"

    `git add` prepara los cambios elegidos en el área de preparación; `git commit` los confirma en el historial con un mensaje. Hasta el *commit*, los cambios no forman parte de la historia (apartado 10.1).

??? question "7. Según Git Flow, ¿de qué rama nace una funcionalidad nueva y en cuál se integra al terminar? ¿Puede integrarse directamente en `main`?"

    Nace de `develop` y se integra en `develop`. Nunca va directamente a `main`: a `main` solo llegan las versiones, a través de una rama `release/` (apartado 10.4).

??? question "8. Al terminar la UP02, FestWeb pasa de `v0.1.0` a `v0.2.0`. ¿Qué indica cada número? ¿Cuándo sería `v0.2.1`?"

    El `0` indica que la aplicación está en desarrollo, el `2` que se han añadido funcionalidades (las de la UP02) y el último `0` que no hay correcciones posteriores. Sería `v0.2.1` si se corrigiera un fallo de esa versión sin añadir nada nuevo (apartado 10.5).

!!! salto-pagina-pdf ""
