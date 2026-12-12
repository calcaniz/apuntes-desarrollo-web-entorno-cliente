---

title: A02.01 · Datos de un evento

---

## A02.01. Datos de un evento

En esta actividad escribiremos el primer programa de la lógica de FestWeb: representaremos los datos de un evento con variables y constantes, comprobaremos sus tipos y mostraremos su ficha en la consola.

Es la actividad de la **sesión 1** y pone en práctica los apartados 2 a 5. Primero ensayaremos en el **Laboratorio de datos** y después llevaremos el programa al proyecto, en una rama nueva del repositorio.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 1 · El lenguaje y los datos (apartados 2 a 5) |
| Criterios | CE02-a, CE02-b, CE02-h |
| Duración | 1 hora |
| Agrupamiento | Grupo-clase |
| Herramientas | Vite, Git (Git Flow), DevTools (Consola) y Laboratorio de datos |
| Punto de partida | Repositorio de FestWeb de la A01.03 (versión `v0.1.0`) |
| Resultado | Módulo `src/practicas/datos-evento.js` con la ficha del evento |
| Entrega | Informe PDF del laboratorio y archivo del proyecto `FestWeb_UP02_Nombre_Apellido.json`, en Aules |

### 2. Preparar el proyecto

1. Abre el repositorio de FestWeb y comprueba que estás en `develop` y que `git status` no muestra cambios pendientes.
2. Inicia con Git Flow la funcionalidad `a02-01-datos-evento` (rama `feature/a02-01-datos-evento`).
3. Crea la carpeta `src/practicas` y, dentro, el archivo `datos-evento.js` con un comentario inicial:

    ```js
    // A02.01 · Datos de un evento
    ```

4. Importa el módulo al final de `src/main.js`:

    ```js
    import "./practicas/datos-evento.js";
    ```

5. Arranca el servidor con `npm run dev`, abre la página y la consola de las DevTools.

Confirma los cambios al terminar cada paso que modifique el proyecto.

### 3. Ensayar en el laboratorio

[Abrir el laboratorio en una pestaña nueva](../assets/up02/laboratorio-datos.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up02/laboratorio-datos.html"
        title="Laboratorio de datos: datos de un evento"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. El lenguaje | Responder sobre ECMAScript, TypeScript, tipado dinámico y compatibilidad. |
| 2. Primer programa | Clasificar errores y escribir el resumen del evento con sus cálculos. |
| 3. Variables y constantes | Elegir entre `const` y `let` y reconocer identificadores válidos y descriptivos. |
| 4. Tipos de datos | Predecir `typeof` y escribir la ficha del evento con `null` y `undefined`. |

Los retos de programación se ejecutan de verdad: el laboratorio compara lo que muestra tu programa con la salida esperada, línea a línea. Tras dos intentos fallidos en cualquier reto podrás pedir una pista.

Cuando termines, abre la pestaña **Informe**, escribe tu nombre y apellidos y descarga el informe (`A02.01_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto (`FestWeb_UP02_Nombre_Apellido.json`).

### 4. Declarar los datos del evento

En `datos-evento.js`, declara los datos de este evento:

| Dato { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Valor { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Nombre | Festival Mediterránea |
| Categoría | Música |
| Localidad | Tavernes de la Valldigna |
| Precio de la entrada | 35,50 € |
| Aforo total | 5000 personas |
| Entradas vendidas | 3200 |
| Inscripción abierta | Sí |
| Evento destacado | Sí |
| Requiere mayoría de edad | No |
| Fecha de cancelación | No existe |
| Patrocinador | Todavía no se conoce |

!!! pregunta "Antes de programar"

    Para cada dato, decide:

    1. Qué identificador usarás (descriptivo y en `camelCase`).
    2. Qué tipo de valor representa: `string`, `number` o `boolean`.
    3. Si se declara con `const` o con `let`. Recuerda: `const` por defecto, `let` solo si el valor va a cambiar.
    4. Cómo distinguirás un dato que **no existe** (`null`) de uno que **aún no conocemos** (variable sin inicializar).

Los decimales se escriben con punto: `35.5`. Las entradas vendidas cambiarán en el paso siguiente, así que deben declararse con `let`.

### 5. Registrar una venta

Se venden 3 entradas más. Actualiza las entradas vendidas con un operador de asignación compuesta y calcula las entradas disponibles.

```text
Entradas vendidas: 3203
Entradas disponibles: 1797
```

### 6. Mostrar la ficha del evento

Muestra en la consola la ficha completa. Usa plantillas literales para insertar los valores:

```text
===== FESTWEB =====
Evento: Festival Mediterránea
Categoría: Música
Localidad: Tavernes de la Valldigna
Precio: 35.5 €
Aforo: 5000 personas
Entradas vendidas: 3203
Entradas disponibles: 1797
Inscripción abierta: true
Evento destacado: true
Requiere mayoría de edad: false
Fecha de cancelación: null
Patrocinador: undefined
```

### 7. Comprobar los tipos

Muestra el tipo del nombre, el precio, el aforo, la inscripción abierta, la fecha de cancelación y el patrocinador con `typeof`.

!!! pregunta "Observa"

    ¿Qué tipo muestra la fecha de cancelación? ¿Es correcto que `null` sea un objeto? (Apartado 5.8.)

### 8. Provocar y leer errores

Introduce, uno por uno, estos cambios. Lee el mensaje de la consola (tipo, archivo y línea), anótalo y deshaz el cambio:

1. Quita la comilla de cierre del nombre del evento.
2. Escribe `console.log(precioentrada)` con la `e` en minúscula.
3. Declara las entradas vendidas con `const` y vuelve a ejecutar la venta.

### 9. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Recarga la página | La ficha aparece completa y sin errores en la consola. |
| Revisa los tipos | Texto → `string`; precio y aforo → `number`; inscripción → `boolean`; cancelación → `object`; patrocinador → `undefined`. |
| Cambia el precio a `40` | La ficha muestra `Precio: 40 €` sin tocar ningún mensaje. |
| Busca `var` en el archivo | No aparece. |

### 10. Finalizar la funcionalidad

Con `git status` limpio, finaliza la funcionalidad con Git Flow. Comprueba en el gráfico que `feature/a02-01-datos-evento` se ha integrado en `develop` y ha desaparecido.

!!! tip "Para practicar más (opcional)"

    Añade al módulo un segundo evento, distinto, con tres cadenas, dos números, tres valores lógicos, un `null` y una variable sin inicializar. No te limites a copiar el código y cambiar los valores: revisa también que los identificadores describan la información del nuevo evento.

### 11. Resultado esperado

Al finalizar la actividad:

- `src/practicas/datos-evento.js` declara los datos del evento con nombres descriptivos, `const` por defecto y `let` solo para lo que cambia.
- La consola muestra la ficha completa y el tipo de cada dato.
- `null` y `undefined` se usan con su significado correcto.
- La rama `feature/a02-01-datos-evento` está integrada en `develop`.
- El informe del laboratorio y el archivo del proyecto están entregados en Aules.

### 12. Cierre de la actividad

Responde brevemente:

1. ¿Qué datos has declarado con `let`? ¿Qué pasaría si declararas todos con `let`?
2. ¿Por qué el patrocinador y la fecha de cancelación no se representan con el mismo valor?
3. ¿Qué ventaja tiene construir los mensajes con plantillas literales en lugar de concatenar con `+`?
4. ¿Qué tipo de error no muestra ningún mensaje en la consola? ¿Cómo lo detectarías?
