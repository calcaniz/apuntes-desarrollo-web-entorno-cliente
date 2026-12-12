---

title: A02.03 · Decisiones en la inscripción

---

## A02.03. Decisiones en la inscripción

Hasta ahora nuestros programas ejecutaban todas sus instrucciones, una detrás de otra. En esta actividad FestWeb **tomará decisiones**: comprobará si quedan entradas y si la persona tiene la edad mínima, mostrará el estado de la disponibilidad y calculará el precio según el tipo de entrada.

Es la actividad de la **sesión 3** y pone en práctica el apartado 9. Primero ensayaremos en el **Laboratorio de decisiones** y después llevaremos el programa al proyecto.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 3 · Estructuras condicionales (apartado 9) |
| Criterios | CE02-e |
| Duración | 1,5 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vite, Git (Git Flow), DevTools (Consola) y Laboratorio de decisiones |
| Punto de partida | Proyecto de la A02.02 y su archivo del proyecto |
| Resultado | Módulo `src/practicas/inscripcion.js` que decide si una inscripción es válida y calcula su precio |
| Entrega | Informe PDF del laboratorio y archivo del proyecto actualizado, en Aules |

### 2. Preparar el proyecto

1. Desde `develop`, inicia con Git Flow la funcionalidad `a02-03-decisiones-inscripcion`.
2. Crea `src/practicas/inscripcion.js` con el comentario `// A02.03 · Decisiones en la inscripción`.
3. En `src/main.js`, comenta la importación anterior e importa `./practicas/inscripcion.js`.

Confirma los cambios al terminar cada paso que modifique el proyecto.

### 3. Ensayar en el laboratorio

[Abrir el laboratorio en una pestaña nueva](../assets/up02/laboratorio-decisiones.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up02/laboratorio-decisiones.html"
        title="Laboratorio de decisiones: decisiones en la inscripción"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Condiciones | Clasificar valores *truthy* y *falsy* y elegir condiciones correctas. |
| 2. Intervalos | Escribir el estado de disponibilidad, probado con los valores límite. |
| 3. switch | Calcular el suplemento de cada tipo de entrada, incluido uno no válido. |
| 4. La inscripción | Decidir si una inscripción se acepta, probado con cinco personas distintas. |

Los tres programas son piezas del que vas a escribir en el proyecto. Cuando termines, descarga el informe y el archivo del proyecto actualizado desde la pestaña **Informe**.

### 4. Leer los datos de la inscripción

| Dato { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Valor { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Evento | Festival Mediterránea |
| Precio base | 35 € |
| Edad mínima | 18 años |
| Edad de la persona | Se pide con `prompt()` |
| Entradas disponibles | Se pide con `prompt()` |
| Tipo de entrada | Se pide con `prompt()`: `general`, `preferente` o `vip` |

Convierte a número la edad y las entradas disponibles. El tipo de entrada se queda como texto.

### 5. Comprobar si la inscripción es posible

La inscripción se acepta si quedan entradas **y** la persona tiene la edad mínima. Con `if...else if...else`, muestra **un único** mensaje:

| Situación { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Mensaje { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| No quedan entradas (aunque tampoco tenga la edad) | El evento está completo. |
| No tiene la edad mínima | No cumples la edad mínima requerida. |
| Se cumplen las dos condiciones | La inscripción puede realizarse. |

!!! warning "El orden de las condiciones"

    Se ejecuta la primera rama cuya condición se cumple. Si una persona de 16 años intenta inscribirse en un evento completo, ¿qué mensaje debe ver? Ordena las comprobaciones en consecuencia.

### 6. Mostrar el estado de la disponibilidad

| Entradas disponibles { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Estado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 0 | Evento completo |
| De 1 a 5 | Últimas entradas |
| De 6 a 20 | Disponibilidad limitada |
| Más de 20 | Entradas disponibles |

Obtén el estado con una estructura condicional encadenada y guárdalo en una variable para el resumen.

### 7. Calcular el suplemento con `switch`

| Tipo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Suplemento { .table-content .table-bg-principal .table-cl-secundario } |
|---|---:|
| `general` | 0 € |
| `preferente` | 15 € |
| `vip` | 40 € |

Usa `switch` con un `break` en cada caso y un `default` para los tipos no reconocidos. Si el tipo no es válido, muestra «Tipo de entrada no válido» y no calcules el precio.

### 8. Obtener el estado con un operador ternario

Guarda en una constante `"Aceptada"` o `"Rechazada"` con un operador ternario.

!!! pregunta "Reflexiona"

    ¿Sería adecuado resolver toda la actividad con operadores ternarios? ¿Cuándo es preferible un `if`?

### 9. Mostrar el resumen

Para una persona de 20 años, 15 entradas disponibles y entrada `general`:

```text
----- INSCRIPCIÓN FESTWEB -----
Evento: Festival Mediterránea
La inscripción puede realizarse.
Disponibilidad: Disponibilidad limitada
Tipo de entrada: general
Precio final: 35 €
Estado: Aceptada
```

### 10. Pruebas que debes realizar

| Caso { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Edad { .table-content .table-bg-principal .table-cl-secundario } | Disponibles { .table-content .table-bg-principal .table-cl-secundario } | Tipo { .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|:---:|:---:|---|---|
| **1** { .table-text-bold .table-cl-secundario } | 20 | 15 | general | Aceptada · Disponibilidad limitada · 35 € |
| **2** { .table-text-bold .table-cl-secundario } | 16 | 15 | preferente | Rechazada por edad |
| **3** { .table-text-bold .table-cl-secundario } | 25 | 0 | vip | Rechazada: evento completo |
| **4** { .table-text-bold .table-cl-secundario } | 30 | 4 | vip | Aceptada · Últimas entradas · 75 € |
| **5** { .table-text-bold .table-cl-secundario } | 22 | 30 | premium | Tipo de entrada no válido |
| **6** { .table-text-bold .table-cl-secundario } | 18 | 5 | preferente | Aceptada · Últimas entradas · 50 € |

### 11. Finalizar la funcionalidad

Con `git status` limpio, finaliza la funcionalidad con Git Flow y comprueba que se ha integrado en `develop`.

!!! tip "Para practicar más (opcional)"

    Añade el tipo de entrada `estudiante`: no tiene suplemento, descuenta 5 € del precio base y solo pueden usarlo las personas de 25 años o menos. Pruébalo con 22 y con 30 años.

### 12. Resultado esperado

Al finalizar la actividad:

- `src/practicas/inscripcion.js` muestra un único mensaje que explica si la inscripción es posible.
- El estado de la disponibilidad es correcto en todos los intervalos, incluidos los límites.
- El suplemento se obtiene con `switch` y los tipos no válidos se rechazan.
- El estado final se obtiene con un operador ternario.
- Los seis casos de prueba producen el resultado esperado.
- La rama `feature/a02-03-decisiones-inscripcion` está integrada en `develop`.
- El informe del laboratorio y el archivo del proyecto actualizado están entregados en Aules.

### 13. Cierre de la actividad

Responde brevemente:

1. ¿Por qué conviene comprobar primero si el número de entradas es 0 al calcular el estado de la disponibilidad?
2. ¿Qué ocurriría si olvidaras el `break` del caso `preferente`?
3. ¿Por qué el caso 6 (18 años, 5 entradas) es especialmente útil para probar el programa?
4. ¿Qué ventajas tiene dividir una decisión compleja en varias condiciones pequeñas y ordenadas?
