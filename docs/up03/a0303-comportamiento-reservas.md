---

title: A03.03 · Comportamiento y reservas

---

## A03.03. Comportamiento y reservas

La clase `Evento` ya guarda los datos de cada evento y protege sus entradas vendidas, pero todavía no sabe hacer nada con ellas. En esta actividad le daremos **comportamiento**: calcular su disponibilidad, reservar y cancelar entradas validando cada operación, calcular importes y controlar los cambios de precio.

Es la actividad de la **sesión 3** y pone en práctica el apartado 5. Primero ensayaremos en el **Laboratorio de métodos** y después trabajaremos en el proyecto.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 3 · Métodos y encapsulación (apartado 5) |
| Criterios | CE04-f, CE04-h |
| Duración | 1,5 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vite, TypeScript, VS Code, Git (Git Flow) y Laboratorio de métodos |
| Punto de partida | Proyecto de la A03.02 y su archivo del proyecto |
| Resultado | Clase `Evento` con métodos de consulta, de reserva y accesores |
| Entrega | Informe PDF del laboratorio y archivo del proyecto actualizado, en Aules |

### 2. Preparar el proyecto

Desde `develop`, inicia con Git Flow la funcionalidad `a03-03-comportamiento-reservas`. Confirma los cambios al terminar cada paso que modifique el proyecto.

### 3. Ensayar en el laboratorio

[Abrir el laboratorio en una pestaña nueva](../assets/up03/laboratorio-metodos.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up03/laboratorio-metodos.html"
        title="Laboratorio de métodos: comportamiento y reservas"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Métodos y this | Responder sobre métodos, `this`, `void` y encapsulación. |
| 2. get y set | Decidir cómo se usan los accesores y qué hace un `set` que valida. |
| 3. Las reservas | Añadir los métodos a una versión reducida de la clase, que el laboratorio prueba con la secuencia de operaciones de esta actividad. |

Cuando termines, descarga el informe y el archivo del proyecto actualizado desde la pestaña **Informe**.

### 4. Proteger el precio

Cambia en el constructor `public precioEntrada: number` por `private _precioEntrada: number` y añade un `get` y un `set` llamados `precioEntrada`. El `set` debe ignorar los precios negativos.

La clase sigue cumpliendo `IEvento`: un par `get`/`set` cuenta como una propiedad `precioEntrada` de tipo `number`.

### 5. Añadir los métodos

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué hace { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `calcularDisponibles(): number` | Devuelve las entradas que todavía se pueden vender. |
| `estaAgotado(): boolean` | Devuelve `true` si no quedan entradas. |
| `reservarEntradas(cantidad: number): boolean` | Registra la reserva si la cantidad es positiva y hay suficientes entradas. Devuelve si lo ha hecho. |
| `cancelarReserva(cantidad: number): boolean` | Descuenta las entradas si la cantidad es positiva y no supera las vendidas. Devuelve si lo ha hecho. |
| `calcularImporte(cantidad: number): number` | Devuelve el precio de esa cantidad de entradas. |
| `get vendidas(): number` | Permite consultar las entradas vendidas, pero no cambiarlas. |

Reutiliza los métodos entre sí con `this`: por ejemplo, `estaAgotado()` y `reservarEntradas()` pueden usar `calcularDisponibles()`.

### 6. Probar la secuencia de operaciones

En `main.ts`, crea un evento de prueba con un aforo de 100 personas y un precio de 35 €, y ejecuta estas operaciones mostrando el resultado de cada una:

| Operación { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Reservar 20 entradas | Aceptada (`true`) |
| Reservar 0 entradas | Rechazada (`false`) |
| Reservar 90 entradas más | Rechazada: solo quedan 80 |
| Cancelar 5 entradas | Aceptada: 15 vendidas, 85 disponibles |
| Cancelar 50 entradas | Rechazada: solo hay 15 vendidas |
| Cancelar −3 entradas | Rechazada: la cantidad no es positiva |
| Cambiar el precio a 25 € | El precio pasa a 25 |
| Cambiar el precio a −10 € | El precio sigue en 25 |
| Calcular el importe de 4 entradas | 100 € |
| Reservar las 85 restantes | Aceptada; `estaAgotado()` devuelve `true` |

```ts
console.log(`Reservar 20: ${prueba.reservarEntradas(20)}`);
```

### 7. Comprobar la encapsulación

Añade, una a una, estas instrucciones, lee el mensaje de VS Code y bórralas:

```ts
prueba.entradasVendidas = 500;
prueba.vendidas = 500;
prueba.vendidas();
prueba.calcularImporte("4");
```

### 8. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `npx tsc` | No muestra errores. |
| Consola del navegador | Los resultados de la tabla del paso 6. |
| Reservar con un evento recién creado | Las disponibles coinciden con el aforo. |
| Instrucciones del paso 7 | Todas producen un error de TypeScript. |

### 9. Finalizar la funcionalidad

Con `git status` limpio, finaliza la funcionalidad con Git Flow y comprueba que se ha integrado en `develop`.

!!! tip "Para practicar más (opcional)"

    Añade un método `mostrarResumen(): string` que devuelva en una sola cadena el nombre, el precio y las entradas disponibles, y úsalo en `main.ts` para mostrar los tres eventos de la A03.02.

### 10. Resultado esperado

Al finalizar la actividad, la clase `Evento`:

- Calcula su disponibilidad y sabe si está agotada.
- Registra y cancela reservas solo cuando son válidas, y devuelve si lo ha conseguido.
- Calcula el importe de una compra.
- Permite consultar las entradas vendidas con un `get`, pero no modificarlas desde fuera.
- Controla los cambios de precio con un `set` que rechaza los valores negativos.

Además, la rama `feature/a03-03-comportamiento-reservas` está integrada en `develop`, y el informe del laboratorio y el archivo del proyecto actualizado están entregados en Aules.

### 11. Cierre de la actividad

Responde brevemente:

1. ¿Por qué `entradasVendidas` debe permanecer privada?
2. ¿Qué diferencia hay entre consultar `prueba.vendidas` y ejecutar `prueba.calcularDisponibles()`?
3. ¿Por qué `reservarEntradas()` devuelve un booleano?
4. ¿Qué métodos modifican el objeto y cuáles solo consultan información?
