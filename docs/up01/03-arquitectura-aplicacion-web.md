---

title: UP01 · Arquitecturas y tecnologías de programación web en cliente · Arquitectura de una aplicación web

---

Una aplicación web no se ejecuta en un único lugar: funciona gracias a varios componentes conectados por una red. Cuando alguien abre FestWeb, el navegador pide los recursos necesarios, los recibe, los procesa y muestra la interfaz. Más tarde, al consultar eventos o inscribirse, puede necesitar enviar nuevas peticiones al servidor.

Conocer este recorrido permite responder a preguntas clave: qué elementos forman la aplicación, dónde está la información, qué hace el navegador, qué necesita un servidor y cómo viajan las peticiones y las respuestas.

### 3.1. El modelo cliente-servidor

La mayoría de las aplicaciones web siguen una arquitectura **cliente-servidor**, en la que varios programas se reparten el trabajo:

- El **cliente** solicita un recurso o un servicio. En una aplicación web suele ser el **navegador**: permite introducir una dirección, solicita los recursos, interpreta los archivos recibidos y muestra la interfaz.
- El **servidor** recibe las peticiones de los clientes y proporciona lo que se le pide: entrega los archivos HTML, CSS o JavaScript, busca información en una base de datos o comprueba las credenciales de una persona.

![Esquema de la comunicación entre cliente y servidor](../assets/up01/up01-4.jpg){ .imagen-centrada }

Un mismo servidor atiende a muchos clientes a la vez, y un mismo cliente puede hablar con varios servidores: el de la aplicación, el de un servicio de mapas o el de una pasarela de pago.

### 3.2. Elementos de una aplicación web

En una aplicación real participan más elementos que el cliente y el servidor:

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Función { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | En FestWeb { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Usuario { .table-cl-secundario .table-text-bold } | Persona que utiliza la aplicación y origina las interacciones | Quien busca un concierto |
| Dispositivo { .table-cl-secundario .table-text-bold } | Equipo desde el que se accede | Móvil, tableta u ordenador |
| Navegador { .table-cl-secundario .table-text-bold } | Programa que actúa como cliente web | Chrome, Firefox, Safari |
| Red { .table-cl-secundario .table-text-bold } | Permite la comunicación entre cliente y servidor | Internet |
| Servidor web { .table-cl-secundario .table-text-bold } | Recibe peticiones y entrega recursos | Entrega `index.html` y las imágenes |
| Aplicación del servidor { .table-cl-secundario .table-text-bold } | Procesa las operaciones que no se hacen en el navegador | Registra una inscripción |
| Base de datos { .table-cl-secundario .table-text-bold } | Guarda de forma organizada la información persistente | Eventos, usuarios e inscripciones |
| Servicios externos { .table-cl-secundario .table-text-bold } | Servicios de terceros que usa la aplicación | Pagos, mapas, envío de correos |

!!! pregunta "Pregunta"

    Si FestWeb muestra la previsión meteorológica de una carrera, ¿tiene que guardarla en su propia base de datos o puede pedírsela a otro servicio?

### 3.3. Peticiones y respuestas

La comunicación entre cliente y servidor se organiza en **peticiones** y **respuestas**:

- Una **petición** es el mensaje que envía el cliente para pedir un recurso o una operación: obtener una página, descargar una imagen, cargar una hoja de estilos o registrar una inscripción.
- Una **respuesta** es el mensaje que devuelve el servidor después de procesar la petición. Contiene el recurso o los datos pedidos y un **código de estado** que indica el resultado: `200` (correcto), `404` (no encontrado) o `500` (error del servidor), entre otros.

![Esquema de una petición y su respuesta](../assets/up01/up01-5.jpg){ .imagen-centrada }

Al visitar una dirección, el navegador no recibe todo en una única respuesta. Primero pide el documento HTML, lo analiza y descubre que necesita otros recursos: hojas de estilo, scripts, imágenes, fuentes. **Cargar una sola página puede originar decenas de peticiones.**

Antes, las aplicaciones web pedían una página completa cada vez que la persona hacía algo. Hoy también pueden pedir **solo los datos** que necesitan y actualizar una parte de la interfaz sin recargar el documento. Esta capacidad será la base de la comunicación asíncrona que veremos más adelante en el curso.

!!! example "Práctica guiada · Contar las peticiones de una página"

    1. Abre una web que uses a menudo y pulsa <kbd>F12</kbd> para abrir las herramientas de desarrollo.
    2. Entra en el panel **Red** (*Network*) y recarga la página con <kbd>F5</kbd>.
    3. Observa en la parte inferior cuántas peticiones se han hecho y cuántos datos se han transferido.
    4. Filtra por tipo (**Doc**, **CSS**, **JS**, **Img**) y anota cuántas peticiones hay de cada uno.
    5. Pulsa sobre la primera petición (el documento): en **Encabezados** (*Headers*) localiza el código de estado.

### 3.4. La dirección URL

Una **URL** (*Uniform Resource Locator*) es la dirección que localiza un recurso en la red. Al escribirla indicamos qué recurso queremos y dónde está.

```text
https://festweb.es:443/eventos/42?vista=completa#inscripcion
```

| Parte { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Ejemplo { .table-content .table-bg-principal .table-cl-secundario } | Función { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Protocolo { .table-cl-secundario .table-text-bold } | `https` | Cómo se realiza la comunicación |
| Dominio { .table-cl-secundario .table-text-bold } | `festweb.es` | Identifica el servidor o servicio |
| Puerto { .table-cl-secundario .table-text-bold } | `443` | Punto de comunicación del servidor. Se omite cuando es el predeterminado (443 en HTTPS, 80 en HTTP) |
| Ruta { .table-cl-secundario .table-text-bold } | `/eventos/42` | Localiza un recurso o una funcionalidad |
| Parámetros { .table-cl-secundario .table-text-bold } | `?vista=completa` | Información adicional en pares `clave=valor`, separados por `&` |
| Fragmento { .table-cl-secundario .table-text-bold } | `#inscripcion` | Una parte concreta del recurso. No se envía al servidor: lo usa el navegador |

!!! example "Práctica guiada · Analizar una URL"

    Identifica cada parte de esta dirección:

    ```text
    https://festweb.es/eventos?categoria=musica&orden=fecha#resultados
    ```

    ¿Qué puerto se utiliza aunque no aparezca? ¿Cuántos parámetros hay? ¿Qué parte no llega al servidor?

### 3.5. Recursos que solicita el navegador

Un **recurso web** es cualquier elemento que se puede localizar y solicitar mediante una dirección. Para construir una interfaz, el navegador puede necesitar:

- **Documentos HTML**, con la estructura y el contenido inicial.
- **Hojas de estilo CSS**, con la presentación visual.
- **Archivos JavaScript**, con el comportamiento y la interactividad.
- **Imágenes e iconos**: carteles, fotografías, logotipos.
- **Fuentes** tipográficas que no están instaladas en el dispositivo.
- **Contenido multimedia**: audio, vídeo o documentos descargables.
- **Datos** sin presentación, por ejemplo la información de un evento en formato JSON.

Los recursos pueden venir del mismo servidor que la página o de servidores externos, como el de un servicio de mapas o el de unas fuentes tipográficas.

### 3.6. Recorrido completo de una petición web

Cuando alguien escribe una dirección y accede a una aplicación web, ocurre esta secuencia:

1. **La persona introduce una URL** o pulsa un enlace.
2. **El navegador localiza el servidor**: averigua qué máquina corresponde al dominio (resolución DNS).
3. **Se establece la comunicación** entre navegador y servidor; con HTTPS, además, se cifra.
4. **El navegador envía la petición** del documento.
5. **El servidor procesa la petición.**
6. **El servidor devuelve la respuesta**, con el documento y su código de estado.
7. **El navegador analiza el HTML.**
8. **El navegador solicita los recursos adicionales**: estilos, scripts, imágenes.
9. **El navegador construye la representación visual** de la página.
10. **La aplicación queda lista para la interacción.**

A partir de ese momento, cada acción que necesite información nueva (aplicar un filtro, inscribirse) puede generar nuevas peticiones, que ya no tienen por qué recargar toda la página.

!!! salto-pagina-pdf ""
