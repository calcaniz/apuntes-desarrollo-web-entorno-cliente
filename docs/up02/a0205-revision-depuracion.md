---

title: A02.05 · Revisión y depuración

---

## A02.05. Revisión y depuración

Durante la unidad hemos escrito pequeños programas que guardan datos, calculan, deciden y repiten. En esta actividad final no añadiremos funcionalidades: **revisaremos** el código de FestWeb para que sea fácil de leer, lo documentaremos con comentarios útiles y lo depuraremos con las herramientas del navegador. Terminaremos publicando la versión `v0.2.0`.

Es la actividad de la **sesión 5** y pone en práctica los apartados 11 y 12. Primero ensayaremos en el **Laboratorio de depuración** y después revisaremos el proyecto.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 5 · Legibilidad y depuración (apartados 11 y 12) |
| Criterios | CE02-g, CE02-h |
| Duración | 1,5 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vite, VS Code, Git (Git Flow), DevTools (Consola y Fuentes) y Laboratorio de depuración |
| Punto de partida | Proyecto de la A02.04 y su archivo del proyecto |
| Resultado | Módulos de `src/practicas/` revisados y versión `v0.2.0` publicada |
| Entrega | Informe PDF del laboratorio, archivo del proyecto actualizado y captura del historial del repositorio, en Aules |

### 2. Preparar el proyecto

1. Desde `develop`, inicia con Git Flow la funcionalidad `a02-05-revision-depuracion`.
2. Arranca el servidor con `npm run dev` y abre las DevTools.
3. Trabajaremos sobre todo en `src/practicas/venta-entradas.js`, que es el programa más completo, pero aplica la misma revisión a los demás módulos de la carpeta.

Confirma los cambios al terminar cada paso que modifique el proyecto.

### 3. Ensayar en el laboratorio

[Abrir el laboratorio en una pestaña nueva](../assets/up02/laboratorio-depuracion.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up02/laboratorio-depuracion.html"
        title="Laboratorio de depuración: revisión y depuración"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Legibilidad | Distinguir comentarios útiles de los que sobran y reconocer el código legible. |
| 2. Errores | Clasificar errores y extraer la información de un mensaje de la consola. |
| 3. Herramientas | Responder sobre puntos de interrupción, `debugger`, ESLint y Prettier. |
| 4. Depurar | Corregir, uno a uno, los errores de un programa hasta que funcione con tres cantidades. |

En el bloque 4, corrige un error cada vez y vuelve a pulsar **Probar**: es el mismo procedimiento que seguirás en el proyecto. Cuando termines, descarga el informe y el archivo del proyecto actualizado desde la pestaña **Informe**.

### 4. Primera ejecución

Ejecuta el programa de la A02.04 y marca lo que se cumple:

| Comprobación { .table-full-container .table-content .table-bg-principal .table-cl-secundario } | Estado { .table-main-column .table-content .table-bg-principal .table-cl-secundario } |
|---|:---:|
| Se pide la cantidad de entradas. | ☐ |
| La cantidad se convierte a número. | ☐ |
| Los valores incorrectos se rechazan. | ☐ |
| Todos los bucles terminan. | ☐ |
| Los cálculos dan el resultado esperado. | ☐ |
| El resumen aparece en la consola. | ☐ |
| No aparecen errores sin controlar. | ☐ |

### 5. Revisar los nombres y las declaraciones

1. Sustituye los nombres poco descriptivos (`n`, `p`, `total`, `max`…) por otros que expliquen qué contienen: `cantidadEntradas`, `precioEntrada`, `recaudacionTotal`, `maximoEntradasPorCompra`.
2. Sustituye los números sin significado por constantes con nombre (apartado 11.5).
3. Cambia a `const` las variables declaradas con `let` que nunca se reasignan, y comprueba que no queda ningún `var`.

### 6. Dar formato al código

Aplica **Dar formato al documento** en VS Code (`Mayús + Alt + F`, o `Mayús + Opción + F` en macOS). Después revisa que los bloques relacionados están separados por una línea en blanco y que no hay líneas demasiado largas.

!!! warning "Formatear no es corregir"

    El formateador ordena la presentación del código, pero no soluciona los errores de funcionamiento.

### 7. Añadir comentarios útiles

Añade un comentario breve al principio de cada parte del programa: datos del evento, petición y validación de la cantidad, procesamiento de las ventas, cálculo de la recaudación y resumen. Añade también comentarios que expliquen **por qué** se ha tomado alguna decisión que no sea evidente:

```js
// Limitamos la compra a 4 entradas para que nadie reserve todo el aforo.
```

Elimina los comentarios que solo repiten la instrucción y el código comentado que ya no se usa.

### 8. Observar el programa con la consola

Añade temporalmente mensajes para seguir los valores:

```js
console.log("Cantidad recibida:", cantidadTexto, typeof cantidadTexto);
console.log("Cantidad convertida:", cantidadEntradas);
console.log("Entradas vendidas:", entradasVendidas);
```

Usa `console.error()` para el aviso de cantidad no válida. Cuando termines la revisión, elimina los mensajes que ya no sean necesarios.

### 9. Depurar con puntos de interrupción

En el panel **Fuentes** de las DevTools:

1. Abre `src/practicas/venta-entradas.js`.
2. Pon un punto de interrupción dentro del bucle `while` y recarga la página.
3. Cuando la ejecución se detenga, examina en **Ámbito** las variables de la tabla.
4. Avanza con **Step over** y continúa hasta la siguiente vuelta.

| Variable { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes comprobar { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `cantidadEntradas` | Es un número válido. |
| `entradasVendidas` | Aumenta en cada venta. |
| `entradasDisponibles` | Disminuye y nunca es negativa. |
| `recaudacionTotal` | Acumula el precio de cada entrada. |

Repite la prueba escribiendo `debugger;` en el código en lugar de usar el punto de interrupción. Quítalo al terminar.

### 10. Provocar errores y localizarlos

Introduce estos errores de uno en uno. Para cada uno, anota qué muestra la consola (o qué resultado incorrecto aparece) y restaura el código:

1. Cambia el nombre de una variable en una sola instrucción.
2. Elimina la conversión con `Number()` y escribe `2`.
3. Cambia uno de los límites de la validación (`<=` por `<`) y prueba los valores 1 y 4.
4. Cambia la suma de la recaudación por una asignación (`=` en lugar de `+=`).

### 11. Pruebas finales

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Dato escrito { .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| **1** { .table-text-bold .table-cl-secundario } | `2` | Compra válida |
| **2** { .table-text-bold .table-cl-secundario } | `0` | Cantidad no válida y se vuelve a pedir |
| **3** { .table-text-bold .table-cl-secundario } | `5` | Supera el máximo y se vuelve a pedir |
| **4** { .table-text-bold .table-cl-secundario } | `abc` | Dato no numérico y se vuelve a pedir |
| **5** { .table-text-bold .table-cl-secundario } | Campo vacío | Cantidad no válida y se vuelve a pedir |
| **6** { .table-text-bold .table-cl-secundario } | **Cancelar** | Se muestra «Operación cancelada» y no se vende nada |

!!! pregunta "La prueba 6"

    `prompt()` devuelve `null` al cancelar, y `Number(null)` vale 0. Si tu programa no distingue la cancelación, añade la comprobación necesaria antes de convertir el dato.

### 12. Finalizar la funcionalidad y publicar la versión

Con el código limpio y `git status` sin cambios, finaliza la funcionalidad con Git Flow.

Después publica la versión de la unidad: inicia con Git Flow la versión `up02` (rama `release/up02`) y comprueba que el proyecto se compila:

```bash
npm run build
npm run preview
```

Si todo funciona, finaliza la versión con la etiqueta `v0.2.0`. Comprueba el historial y haz una captura para la entrega:

```bash
git log --oneline --graph --all
```

Deben verse las cinco ramas `feature/a02-…` integradas en `develop`, y `main` con las etiquetas `v0.1.0` y `v0.2.0`.

### 13. Resultado esperado

Al finalizar la actividad:

- Los módulos de `src/practicas/` usan nombres descriptivos, `const` por defecto, constantes con nombre y un formato coherente.
- Los comentarios explican las partes del programa y las decisiones que no son evidentes; no quedan comentarios evidentes ni código comentado.
- No quedan mensajes de depuración ni instrucciones `debugger`.
- El programa supera las seis pruebas finales.
- `main` tiene la versión `v0.2.0` etiquetada.
- El informe del laboratorio, el archivo del proyecto y la captura del historial están entregados en Aules.

### 14. Cierre de la actividad

Responde brevemente:

1. ¿Qué parte del proceso te ha resultado más útil para localizar errores: los mensajes de consola, los puntos de interrupción o la ejecución paso a paso? ¿Por qué?
2. ¿Por qué un programa que no muestra errores en la consola puede seguir siendo incorrecto?
3. ¿Por qué no hace falta conservar el código antiguo comentado «por si acaso»?
4. ¿Qué cambiaría en el historial si hubieras hecho los cambios de esta actividad directamente en `develop`?
