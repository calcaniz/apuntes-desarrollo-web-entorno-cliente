---

title: UP01 · Arquitecturas y tecnologías de programación web en cliente · Aplicaciones web

---

!!! abstract "Sesión 1 · Aplicaciones web y arquitectura"

    **Apartados:** 2. Aplicaciones web · 3. Arquitectura de una aplicación web · 4. Ejecución en cliente y en servidor

    **Al terminar la sesión serás capaz de:**

    - Distinguir una página, un sitio y una aplicación web, y un contenido estático de uno dinámico.
    - Comparar las aplicaciones web con las de escritorio.
    - Describir los elementos de una aplicación web y el recorrido de una petición.
    - Analizar las partes de una URL.
    - Decidir si una tarea debe ejecutarse en el cliente, en el servidor o en ambos.

    **Actividad de la sesión:** A01.01. Anatomía de FestWeb.

Antes de programar una aplicación web conviene saber qué es exactamente, en qué se diferencia de una simple página y de un programa instalado, y qué tipos de contenido maneja. Lo veremos con FestWeb como ejemplo.

### 2.1. ¿Qué es una aplicación web?

Una **aplicación web** es un programa al que se accede mediante un navegador y que permite consultar información, introducir datos o realizar acciones. A diferencia de un programa tradicional, normalmente no hay que descargarlo ni instalarlo: basta con escribir una dirección y el navegador descarga los recursos que necesita para mostrarla.

Son aplicaciones web una tienda en línea, la plataforma Aules, un servicio de correo, la banca en línea, un sistema de reservas, una red social, una herramienta de gestión de proyectos o un portal de inscripción en carreras populares.

Una aplicación web suele tener estas características:

- Se accede a ella mediante una dirección o **URL**.
- Utiliza el **navegador** como entorno de ejecución.
- Se comunica con uno o varios **servidores**.
- Permite interactuar con información o servicios.
- Se actualiza sin reinstalar nada: la próxima vez que se abre, el navegador descarga la versión nueva.
- Funciona en dispositivos y sistemas operativos diferentes.
- Guarda información en el propio dispositivo, en un servidor o en ambos.

### 2.2. Página web, sitio web y aplicación web

En el lenguaje cotidiano se usan como sinónimos, pero no significan lo mismo:

- Una **página web** es un documento individual al que se accede mediante una dirección concreta. Puede contener textos, imágenes, vídeos o elementos interactivos.
- Un **sitio web** es un conjunto organizado de páginas y recursos relacionados, con un mismo dominio y una finalidad común. FestWeb tendrá una página de inicio, un listado de eventos, una página de detalle por evento y una de contacto: son páginas distintas del mismo sitio.
- Una **aplicación web** es un sitio en el que la interacción y el procesamiento de información tienen un peso importante. No se limita a que la persona lea: permite buscar, filtrar, introducir datos o comprar.

| Concepto { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué es { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Ejemplo en FestWeb { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Página web { .table-cl-secundario .table-text-bold } | Documento individual | Detalle de un evento |
| Sitio web { .table-cl-secundario .table-text-bold } | Conjunto de páginas relacionadas | Todo el portal |
| Aplicación web { .table-cl-secundario .table-text-bold } | Sitio con interacción y procesamiento | Búsqueda, registro e inscripción |

FestWeb es una **aplicación web** porque no se limitará a publicar información sobre eventos: permitirá buscar, filtrar, registrarse, inscribirse y gestionar las inscripciones.

!!! pregunta "Pregunta"

    ¿Un periódico digital es un sitio web o una aplicación web? ¿Cambiaría la respuesta si permite iniciar sesión, personalizar las noticias, guardar artículos y publicar comentarios?

### 2.3. Contenido estático y dinámico

Las aplicaciones también se diferencian por cómo generan su contenido:

- Un contenido es **estático** cuando se entrega al navegador tal como está guardado en el servidor. Si varias personas lo piden, todas reciben lo mismo: una página de presentación, el aviso legal o el logotipo. Que un contenido sea estático no significa que no tenga estilos, animaciones o algún comportamiento sencillo; significa que no se genera para cada petición.
- Un contenido es **dinámico** cuando se genera o cambia según los datos o las circunstancias: la persona que ha iniciado sesión, lo que hay en la base de datos, los criterios de búsqueda o las acciones del usuario.

Una aplicación no es estática o dinámica en bloque: la clasificación se aplica a **cada parte**. En FestWeb, el aviso legal es estático y el listado de eventos, que depende de los eventos publicados y de los filtros elegidos, es dinámico.

!!! example "Práctica guiada · Estático o dinámico"

    Clasifica estas partes de FestWeb y justifica cada respuesta con una frase: aviso legal, listado de eventos, perfil personal, logotipo, historial de inscripciones, política de privacidad, número de entradas disponibles.

    Después piensa en dos partes más de FestWeb, una estática y otra dinámica.

### 2.4. Aplicaciones web y aplicaciones de escritorio

Una **aplicación de escritorio** se ejecuta directamente sobre el sistema operativo y normalmente hay que instalarla. Una **aplicación web** se usa desde el navegador y obtiene sus recursos a través de la red.

| Aspecto { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Aplicación web { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Aplicación de escritorio { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Acceso | Navegador y URL | Programa instalado |
| Instalación | Normalmente no requiere | Normalmente necesaria |
| Actualización | En el servidor, para todos a la vez | Hay que actualizar cada instalación |
| Compatibilidad | Cualquier sistema con un navegador actual | Puede depender del sistema operativo |
| Conexión | Suele necesitarla, al menos al empezar | Puede funcionar sin conexión |
| Acceso al dispositivo | Limitado y controlado por el navegador | Generalmente más amplio |
| Distribución | Mediante una URL | Instaladores o tiendas de aplicaciones |
| Código | Una parte se descarga al navegador | Está instalado en el equipo |

**Ventajas** habituales de las aplicaciones web: acceso desde cualquier dispositivo, distribución con una simple URL, actualización centralizada, menor dependencia del sistema operativo e integración sencilla con otros servicios de Internet.

**Desventajas** habituales: dependencia de la conexión, restricciones de seguridad del navegador, diferencias entre navegadores y dispositivos, acceso limitado al sistema operativo y necesidad de proteger las comunicaciones y los datos.

La frontera entre ambos modelos es cada vez menos rígida. Algunas aplicaciones web se pueden instalar, funcionan parcialmente sin conexión o acceden de forma controlada a la cámara o la ubicación. Y muchas aplicaciones de escritorio, como Visual Studio Code, están construidas con tecnologías web.

!!! salto-pagina-pdf ""
