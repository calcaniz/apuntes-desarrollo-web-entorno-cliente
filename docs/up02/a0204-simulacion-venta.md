---

title: A02.04 · Simulación de venta

---

## A02.04. Simulación de venta

En la actividad anterior FestWeb aprendió a decidir. Ahora aprenderá a **repetir**: generará entradas numeradas, venderá hasta completar el aforo, pedirá una cantidad hasta que sea válida y procesará varias solicitudes de compra.

Es la actividad de la **sesión 4** y pone en práctica el apartado 10. Primero ensayaremos en el **Laboratorio de bucles** y después llevaremos el programa al proyecto.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 4 · Bucles (apartado 10) |
| Criterios | CE02-f |
| Duración | 1,5 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vite, Git (Git Flow), DevTools (Consola) y Laboratorio de bucles |
| Punto de partida | Proyecto de la A02.03 y su archivo del proyecto |
| Resultado | Módulo `src/practicas/venta-entradas.js` que simula la venta de entradas |
| Entrega | Informe PDF del laboratorio y archivo del proyecto actualizado, en Aules |

### 2. Preparar el proyecto

1. Desde `develop`, inicia con Git Flow la funcionalidad `a02-04-simulacion-venta`.
2. Crea `src/practicas/venta-entradas.js` con el comentario `// A02.04 · Simulación de venta`.
3. En `src/main.js`, comenta la importación anterior e importa `./practicas/venta-entradas.js`.

Confirma los cambios al terminar cada paso que modifique el proyecto.

!!! danger "Bucles infinitos"

    Si un bucle no termina, la pestaña del navegador se bloquea. Ciérrala, corrige el código en el editor y vuelve a abrir la página. Antes de guardar, comprueba que alguna variable de la condición cambia dentro del bucle.

### 3. Ensayar en el laboratorio

[Abrir el laboratorio en una pestaña nueva](../assets/up02/laboratorio-bucles.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up02/laboratorio-bucles.html"
        title="Laboratorio de bucles: simulación de venta"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Elementos | Contar cuántas veces se repite cada bucle y seguir un acumulador. |
| 2. Elegir y controlar | Elegir el bucle adecuado, usar `continue` y reconocer bucles que fallan. |
| 3. La venta | Vender hasta completar el aforo con un contador y un acumulador. |
| 4. La compra | Pedir una cantidad con `do...while` hasta que sea válida. |

En el laboratorio no tienes que preocuparte por los bucles infinitos: si uno no termina, se detiene solo y te avisa. Cuando termines, descarga el informe y el archivo del proyecto actualizado desde la pestaña **Informe**.

### 4. Datos de partida

| Dato { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Valor { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Evento | Festival Mediterránea |
| Aforo total | 10 personas |
| Entradas vendidas inicialmente | 4 |
| Precio por entrada | 35 € |
| Máximo de entradas por compra | 4 |

### 5. Generar las entradas iniciales con `for`

Muestra las 4 entradas vendidas inicialmente y, a la vez, acumula su importe:

```text
Entrada 1 vendida. Recaudación: 35 €
Entrada 2 vendida. Recaudación: 70 €
Entrada 3 vendida. Recaudación: 105 €
Entrada 4 vendida. Recaudación: 140 €
```

Identifica en tu bucle la inicialización, la condición y la actualización.

### 6. Pedir la cantidad con `do...while`

Pide con `prompt()` cuántas entradas se quieren comprar. Mientras la cantidad no esté entre 1 y 4, muestra «Cantidad no válida: debe estar entre 1 y 4.» y vuelve a pedirla.

Después comprueba si quedan suficientes entradas. Si quedan, registra la compra (contador y acumulador); si no, muestra «No quedan suficientes entradas disponibles.».

!!! pregunta "Reflexiona"

    ¿Por qué `do...while` es el bucle adecuado para pedir un dato al menos una vez?

### 7. Procesar solicitudes con `continue` y `break`

Revisa cinco solicitudes de compra numeradas del 1 al 5 con un bucle `for`:

1. La solicitud 3 contiene datos incorrectos: indícalo y omítela con `continue`.
2. Cada solicitud válida intenta comprar una entrada. Si ya no queda aforo, muestra «Proceso de venta finalizado: aforo completo.» y termina el bucle con `break`.

Prueba el bloque con el aforo completo y con aforo disponible (cambia temporalmente las entradas vendidas iniciales).

### 8. Vender hasta completar el aforo con `while`

Simula nuevas ventas, de una en una, mientras quede aforo:

```text
Entrada vendida. Total: 7. Disponibles: 3
Entrada vendida. Total: 8. Disponibles: 2
Entrada vendida. Total: 9. Disponibles: 1
Entrada vendida. Total: 10. Disponibles: 0
Evento completo
```

Los totales dependen de las ventas de los pasos anteriores. Si el aforo ya está completo, el bucle no debe vender ninguna entrada.

### 9. Mostrar el resumen

```text
----- RESUMEN DEL EVENTO -----
Evento: Festival Mediterránea
Aforo total: 10
Entradas vendidas: 10
Entradas disponibles: 0
Recaudación total: 350 €
Estado: Evento completo
```

### 10. Pruebas que debes realizar

| Caso { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Vendidas al empezar { .table-content .table-bg-principal .table-cl-secundario } | Cantidad escrita { .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|:---:|:---:|---|
| **1** { .table-text-bold .table-cl-secundario } | 4 | 2 | Compra aceptada |
| **2** { .table-text-bold .table-cl-secundario } | 8 | 3 | No quedan suficientes entradas |
| **3** { .table-text-bold .table-cl-secundario } | 10 | 1 | No quedan suficientes entradas; el `while` no vende ninguna |
| **4** { .table-text-bold .table-cl-secundario } | 4 | `0` y después `2` | Un aviso y compra aceptada |
| **5** { .table-text-bold .table-cl-secundario } | 4 | `abc`, `5` y después `1` | Dos avisos y compra aceptada |

Para el caso 1, haz una **tabla de seguimiento** del bucle `while` con los valores de las entradas vendidas, las disponibles y la recaudación en cada vuelta. Compárala con la salida de la consola.

### 11. Finalizar la funcionalidad

Con `git status` limpio, finaliza la funcionalidad con Git Flow y comprueba que se ha integrado en `develop`.

!!! tip "Para practicar más (opcional)"

    Haz que el precio cambie según el número de entrada: de la 1 a la 5, 35 €; de la 6 a la 8, 40 €; la 9 y la 10, 50 €. Calcula la recaudación total con estos precios.

### 12. Resultado esperado

Al finalizar la actividad:

- `src/practicas/venta-entradas.js` usa `for`, `while` y `do...while`, cada uno donde corresponde.
- Las entradas vendidas (contador) y la recaudación (acumulador) son correctas en todos los casos.
- La cantidad se pide hasta que es válida y nunca se vende por encima del aforo.
- `continue` omite la solicitud incorrecta y `break` termina la venta al completar el aforo.
- La rama `feature/a02-04-simulacion-venta` está integrada en `develop`.
- El informe del laboratorio y el archivo del proyecto actualizado están entregados en Aules.

### 13. Cierre de la actividad

Responde brevemente:

1. En el caso 3, ¿por qué el bucle `while` no vende ninguna entrada? ¿Qué pasaría si lo hubieras escrito con `do...while`?
2. ¿Qué diferencia hay entre el contador y el acumulador de tu programa?
3. ¿Qué ocurre si la persona pulsa **Cancelar** en el `prompt()`? ¿Lo trata bien tu programa?
4. ¿Qué problema provoca un bucle cuya condición nunca llega a ser falsa y cómo lo evitas?
