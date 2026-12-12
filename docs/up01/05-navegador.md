---

title: UP01 · Arquitecturas y tecnologías de programación web en cliente · El navegador como entorno de ejecución

---

!!! abstract "Sesión 2 · El navegador y las tecnologías del cliente"

    **Apartados:** 5. El navegador como entorno de ejecución · 6. Tecnologías del desarrollo en cliente · 7. Programación mediante guiones

    **Al terminar la sesión serás capaz de:**

    - Describir los componentes de un navegador y cómo construye una página a partir de HTML y CSS.
    - Distinguir el lenguaje JavaScript de las APIs que le proporciona el navegador.
    - Explicar la política del mismo origen y por qué el cliente no es un entorno de confianza.
    - Relacionar HTML, CSS, JavaScript, TypeScript, los frameworks y las herramientas de construcción con su función.
    - Reconocer las particularidades de la programación mediante guiones y sus tipos de errores.

    **Actividad de la sesión:** A01.02. FestWeb en el navegador.

El navegador no se limita a mostrar documentos: solicita recursos, interpreta HTML y CSS, ejecuta JavaScript, dibuja la interfaz y protege a la persona usuaria. Es el **entorno de ejecución** de todo el código que programaremos en el curso.

!!! pregunta "Pregunta"

    Si el navegador solo mostrara documentos, ¿podría FestWeb filtrar eventos, validar formularios o actualizar el catálogo sin recargar la página?

### 5.1. Funciones del navegador

Un navegador realiza de forma coordinada estas tareas:

1. Interpreta una URL y localiza el recurso.
2. Se comunica con los servidores y descarga HTML, CSS, JavaScript, imágenes o datos.
3. Construye y dibuja la página.
4. Ejecuta JavaScript y gestiona las interacciones.
5. Guarda determinados datos en el dispositivo.
6. Aplica restricciones de seguridad y gestiona permisos.

### 5.2. Componentes de un navegador

| Componente { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Función { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Interfaz de usuario { .table-cl-secundario .table-text-bold } | Barra de direcciones, pestañas, botones y menús |
| Motor del navegador { .table-cl-secundario .table-text-bold } | Coordina los demás componentes y la navegación |
| Motor de renderizado { .table-cl-secundario .table-text-bold } | Interpreta HTML y CSS y genera la representación visual |
| Motor JavaScript { .table-cl-secundario .table-text-bold } | Analiza y ejecuta el código JavaScript |
| Módulo de red { .table-cl-secundario .table-text-bold } | Gestiona peticiones, respuestas, caché y cookies |
| Almacenamiento { .table-cl-secundario .table-text-bold } | Guarda información en el dispositivo |
| Seguridad { .table-cl-secundario .table-text-bold } | Aplica aislamiento, permisos y restricciones |
| Herramientas de desarrollo { .table-cl-secundario .table-text-bold } | Permiten inspeccionar y depurar la aplicación |

Los motores más utilizados son:

| Navegadores { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Motor de renderizado { .table-content .table-bg-principal .table-cl-secundario } | Motor JavaScript { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Chrome, Edge y Opera | Blink | V8 |
| Firefox | Gecko | SpiderMonkey |
| Safari | WebKit | JavaScriptCore |

Navegador, motor de renderizado y motor JavaScript no son lo mismo: Chrome y Edge son navegadores distintos que comparten los mismos motores. Y el motor V8 también se usa fuera del navegador, en Node.js.

### 5.3. Cómo se construye una página

El navegador transforma los recursos recibidos en lo que vemos en pantalla siguiendo estas fases:

1. **DOM:** a partir del HTML construye un árbol con todos los elementos del documento.
2. **CSSOM:** a partir del CSS construye otro árbol con las reglas de estilo.
3. **Árbol de renderizado** (*render tree*): combina los elementos **visibles** con sus estilos.
4. **Disposición** (*layout*): calcula el tamaño y la posición de cada elemento.
5. **Pintado y composición** (*paint*): dibuja los elementos y combina las capas en pantalla.

```text
HTML → DOM ───────┐
                  ├→ Árbol de renderizado → Disposición → Pintado
CSS  → CSSOM ─────┘
```

JavaScript puede modificar el DOM o los estilos. Cuando el cambio afecta a lo que se ve, el navegador repite las fases necesarias: cambiar un color solo obliga a repintar; cambiar un tamaño obliga a recalcular la disposición.

!!! importante "El DOM no es la imagen de la página"

    El DOM representa el documento, no lo que se ve. Un elemento con `display: none` existe en el DOM pero no entra en el árbol de renderizado. En la UP04 aprenderemos a recorrer y modificar el DOM desde JavaScript.

### 5.4. Las APIs del navegador

JavaScript aporta el **lenguaje**: variables, operadores, condiciones, bucles, funciones. Es el **navegador** quien le añade objetos y **APIs** para interactuar con la página, la red o el dispositivo:

| API { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Para qué sirve { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| DOM { .table-cl-secundario .table-text-bold } | Consultar y modificar el documento |
| Eventos { .table-cl-secundario .table-text-bold } | Responder a las acciones de la persona o del navegador |
| Web Storage { .table-cl-secundario .table-text-bold } | Guardar preferencias y datos sencillos |
| Fetch { .table-cl-secundario .table-text-bold } | Intercambiar datos con servidores |
| Geolocalización { .table-cl-secundario .table-text-bold } | Solicitar la ubicación del dispositivo |
| Multimedia { .table-cl-secundario .table-text-bold } | Usar audio, vídeo, cámara o micrófono |
| Notificaciones { .table-cl-secundario .table-text-bold } | Mostrar avisos, con autorización |

```js
const boton = document.querySelector("#inscribirse");

boton.addEventListener("click", () => {
  console.log("Inscripción solicitada");
});
```

En este ejemplo, `const` y la función flecha son del lenguaje; `document`, `querySelector()` y `addEventListener()` los proporciona el navegador. Por eso este código no funciona en Node.js, que no tiene documento.

Antes de usar una API conviene comprobar que existe:

```js
if ("geolocation" in navigator) {
  console.log("Geolocalización disponible");
}
```

### 5.5. Seguridad y aislamiento

El navegador ejecuta código descargado de Internet, así que lo encierra en un entorno restringido o ***sandbox***: un script no puede leer libremente los archivos del equipo, abrir programas ni acceder a la cámara o al micrófono sin permiso.

Además, el navegador aísla los sitios entre sí mediante el **origen**, formado por **protocolo, dominio y puerto**. Dos URL tienen el mismo origen solo si coinciden los tres:

| URL comparada con `https://festweb.es` { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | ¿Mismo origen? { .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `https://festweb.es/eventos` | Sí: solo cambia la ruta |
| `http://festweb.es` | No: cambia el protocolo |
| `https://api.festweb.es` | No: cambia el dominio |
| `https://festweb.es:8443` | No: cambia el puerto |

La **política del mismo origen** impide que una página lea la información de otro origen. Cuando un servicio quiere permitirlo, lo indica con **CORS**: unas cabeceras en sus respuestas que dicen qué orígenes pueden leerlas.

Otras medidas del navegador:

- Las capacidades sensibles (ubicación, cámara, notificaciones) piden **permiso** a la persona.
- Algunas APIs solo funcionan en **contextos seguros** (HTTPS o `localhost`).

!!! peligro "Nada secreto en el código del cliente"

    El código JavaScript puede leerse y modificarse desde las herramientas de desarrollo. Nunca debe contener contraseñas, credenciales ni claves secretas, y las reglas importantes deben comprobarse también en el servidor.

### 5.6. Interpretación y compilación JIT

JavaScript se ha descrito tradicionalmente como un lenguaje **interpretado**. Pero los motores actuales empiezan a ejecutar el código enseguida y, mientras tanto, detectan las partes que se ejecutan muchas veces y las **compilan** a código máquina optimizado. Esta técnica se llama **compilación JIT** (*Just in Time*, «justo a tiempo»).

Por eso es más preciso decir que los motores modernos combinan interpretación y compilación durante la ejecución.

### 5.7. Compatibilidad y estándares

Los **estándares** permiten que HTML, CSS y JavaScript funcionen igual en navegadores distintos. Los elaboran organismos como el **W3C**, el **WHATWG** (HTML y DOM) y **Ecma International** (JavaScript, con el estándar ECMAScript).

Los navegadores no incorporan las novedades a la vez. Por eso:

- Usaremos tecnologías estandarizadas.
- Comprobaremos si una característica está disponible (por ejemplo, en *Can I use*).
- Ofreceremos alternativas cuando sea posible.
- Probaremos la aplicación en los navegadores y dispositivos más usados.

!!! example "Práctica guiada · El navegador por dentro"

    1. Abre cualquier página y las herramientas de desarrollo. En el panel **Elementos** (*Elements*), busca un elemento y añádele `display: none` en el panel de estilos. ¿Sigue en el árbol? ¿Se ve?
    2. En el panel **Consola**, escribe `typeof document` y `typeof navigator`. Son objetos que proporciona el navegador.
    3. Escribe `location.origin`. ¿Qué tres partes forman el origen de la página?
    4. Escribe `"geolocation" in navigator`. ¿Tiene tu navegador esa API?

!!! salto-pagina-pdf ""
