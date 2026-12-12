---

title: A02.02 · Cálculo del precio

---

## A02.02. Cálculo del precio

En la actividad anterior representamos los datos de un evento. Ahora los usaremos para calcular el precio de una compra: la cantidad de entradas llegará como texto, igual que desde un formulario, y tendremos que convertirla antes de operar con ella.

Es la actividad de la **sesión 2** y pone en práctica los apartados 6 a 8: operadores, conversión de tipos y ámbito de las variables. Primero ensayaremos en el **Laboratorio de expresiones** y después llevaremos el programa al proyecto.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 2 · Operadores, conversión y ámbito (apartados 6 a 8) |
| Criterios | CE02-b, CE02-c, CE02-d |
| Duración | 1,5 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vite, Git (Git Flow), DevTools (Consola) y Laboratorio de expresiones |
| Punto de partida | Proyecto de la A02.01 y su archivo del proyecto |
| Resultado | Módulo `src/practicas/precio-entrada.js` que calcula el precio de una compra |
| Entrega | Informe PDF del laboratorio y archivo del proyecto actualizado, en Aules |

### 2. Preparar el proyecto

1. Desde `develop`, inicia con Git Flow la funcionalidad `a02-02-calculo-precio` (rama `feature/a02-02-calculo-precio`).
2. Crea `src/practicas/precio-entrada.js` con el comentario `// A02.02 · Cálculo del precio`.
3. En `src/main.js`, comenta la importación de la actividad anterior e importa la nueva. Así solo se ejecuta el programa en el que trabajas:

    ```js
    // import "./practicas/datos-evento.js";
    import "./practicas/precio-entrada.js";
    ```

Confirma los cambios al terminar cada paso que modifique el proyecto.

### 3. Ensayar en el laboratorio

[Abrir el laboratorio en una pestaña nueva](../assets/up02/laboratorio-expresiones.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up02/laboratorio-expresiones.html"
        title="Laboratorio de expresiones: cálculo del precio"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Operadores | Predecir el resultado de expresiones aritméticas, de comparación y lógicas, y elegir la expresión adecuada para cada regla de FestWeb. |
| 2. Conversión | Predecir conversiones y responder sobre `prompt()`, `NaN` y los decimales. |
| 3. Ámbito | Analizar dónde existe cada variable en un fragmento de código. |
| 4. El precio | Escribir el programa del precio, que el laboratorio prueba con 1, 2 y 4 entradas. |

El programa del bloque 4 es el mismo que escribirás en el proyecto. Cuando termines, descarga el informe (`A02.02_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto actualizado desde la pestaña **Informe**.

### 4. Declarar los datos de la compra

| Dato { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Valor { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Evento | Festival Mediterránea |
| Precio por entrada | 35 € |
| Gastos de gestión | 3 € |
| Descuento | 10 % |
| Promoción activa | Sí |
| Entradas | Se piden con `prompt()` |

```js
const cantidadTexto = prompt("¿Cuántas entradas quieres?");
```

Muestra el valor recibido y su tipo. ¿Qué tipo tiene si escribes `2`?

### 5. Convertir la cantidad

Convierte la cantidad con `Number()` y guárdala en una constante nueva. Muestra los dos valores y sus tipos:

```text
Valor original: 2 (string)
Valor convertido: 2 (number)
```

### 6. Calcular el subtotal y la promoción

1. Calcula el subtotal: precio por entrada × cantidad.
2. Guarda en una constante si se aplica la promoción: debe estar activa **y** comprarse 2 o más entradas.

```text
Subtotal: 70.00 €
¿Se aplica la promoción? true
```

### 7. Calcular el descuento y el total

Con un **operador ternario**, el descuento es el 10 % del subtotal si se aplica la promoción y 0 en caso contrario. El total es el subtotal menos el descuento más los gastos de gestión.

Muestra los importes con `toFixed(2)`. Prueba antes a mostrar `subtotal * 0.1` sin redondear: ¿qué ocurre? (Apartado 7.8.)

### 8. Comparar con `==` y `===`

Compara el valor original (`"2"`) con el número `2` usando `==` y `===`. Muestra los dos resultados y explica en un comentario por qué son distintos.

### 9. Comprobar el ámbito de bloque

Escribe un bloque con una constante local:

```js
{
  const mensajePromocion = "Se ha aplicado el descuento del 10 %";
  console.log(mensajePromocion);
}

console.log(mensajePromocion);
```

Observa el error de la última línea. ¿Qué tipo de error es? Corrige el programa eliminando esa línea o declarando la constante fuera del bloque, según dónde la necesites.

### 10. Mostrar el resumen

Muestra el resumen de la compra:

```text
----- RESUMEN DE COMPRA -----
Evento: Festival Mediterránea
Entradas: 2
Subtotal: 70.00 €
Descuento: 7.00 €
Gastos de gestión: 3.00 €
Total: 66.00 €
Promoción aplicada: true
```

### 11. Pruebas que debes realizar

| Cantidad escrita { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `2` | Subtotal 70.00 €, descuento 7.00 €, total 66.00 € |
| `1` | Sin promoción: subtotal 35.00 €, total 38.00 € |
| `4` | Subtotal 140.00 €, descuento 14.00 €, total 129.00 € |
| `abc` | La cantidad convertida es `NaN` y todos los importes también. |

!!! pregunta "Observa el último caso"

    Con `abc` el programa no falla, pero muestra `NaN`. ¿Cómo podrías detectarlo con `Number.isNaN()`? En la próxima sesión aprenderemos a tomar decisiones con `if` para rechazar los datos no válidos.

### 12. Finalizar la funcionalidad

Con `git status` limpio, finaliza la funcionalidad con Git Flow y comprueba que `feature/a02-02-calculo-precio` se ha integrado en `develop`.

### 13. Resultado esperado

Al finalizar la actividad:

- `src/practicas/precio-entrada.js` convierte la cantidad, calcula subtotal, descuento y total, y muestra el resumen.
- La promoción se decide con una expresión lógica y el descuento con un operador ternario.
- Los importes se muestran con dos decimales.
- El programa muestra la diferencia entre `==` y `===` y el error de usar una constante fuera de su bloque.
- La rama `feature/a02-02-calculo-precio` está integrada en `develop`.
- El informe del laboratorio y el archivo del proyecto actualizado están entregados en Aules.

### 14. Cierre de la actividad

Responde brevemente:

1. ¿Qué mostraría el subtotal si no convirtieras la cantidad y calcularas `precioEntrada * cantidadTexto`? ¿Y si calcularas `cantidadTexto + gastosGestion`? ¿Por qué son diferentes?
2. ¿Por qué `toFixed()` se usa solo al mostrar los importes y no al calcularlos?
3. ¿Qué diferencia hay entre el ámbito de `subtotal` y el de `mensajePromocion`?
4. ¿Por qué es importante convertir y validar los datos antes de usarlos en los cálculos?
