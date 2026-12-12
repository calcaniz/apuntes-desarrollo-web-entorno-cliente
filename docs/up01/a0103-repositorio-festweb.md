---

title: A01.03 · El repositorio de FestWeb

---

## A01.03. El repositorio de FestWeb

En esta actividad crearemos el proyecto de FestWeb que nos acompañará el resto del curso: un proyecto de Vite con la página inicial de FestWeb, guardado en un repositorio de Git organizado con **Git Flow**. Desarrollaremos la propia actividad en su primera rama `feature/` y terminaremos publicando la versión `v0.1.0`.

Es la actividad de la **sesión 3** y pone en práctica los apartados 8 a 10. Se realizará mediante **programación guiada** durante la sesión síncrona. Antes de tocar el proyecto ensayaremos en el **Laboratorio de herramientas**, cuyo último bloque simula exactamente los comandos de Git que harás después.

!!! info "El proyecto de todo el curso"

    Lo que crees hoy no se copiará ni se volverá a crear: a partir de la UP02, cada actividad empezará con una rama `feature/` nueva en este mismo repositorio, y cada unidad terminará con una versión etiquetada.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 3 · Integración y herramientas (apartados 8 a 10) |
| Criterios | CE01-e, CE01-f |
| Duración | 2 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Visual Studio Code, Node.js, npm, Vite, Git, SourceTree, DevTools y Laboratorio de herramientas |
| Punto de partida | Equipo con Node.js, Git y SourceTree instalados |
| Resultado | Repositorio de FestWeb con `main`, `develop`, la A01.03 integrada y la versión `v0.1.0` |
| Entrega | Informe PDF del laboratorio, archivo del proyecto `FestWeb_UP01_Nombre_Apellido.json` y captura del historial del repositorio, en Aules |

### 2. Ensayar en el laboratorio

[Abrir el laboratorio en una pestaña nueva](../assets/up01/laboratorio-herramientas.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up01/laboratorio-herramientas.html"
        title="Laboratorio de herramientas: el repositorio de FestWeb"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Integración | Elegir el mecanismo de carga de cada script y enlazar los módulos de FestWeb. |
| 2. Herramientas | Relacionar tareas con paneles de las DevTools y con comandos de npm, y responder sobre depuración. |
| 3. Git | Valorar mensajes de commit, elegir la rama de Git Flow de cada tarea y responder sobre versiones. |
| 4. Git Flow en FestWeb | Escribir la secuencia de comandos de Git de los pasos 4 a 8 de esta actividad. |

El bloque 4 tiene un **simulador de Git**: escribe un comando por línea y el laboratorio reconstruye el historial, comprueba que sigue Git Flow y te lo muestra como lo haría `git log`. Cuando lo superes, tendrás la secuencia exacta que vas a ejecutar en tu proyecto.

Cuando termines, descarga desde la pestaña **Informe** el PDF (`A01.03_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto (`FestWeb_UP01_Nombre_Apellido.json`).

### 3. Crear el proyecto con Vite

Abre un terminal en la carpeta donde guardes tus proyectos del curso y crea el proyecto con la plantilla de JavaScript sin framework:

```bash
npm create vite@latest festweb -- --template vanilla
cd festweb
npm install
npm run dev
```

Abre la dirección que indica el terminal (normalmente `http://localhost:5173`) y comprueba que aparece la página de bienvenida de Vite. Después abre la carpeta `festweb` completa en Visual Studio Code.

### 4. Crear el repositorio y Git Flow

Antes de cambiar nada, guarda el estado inicial. Comprueba primero que el archivo `.gitignore` que ha creado Vite contiene `node_modules` y `dist`.

En SourceTree, elige **Crear** un repositorio local sobre la carpeta `festweb`. Confirma todos los archivos con el mensaje «Proyecto inicial de FestWeb». Después pulsa **Git Flow → Inicializar repositorio** y acepta los nombres propuestos: rama de producción `main` (o `master`), de desarrollo `develop` y prefijos `feature/`, `release/` y `hotfix/`.

Con comandos, sería:

```bash
git init -b main
git add .
git commit -m "Proyecto inicial de FestWeb"
git switch -c develop
```

### 5. Empezar la funcionalidad de la actividad

En SourceTree: **Git Flow → Iniciar nueva funcionalidad** con el nombre `a01-03-repositorio-festweb`. Con comandos:

```bash
git switch -c feature/a01-03-repositorio-festweb
```

A partir de aquí, confirma los cambios al terminar cada paso.

### 6. Incorporar la página de FestWeb

Descarga la página inicial de FestWeb, con su HTML, sus estilos y las imágenes de los tres primeros eventos:

[Descargar la página inicial de FestWeb](../recursos/festweb-inicial.zip){ .md-button .md-button--primary download }

1. Sustituye `index.html` y `src/style.css` por los del archivo descargado y copia la carpeta `src/assets`.
2. Borra los archivos de la plantilla que ya no se usan: `src/counter.js` y `src/javascript.svg`.
3. Crea `src/configuracion.js`:

    ```js
    export const nombreAplicacion = "FestWeb";
    ```

4. Sustituye el contenido de `src/main.js`:

    ```js
    import "./style.css";
    import { nombreAplicacion } from "./configuracion.js";

    console.log(`${nombreAplicacion} se ha cargado`);
    ```

5. Comprueba en el navegador que se ven las tres tarjetas y, en la consola de las DevTools, el mensaje «FestWeb se ha cargado».

`index.html` carga `src/main.js` con `type="module"` (apartado 8.3), y `main.js` importa la configuración y los estilos. Confirma los cambios, por ejemplo en dos commits: «Incorporar la página inicial de FestWeb» y «Cargar la configuración como módulo».

### 7. Comprobar con las DevTools

1. En el panel **Red**, recarga y busca `main.js` y `configuracion.js`. ¿En qué orden se descargan? ¿Por qué hace falta descargar `configuracion.js` si no aparece en `index.html`?
2. En el panel **Fuentes**, abre `main.js` y pon un punto de interrupción en la línea del `console.log`. Recarga: la ejecución se detiene. En **Ámbito**, comprueba el valor de `nombreAplicacion`.
3. En el panel **Elementos**, cambia el texto de un título de evento y recarga. ¿Se conserva el cambio? ¿Por qué?

### 8. Finalizar la funcionalidad y publicar la versión

Con `git status` limpio, finaliza la funcionalidad (**Git Flow → Finalizar funcionalidad**). Comprueba en el gráfico de SourceTree que la rama se ha integrado en `develop` y ha desaparecido.

Después publica la versión de la unidad: **Git Flow → Iniciar nueva versión** con el nombre `up01`. En la rama `release/up01`, comprueba que el proyecto se compila:

```bash
npm run build
npm run preview
```

Abre la dirección que indica el terminal y verifica que la página funciona. Después **Git Flow → Finalizar versión** con la etiqueta `v0.1.0`. Los comandos equivalentes son los de la tabla de cierre del apartado 10.6, los mismos que escribiste en el simulador.

Por último, comprueba el historial:

```bash
git log --oneline --graph --all
```

Haz una captura del gráfico de SourceTree o de la salida de este comando para la entrega. Deben verse `main` con la etiqueta `v0.1.0`, `develop` y los commits de integración de la funcionalidad y de la versión.

### 9. Resultado esperado

Al finalizar la actividad:

- El proyecto `festweb` muestra la página inicial con sus tres eventos y escribe «FestWeb se ha cargado» en la consola.
- `main.js` se carga como módulo e importa `configuracion.js`.
- El repositorio tiene `main` y `develop`; la rama `feature/a01-03-repositorio-festweb` está integrada en `develop` y borrada.
- `main` tiene la versión `v0.1.0` etiquetada.
- El informe del laboratorio, el archivo del proyecto y la captura del historial están entregados en Aules.

### 10. Cierre de la actividad

Responde brevemente:

1. ¿Por qué hemos hecho el primer commit antes de iniciar Git Flow, y no después de incorporar la página?
2. ¿Qué pasaría si borraras `type="module"` del `<script>` de `index.html`?
3. ¿Por qué `node_modules` y `dist` no están en el repositorio? ¿Cómo los recuperaría otra persona que clonara tu proyecto?
4. Si mañana descubres un error en la versión `v0.1.0`, ¿en qué tipo de rama lo corregirías y qué número tendría la versión corregida?
