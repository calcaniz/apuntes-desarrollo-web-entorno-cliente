---

title: UP06 · Programación asíncrona · Temporizadores y bucle de eventos

---

Los temporizadores son el mecanismo asíncrono más sencillo del navegador. Nos sirven para dos cosas: programar acciones en el tiempo y entender, sin necesidad de un servidor, **en qué orden** se ejecuta el código asíncrono.

### 3.1. Ejecutar algo más tarde: `setTimeout()`

`setTimeout()` recibe una función y un tiempo en milisegundos. Cuando pasa ese tiempo, la función se ejecuta **una vez**:

```ts
console.log("Inicio");

setTimeout(() => {
  console.log("Han pasado dos segundos");
}, 2000);

console.log("Fin");
```

```text
Inicio
Fin
Han pasado dos segundos
```

`setTimeout()` no espera: registra el callback, devuelve un identificador y termina. Por eso «Fin» aparece antes.

Como con cualquier callback, se envía la función **sin ejecutarla**:

```ts
setTimeout(ocultarAviso, 2000);      // Correcto: se ejecutará dentro de dos segundos.
setTimeout(ocultarAviso(), 2000);    // Error: se ejecuta ahora y se envía su resultado.
```

### 3.2. La cola y el bucle de eventos

¿Quién decide cuándo se ejecuta ese callback? En el navegador intervienen tres piezas:

1. La **pila de llamadas**: lo que se está ejecutando en este momento. Solo hay una.
2. La **cola de tareas**: los callbacks que ya están listos y esperan su turno, como el de un temporizador que ha terminado o el de un clic.
3. El **bucle de eventos** (*event loop*): cuando la pila se queda vacía, toma la primera tarea de la cola y la ejecuta. Y vuelve a empezar.

```mermaid
flowchart LR
  A["Código en ejecución<br>(pila de llamadas)"] -- "setTimeout, clic, petición…" --> B["El navegador espera<br>en segundo plano"]
  B -- "ya está listo" --> C["Cola de tareas"]
  C -- "cuando la pila está vacía" --> A
```

De aquí sale la regla más importante de la unidad:

!!! tip "Primero, todo lo síncrono"

    Un callback asíncrono **nunca** interrumpe al código que se está ejecutando. Espera a que termine todo el código síncrono, aunque su resultado ya esté listo.

### 3.3. El tiempo indicado es el mínimo

Con esa regla se entienden dos resultados que suelen sorprender. El primero, un temporizador de cero milisegundos:

```ts
setTimeout(() => console.log("Temporizador"), 0);
console.log("Código síncrono");
```

```text
Código síncrono
Temporizador
```

Con `0`, el callback pasa a la cola enseguida, pero tiene que esperar a que la pila se vacíe.

El segundo, un temporizador que llega tarde:

```ts
setTimeout(() => console.log("Aviso"), 1000);
calcularEstadisticas();   // Código síncrono que tarda tres segundos.
console.log("Fin");
```

«Fin» aparece a los tres segundos y «Aviso» justo después, no al cabo de uno. El tiempo de `setTimeout()` es un **mínimo**: indica cuándo puede ejecutarse el callback, no cuándo se ejecutará exactamente.

### 3.4. Anular un temporizador: `clearTimeout()`

`setTimeout()` devuelve un identificador. Con él podemos anular el temporizador antes de que se cumpla:

```ts
const temporizador = setTimeout(() => {
  mensaje.value = "";
}, 5000);

clearTimeout(temporizador);   // El callback ya no se ejecutará.
```

Es imprescindible cuando una acción puede repetirse. Piensa en un aviso que se oculta a los cinco segundos:

| Momento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Sin `clearTimeout()` { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 0 s | Se muestra el aviso A. Se ocultará a los 5 s. |
| 3 s | Se muestra el aviso B. Se ocultará a los 8 s. |
| 5 s | Se cumple el temporizador **de A** y oculta el aviso B, que solo ha estado dos segundos. |

La solución es anular siempre el temporizador anterior antes de crear el nuevo. Si no hay ninguno pendiente, `clearTimeout(undefined)` no hace nada:

```ts
let temporizador: number | undefined;

function mostrarAviso(texto: string): void {
  clearTimeout(temporizador);
  aviso.value = texto;
  temporizador = setTimeout(() => {
    aviso.value = "";
  }, 5000);
}
```

### 3.5. Repetir: `setInterval()`

`setInterval()` ejecuta la función **cada vez** que pasa el tiempo indicado, hasta que la detenemos con `clearInterval()`:

```ts
let minutos = 10;

const temporizador = setInterval(() => {
  minutos--;
  console.log(`Tu reserva caduca en ${minutos} minutos`);

  if (minutos === 0) {
    clearInterval(temporizador);
  }
}, 60_000);
```

El guion bajo de `60_000` solo facilita la lectura del número: son 60 000 milisegundos, un minuto.

| Función { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué hace { .table-content .table-bg-principal .table-cl-secundario } | Se anula con { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `setTimeout(f, ms)` | Ejecuta `f` una vez, cuando hayan pasado al menos `ms` milisegundos. | `clearTimeout(id)` |
| `setInterval(f, ms)` | Ejecuta `f` cada `ms` milisegundos. | `clearInterval(id)` |

!!! warning "Un intervalo que nadie detiene"

    Un `setInterval()` sigue funcionando hasta que se anula o se cierra la página, aunque el componente que lo creó ya no se vea. Cuando crees uno, decide en ese momento **quién y cuándo lo detendrá**.

### 3.6. El resultado llega en el callback

Este es el error más frecuente al empezar con la programación asíncrona. Queremos simular que las entradas disponibles tardan medio segundo en llegar:

```ts
function consultarEntradas(eventoId: number): number | undefined {
  let entradas: number | undefined;

  setTimeout(() => {
    entradas = 1800;
  }, 500);

  return entradas;   // Se ejecuta ANTES que el callback.
}

console.log(consultarEntradas(1));   // undefined
```

Cuando se asigna `1800`, la función ya ha terminado y ha devuelto `undefined`. **Un valor que llega más tarde no puede salir por un `return` que ya se ha ejecutado.**

La solución clásica es que quien llama envíe un callback, y que la función lo ejecute cuando tenga el resultado:

```ts
function consultarEntradas(
  eventoId: number,
  alRecibir: (entradas: number) => void
): void {
  setTimeout(() => {
    alRecibir(1800);
  }, 500);
}

consultarEntradas(1, (entradas) => {
  console.log(`Quedan ${entradas} entradas`);
});
```

Funciona, pero se complica enseguida. Si una consulta depende de otra, y esa de otra, los callbacks se anidan:

```ts
buscarEvento("Jazz al Port", (evento) => {
  consultarEntradas(evento.id, (entradas) => {
    reservar(evento.id, 2, (reserva) => {
      mostrarReserva(reserva);
      // ¿Y dónde se gestiona el error de cada paso?
    });
  });
});
```

Este código crece hacia la derecha, cuesta leerlo y no tiene un lugar claro para los errores. Las **promesas**, en la sesión 2, resuelven los dos problemas.

!!! example "Práctica guiada · Predecir y comprobar"

    Para cada fragmento, **escribe primero en un papel** el orden en que aparecerán los mensajes. Después, ejecútalo en la consola del navegador.

    1. Dos temporizadores:

        ```js
        setTimeout(() => console.log("A"), 300);
        setTimeout(() => console.log("B"), 100);
        console.log("C");
        ```

    2. Un temporizador dentro de otro. ¿A los cuántos milisegundos aparece «B»?

        ```js
        setTimeout(() => {
          console.log("A");
          setTimeout(() => console.log("B"), 100);
        }, 100);
        ```

    3. Un bucle con temporizadores. ¿Aparecen los tres números separados por un segundo?

        ```js
        for (let i = 1; i <= 3; i++) {
          setTimeout(() => console.log(i), 1000);
        }
        ```

        Cambia `1000` por `1000 * i` y explica la diferencia.

    4. Pon en marcha `const reloj = setInterval(() => console.log(new Date().toLocaleTimeString()), 1000);` y detenlo con `clearInterval(reloj)`.

---

### Resumen de la sesión 1

- El navegador usa **un solo hilo** para ejecutar JavaScript, dibujar la página y atender a la persona usuaria. Si lo ocupamos, la página se bloquea.
- Una operación **síncrona** termina antes de pasar a la siguiente línea. Una **asíncrona** se inicia, el programa continúa y su resultado llega más tarde.
- La comunicación asíncrona evita bloqueos, permite actualizar solo una parte y conserva el estado. A cambio, el orden es menos evidente y hay que gestionar la espera y los errores.
- El **bucle de eventos** ejecuta los callbacks de la cola cuando la pila de llamadas está vacía: primero, todo lo síncrono.
- `setTimeout()` ejecuta una función una vez y `setInterval()`, repetidamente. El tiempo es un mínimo. Se anulan con `clearTimeout()` y `clearInterval()`.
- Un resultado asíncrono no puede devolverse con `return`: se recibe en un callback.

### Autoevaluación de la sesión 1

Responde cada pregunta antes de abrir su solución.

??? question "1. `eventos.map((e) => e.nombre)` recibe un callback. ¿Es una operación asíncrona?"

    No. `map()` ejecuta el callback en el momento, una vez por elemento, y cuando termina el resultado ya está disponible. Es asíncrono lo que depende del tiempo, de la red o de la persona usuaria (apartado 2.2).

??? question "2. ¿Qué nota quien usa la página si una función síncrona tarda cuatro segundos? ¿Por qué?"

    Que la página no responde: los clics y el teclado no tienen efecto hasta que termina. El hilo que ejecuta la función es el mismo que atiende la interfaz (apartado 2.1).

??? question "3. Una compañera dice: «Si hago la petición asíncrona, los datos llegarán antes». ¿Tiene razón?"

    No. El servidor y la red tardan lo mismo. La ventaja es que la página sigue funcionando mientras tanto y puede informar de la espera (apartado 2.4).

??? question "4. Cita dos inconvenientes de la comunicación asíncrona y qué obliga a hacer cada uno."

    Por ejemplo: aparecen estados nuevos, y hay que decidir qué se muestra mientras se carga o si falla; y las respuestas pueden llegar en un orden distinto al de las peticiones, así que el código no puede suponer cuál llegará primero (apartado 2.4).

??? question "5. ¿Qué muestra este código y en qué orden? `console.log(1); setTimeout(() => console.log(2), 0); console.log(3);`"

    `1`, `3`, `2`. El callback pasa a la cola enseguida, pero solo se ejecuta cuando ha terminado todo el código síncrono (apartado 3.3).

??? question "6. Programas una acción para dentro de 500 ms y se ejecuta a los 2 segundos. ¿Es un error del navegador?"

    No. El tiempo es un mínimo. Probablemente había código síncrono ocupando el hilo, y el callback ha tenido que esperar (apartado 3.3).

??? question "7. ¿Qué error hay en `setTimeout(cerrarPanel(), 3000)`?"

    Los paréntesis ejecutan `cerrarPanel()` en ese momento, y `setTimeout()` recibe su resultado en lugar de la función. Debe ser `setTimeout(cerrarPanel, 3000)` o `setTimeout(() => cerrarPanel(), 3000)` (apartado 3.1).

??? question "8. Un aviso debe verse cinco segundos. Al mostrar dos seguidos, el segundo desaparece demasiado pronto. ¿Cómo se corrige?"

    Guardando el identificador que devuelve `setTimeout()` y anulando el temporizador anterior con `clearTimeout()` antes de crear el nuevo (apartado 3.4).

??? question "9. ¿Por qué no se puede devolver con `return` un valor que se obtiene dentro de un `setTimeout()`?"

    Porque la función termina, y devuelve su resultado, antes de que se ejecute el callback. El valor hay que entregarlo cuando llega: con un callback o, como veremos, con una promesa (apartado 3.6).

!!! salto-pagina-pdf ""
