---

title: A01.02 · FestWeb en el navegador

---

## A01.02. FestWeb en el navegador

En esta actividad miraremos FestWeb «por dentro del navegador»: qué componente se encarga de cada tarea, cómo se construye la página, qué límites de seguridad se aplican, qué tecnología resuelve cada necesidad y cómo se comportan los errores de un guion. Terminaremos corrigiendo nuestro primer programa.

Es la actividad de la **sesión 2** y pone en práctica los apartados 5 a 7. Primero exploraremos la página con las herramientas de desarrollo y después completaremos el **Laboratorio del navegador**.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 2 · El navegador y las tecnologías del cliente (apartados 5 a 7) |
| Criterios | CE01-b, CE01-c, CE01-d |
| Duración | 1 hora |
| Agrupamiento | Grupo-clase |
| Herramientas | Navegador, DevTools (Elementos y Consola) y Laboratorio del navegador |
| Punto de partida | Apartados 5 a 7 de la unidad |
| Resultado | Análisis del navegador y de las tecnologías de FestWeb, y primer programa corregido |
| Entrega | Informe PDF del laboratorio y archivo del proyecto `FestWeb_UP01_Nombre_Apellido.json`, en Aules |

### 2. Explorar la página con las DevTools

El laboratorio muestra a la izquierda la página de FestWeb, con su **árbol DOM** y una **consola**. Antes de empezar los retos, ábrelo y explora:

1. Despliega **Árbol DOM del documento**. Pasa el ratón por las líneas: se resalta el elemento correspondiente en la página.
2. Abre la pestaña **Consola libre** y escribe `document.querySelectorAll(".tarjeta").length`. ¿Cuántas tarjetas hay?
3. Escribe `typeof document` y `typeof Math`. Los dos son objetos, pero ¿cuál proporciona el navegador y cuál el lenguaje?
4. Escribe `document.querySelector(".tarjeta--agotada h3").textContent`. ¿Qué evento está agotado?

En el navegador real, repite el paso 2 con las DevTools de cualquier página: la consola funciona igual.

### 3. Completar el laboratorio

[Abrir el laboratorio en una pestaña nueva](../assets/up01/laboratorio-navegador.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up01/laboratorio-navegador.html"
        title="Laboratorio del navegador: FestWeb en el navegador"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. El navegador | Relacionar tareas con componentes, ordenar las fases de construcción de la página y decidir qué URL tienen el mismo origen. |
| 2. Tecnologías | Elegir la tecnología de cada necesidad y distinguir el lenguaje de las APIs del navegador. |
| 3. Guiones | Clasificar errores, corregir el programa de los 205 euros y responder sobre los guiones. |
| 4. Diagnóstico | Explicar cuatro situaciones reales de FestWeb. |

En el reto **El error de los 205 euros** escribes un programa de verdad: el laboratorio lo ejecuta y te muestra lo que aparece en la consola. Tras dos intentos fallidos en cualquier reto podrás pedir una pista.

Cuando termines, abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga el informe (`A01.02_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto (`FestWeb_UP01_Nombre_Apellido.json`). Súbelos a Aules.

### 4. Resultado esperado

Al finalizar la actividad:

- Relacionas cada tarea del navegador con el componente que la realiza.
- Explicas qué es un origen y por qué el navegador bloquea algunas peticiones.
- Eliges la tecnología adecuada para cada necesidad de FestWeb.
- Distingues los errores de sintaxis, de ejecución y lógicos, y has corregido uno con una conversión de tipo.
- El informe del laboratorio y el archivo del proyecto están entregados en Aules.

### 5. Cierre de la actividad

Responde brevemente:

1. ¿Qué tiene en común el error de los 205 euros con el que aparecería al sumar el número de entradas que alguien escribe en un formulario?
2. ¿Por qué `document.querySelector()` funciona en el navegador y no en Node.js, si los dos ejecutan JavaScript?
3. Si FestWeb fuera a usar el servicio de mapas de otra empresa, ¿qué tendría que permitir ese servicio para que el navegador dejara leer sus respuestas?
