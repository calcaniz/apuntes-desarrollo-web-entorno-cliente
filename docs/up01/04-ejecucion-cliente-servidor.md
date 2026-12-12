---

title: UP01 · Arquitecturas y tecnologías de programación web en cliente · Ejecución en cliente y en servidor

---

En una aplicación web, el código se ejecuta en dos lugares: una parte en el navegador de la persona usuaria y otra en los sistemas que proporcionan el servicio. Cada entorno tiene sus capacidades:

- El **navegador** presenta la interfaz y responde al instante a las interacciones.
- El **servidor** protege los datos y realiza las operaciones que no se pueden confiar al cliente.
- Ambos se comunican mediante peticiones y respuestas, y muchas funcionalidades necesitan a los dos.

Decidir dónde se ejecuta cada operación es una de las decisiones fundamentales al diseñar una aplicación web.

!!! pregunta "Pregunta"

    Cuando una persona se inscribe en un evento de FestWeb, ¿basta con que su navegador cambie el botón a **Inscrito**, o hay que registrar la operación en algún otro lugar?

### 4.1. Código ejecutado en el navegador

El código que se ejecuta en el navegador se llama **código de cliente** o de ***front-end***. Se descarga de un servidor y se ejecuta en el dispositivo de la persona usuaria. El lenguaje que lo hace posible es **JavaScript**.

El código de cliente muestra la interfaz, detecta las acciones del usuario, abre y cierra menús, actualiza los elementos visibles, hace una primera comprobación de los formularios o filtra información ya descargada.

| Ventajas { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Inconvenientes { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| **Respuesta inmediata:** reacciona sin esperar al servidor. | **Se puede inspeccionar:** cualquiera ve el código con las herramientas de desarrollo. Nunca debe contener contraseñas ni claves. |
| **Menos carga para el servidor:** parte del trabajo lo hace cada dispositivo. | **Se puede modificar o saltar:** alguien con conocimientos puede cambiar su comportamiento o enviar peticiones sin pasar por la interfaz. |
| **Interfaces más interactivas:** se actualiza solo lo que cambia. | **Está limitado:** el navegador restringe lo que puede hacer para proteger a la persona y a su equipo. |

### 4.2. Código ejecutado en el servidor

El código de servidor forma el ***back-end***. No se descarga al navegador: permanece en sistemas controlados por la organización responsable del servicio. Sus tareas habituales son:

- Autenticar a las personas usuarias y comprobar sus permisos.
- Aplicar las **reglas de negocio**: por ejemplo, que no se vendan más entradas que el aforo.
- Consultar y modificar la base de datos.
- Procesar pagos y registrar operaciones.
- Coordinarse con servicios externos y enviar correos.
- Devolver recursos o datos al cliente.

| Ventajas { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Inconvenientes { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| **Entorno controlado:** la organización decide el software, la configuración y los permisos. | **Necesita comunicación:** el cliente envía una petición y espera la respuesta. |
| **Datos protegidos:** puede usar credenciales que nunca llegan al navegador. | **Latencia:** el tiempo de respuesta depende de la red y de la carga del servidor. |
| **Reglas comunes:** se aplican igual sea cual sea el dispositivo. | **Consume recursos:** cada petición usa procesador, memoria y conexiones. |
| **Persistencia compartida:** lo que se guarda está disponible desde cualquier dispositivo. | **Disponibilidad:** si el servidor cae, la aplicación deja de funcionar total o parcialmente. |

!!! peligro "El cliente no es un entorno de confianza"

    Todo lo que se ejecuta en el navegador puede ser leído y alterado. Por eso la validación del cliente **mejora la experiencia** (avisa al momento de un error), pero la validación del servidor es la que **garantiza** que los datos son correctos. Las dos son necesarias.

### 4.3. Repartir el trabajo entre cliente y servidor

Para decidir dónde va una tarea, conviene hacerse tres preguntas:

1. ¿Necesita datos compartidos o protegidos, o debe quedar registrada? → **servidor**.
2. ¿Solo afecta a lo que ve esta persona en este momento? → **cliente**.
3. ¿Mejora la experiencia comprobarla al momento, pero también hay que garantizarla? → **ambos**.

| Tarea en FestWeb { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Dónde { .table-content .table-bg-principal .table-cl-secundario } | Por qué { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Abrir el menú de navegación | Cliente | Solo cambia la interfaz de esta persona |
| Cambiar entre modo claro y oscuro | Cliente | Preferencia visual; se puede guardar en el propio navegador |
| Comprobar que un correo contiene `@` | Ambos | Avisar al momento y garantizar el dato |
| Comprobar que el correo no está ya registrado | Servidor | Necesita la base de datos de usuarios |
| Mostrar el total provisional de una compra | Cliente | Información orientativa mientras se elige |
| Registrar el importe definitivo y cobrar | Servidor | Operación protegida que debe quedar registrada |
| Comprobar la contraseña | Servidor | Las credenciales nunca se comparan en el navegador |

### 4.4. Arquitectura combinada y aplicaciones SPA

Las aplicaciones actuales usan una **arquitectura combinada** en la que cliente y servidor colaboran continuamente:

1. **Carga inicial:** el navegador descarga los recursos fundamentales.
2. **Ejecución e interacción:** el código del cliente responde a las acciones de la persona.
3. **Comunicación posterior:** cuando necesita información nueva o debe registrar una operación, el cliente se comunica con el servidor.
4. **Actualización de la interfaz:** con la respuesta, el cliente actualiza solo los elementos necesarios.

Una **SPA** (*Single Page Application*) lleva esta idea al extremo: carga un único documento y modifica su contenido a medida que la persona navega. No significa que tenga una sola pantalla: puede tener muchas vistas, pero no pide un documento HTML nuevo para cada cambio. FestWeb acabará siendo una SPA construida con Vue.

!!! example "Práctica guiada · ¿Dónde va cada tarea?"

    Decide si estas operaciones deben hacerse en el cliente, en el servidor o en ambos, usando las tres preguntas del apartado 4.3:

    1. Mostrar una animación al pasar el ratón por una tarjeta.
    2. Comprobar que quedan entradas antes de confirmar una compra.
    3. Ordenar los eventos ya descargados por fecha.
    4. Enviar el correo de confirmación de una inscripción.
    5. Avisar de que el campo «Nombre» está vacío.

### Resumen de la sesión 1

- Una **aplicación web** se usa desde el navegador mediante una URL y combina presentación, interacción y procesamiento. Se diferencia de una página (un documento) y de un sitio (un conjunto de páginas) por el peso de la interacción.
- Un contenido es **estático** si se entrega igual a todo el mundo y **dinámico** si se genera según los datos o las circunstancias. La clasificación se aplica a cada parte de la aplicación.
- Frente a las de escritorio, las aplicaciones web no se instalan, se actualizan de forma centralizada y funcionan en cualquier sistema, pero dependen de la red y del navegador.
- En el modelo **cliente-servidor**, el navegador pide recursos y el servidor los entrega. Participan además la red, la aplicación del servidor, la base de datos y los servicios externos.
- La comunicación se basa en **peticiones y respuestas** con un código de estado. Cargar una página genera muchas peticiones, y las aplicaciones actuales pueden pedir solo datos.
- Una **URL** tiene protocolo, dominio, puerto, ruta, parámetros y fragmento.
- El código de **cliente** responde al instante pero se puede ver y modificar; el de **servidor** protege los datos y aplica las reglas de negocio. La validación del cliente mejora la experiencia; la del servidor la garantiza.

### Autoevaluación de la sesión 1

Responde cada pregunta antes de abrir su solución.

??? question "1. FestWeb muestra el aviso legal y el listado de eventos. ¿Cuál es estático y cuál dinámico? ¿Por qué?"

    El aviso legal es estático: es igual para todo el mundo y no depende de ningún dato. El listado es dinámico: depende de los eventos publicados y de los filtros que haya elegido cada persona (apartado 2.3).

??? question "2. ¿Por qué una aplicación web se puede actualizar «para todos a la vez» y una de escritorio no?"

    Porque el código de la aplicación web está en el servidor: la próxima vez que alguien la abre, el navegador descarga la versión nueva. Una aplicación de escritorio está instalada en cada equipo y hay que actualizar cada instalación (apartado 2.4).

??? question "3. Al abrir una página, el panel Red muestra 40 peticiones. ¿Cómo es posible si solo has pedido una dirección?"

    El navegador pide primero el documento HTML y, al analizarlo, descubre los demás recursos que necesita: hojas de estilo, scripts, imágenes y fuentes. Cada uno es una petición distinta (apartado 3.3).

??? question "4. En `https://festweb.es/eventos?categoria=teatro#resultados`, ¿qué puerto se usa y qué parte no se envía al servidor?"

    El puerto 443, el predeterminado de HTTPS, aunque no aparezca. El fragmento `#resultados` no se envía al servidor: lo usa el navegador para situarse en una parte de la página (apartado 3.4).

??? question "5. ¿Por qué el navegador no debe conectarse directamente a la base de datos de FestWeb?"

    Porque para hacerlo necesitaría las credenciales de la base de datos, y todo lo que llega al navegador se puede inspeccionar. Cualquiera podría leerlas y acceder a todos los datos. El acceso lo hace la aplicación del servidor, que comprueba permisos y aplica las reglas (apartados 3.2 y 4.2).

??? question "6. El formulario de inscripción comprueba en el navegador que el correo tiene `@`. ¿Hace falta comprobarlo también en el servidor?"

    Sí. El código del cliente se puede modificar o saltar, y alguien podría enviar la petición sin pasar por el formulario. La comprobación del cliente mejora la experiencia; la del servidor garantiza el dato (apartado 4.2).

??? question "7. Tras pulsar **Inscribirme**, el botón cambia a **Inscrito**, pero al recargar vuelve a decir **Inscribirme**. ¿Qué ha pasado?"

    El cambio se ha hecho solo en la interfaz del cliente y la inscripción no se ha registrado en el servidor. Una respuesta visual del cliente no garantiza que la operación se haya guardado (apartados 4.1 y 4.4).

??? question "8. ¿Qué significa que FestWeb será una SPA? ¿Tendrá una sola pantalla?"

    Que cargará un único documento y actualizará su contenido a medida que la persona navega, sin pedir un HTML completo para cada vista. Tendrá muchas pantallas (catálogo, detalle, inscripciones), pero todas se construyen dentro del mismo documento (apartado 4.4).

!!! salto-pagina-pdf ""
