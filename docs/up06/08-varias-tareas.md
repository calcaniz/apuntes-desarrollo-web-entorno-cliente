---

title: UP06 · Programación asíncrona · Varias tareas a la vez

---

FestWeb no necesita solo los eventos: también las reseñas. Con varias operaciones asíncronas hay que decidir si se hacen una detrás de otra o al mismo tiempo, y qué ocurre si falla alguna.

### 8.1. Una detrás de otra o a la vez

Dos `await` seguidos se ejecutan **en serie**: la segunda petición no empieza hasta que termina la primera.

```ts
const eventos = await cargarEventos();   // 1500 ms
const resenas = await cargarResenas();   //  900 ms más
// Total: 2400 ms
```

Las reseñas no necesitan los eventos para nada, así que estamos perdiendo 900 milisegundos. Si iniciamos las dos a la vez, esperaremos solo lo que tarde **la más lenta**:

```ts
const [eventos, resenas] = await Promise.all([
  cargarEventos(),
  cargarResenas(),
]);
// Total: 1500 ms
```

La pregunta que decide es siempre la misma: **¿la segunda necesita algo de la primera?**

| Situación { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Cómo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Buscar un evento por su nombre y, con su `id`, consultar las entradas. | En serie: dos `await` seguidos. |
| Cargar los eventos y las reseñas. | A la vez: `Promise.all()`. |

### 8.2. `Promise.all()`: todas o ninguna

`Promise.all()` recibe un array de promesas y devuelve una sola, que se cumple cuando se han cumplido **todas**. Su valor es un array con los resultados, en el mismo orden en que se enviaron las promesas, sin importar cuál terminó antes.

La escritura `const [eventos, resenas] = …` es la desestructuración de arrays que vimos en la UP05 (apartado 6): reparte los elementos en dos constantes.

Si **una** se rechaza, `Promise.all()` se rechaza en ese momento, con el motivo de la que ha fallado. Las demás siguen en marcha, pero sus resultados se pierden. Es lo adecuado cuando todas son imprescindibles.

### 8.3. `Promise.allSettled()`: esperar a todas

`Promise.allSettled()` espera a que terminen todas, bien o mal, y **nunca se rechaza**. Devuelve un objeto por promesa con su resultado:

```ts
const resultados = await Promise.allSettled([
  consultarEntradas(1),
  consultarEntradas(99),
]);

for (const resultado of resultados) {
  if (resultado.status === "fulfilled") {
    console.log("Entradas:", resultado.value);
  } else {
    console.log("Fallo:", mensajeDeError(resultado.reason));
  }
}
```

Al comprobar `status`, TypeScript sabe si el objeto tiene `value` o `reason`. Es útil cuando los resultados son independientes: mostrar los que han llegado e indicar cuáles no.

### 8.4. `Promise.race()` y `Promise.any()`: la primera

- `Promise.race()` termina con la **primera que termine**, tanto si se cumple como si se rechaza.
- `Promise.any()` se cumple con la **primera que se cumpla**. Solo se rechaza si fallan todas.

`any()` sirve cuando hay varias fuentes equivalentes y nos basta con una respuesta buena. `race()` se ha usado mucho para poner límites de tiempo; en el apartado 11.2 veremos una forma mejor, que además cancela la petición.

### 8.5. Elegir según lo que se puede perder

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Se cumple cuando… { .table-content .table-bg-principal .table-cl-secundario } | Se rechaza cuando… { .table-content .table-bg-principal .table-cl-secundario } | Úsalo si… { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|
| `Promise.all()` | se cumplen todas. | falla la primera. | Las necesitas todas. |
| `Promise.allSettled()` | han terminado todas. | Nunca. | Cada resultado vale por sí solo. |
| `Promise.any()` | se cumple la primera. | fallan todas. | Te basta con una respuesta buena. |
| `Promise.race()` | la primera en terminar se cumple. | la primera en terminar falla. | Solo importa la más rápida. |

En la práctica, muchas veces unas cosas son imprescindibles y otras no. En FestWeb, sin eventos no hay nada que enseñar, pero sin reseñas la página sigue siendo útil. Podemos expresarlo dando un valor alternativo **solo** a la parte prescindible:

```ts
const [eventos, resenas] = await Promise.all([
  cargarEventos(),                  // Si falla, falla todo.
  cargarResenas().catch(() => []),  // Si falla, seguimos sin reseñas.
]);
```

`cargarResenas().catch(() => [])` es una promesa que siempre se cumple, así que no puede hacer fallar al conjunto.

!!! warning "Las dos promesas tienen que empezar antes del primer `await`"

    `Promise.all([await a(), await b()])` vuelve a ejecutarlas en serie: cada `await` espera antes de pasar a la siguiente. Dentro del array van las llamadas **sin** `await`.

!!! example "Práctica guiada · Medir la diferencia"

    En la consola, con `esperar()` copiada sin tipos:

    ```js
    const pedir = async (nombre, ms) => { await esperar(ms); return nombre; };
    ```

    1. Mide la versión en serie:

        ```js
        console.time("serie");
        await pedir("eventos", 1500);
        await pedir("reseñas", 900);
        console.timeEnd("serie");
        ```

    2. Escribe la versión con `Promise.all()` y mídela con `console.time("a la vez")`. Anota los dos tiempos.
    3. Haz que una de las dos falle con `Promise.reject(new Error("Sin reseñas"))` en lugar de `pedir()`. ¿Qué devuelve `Promise.all()`? ¿Y `Promise.allSettled()`?
    4. Añade `.catch(() => [])` a la que falla y vuelve a probar con `Promise.all()`.

---

### Resumen de la sesión 3

- Una función `async` devuelve siempre una promesa. `await` detiene **esa función** hasta que la promesa termina y entrega su valor; el resto de la página sigue funcionando.
- Si la promesa se rechaza, `await` lanza el error y se captura con `try...catch`. `finally` se ejecuta siempre. El error se captura donde se puede hacer algo con él.
- Errores habituales: olvidar `await`, escribir `try` sin `await` dentro y usar `forEach()` con callbacks `async`.
- Una carga tiene tres estados, `"cargando"`, `"listo"` y `"error"`, que se guardan en **una** referencia con un tipo unión. Se inicia en `onMounted()`.
- Los avisos se anuncian con `role="status"` y `role="alert"`, explican qué ha pasado y ofrecen reintentar.
- Si una tarea depende de otra, se hacen en serie. Si no, a la vez con `Promise.all()`. `allSettled()`, `any()` y `race()` cubren otros casos.

### Autoevaluación de la sesión 3

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Qué devuelve `async () => 8`?"

    Una promesa que se cumple con el valor `8`. Una función `async` devuelve siempre una promesa (apartado 6.1).

??? question "2. Si `await` detiene la función tres segundos, ¿por qué no se bloquea la página?"

    Porque solo se detiene esa función. Al llegar al `await`, devuelve una promesa pendiente y deja libre el hilo, que puede atender clics y redibujar (apartado 6.5).

??? question "3. El `catch` de `try { cargarEventos(); } catch (error) { … }` no se ejecuta aunque la carga falle. ¿Por qué?"

    Falta `await`. El bloque `try` termina enseguida y la promesa se rechaza después, cuando ya nadie la vigila (apartado 6.6).

??? question "4. ¿Por qué `if (hayEntradas(id))` es siempre verdadero si `hayEntradas()` es `async`?"

    Porque devuelve una promesa, y un objeto siempre cuenta como verdadero. Hay que escribir `if (await hayEntradas(id))` (apartado 6.6).

??? question "5. ¿Qué ventaja tiene `ref<"cargando" | "listo" | "error">` frente a dos booleanos `cargando` y `hayError`?"

    Que no admite combinaciones imposibles, como cargando y error a la vez, y TypeScript detecta los valores mal escritos (apartado 7.1).

??? question "6. Al pulsar «Reintentar» se siguen viendo el error anterior y, debajo, el catálogo. ¿Qué falta?"

    Volver al estado inicial al principio de la función: `estadoCarga.value = "cargando"` y `mensajeCarga.value = ""` (apartado 7.2).

??? question "7. Dos consultas tardan 800 y 500 ms. ¿Cuánto se tarda con dos `await` seguidos? ¿Y con `Promise.all()`?"

    1300 ms en serie y 800 ms a la vez, lo que tarda la más lenta (apartado 8.1).

??? question "8. Pides las entradas de diez eventos con `Promise.all()` y falla una. ¿Qué obtienes? ¿Qué usarías para mostrar las otras nueve?"

    `Promise.all()` se rechaza y se pierden las nueve. Con `Promise.allSettled()` se recibe el resultado de cada una (apartados 8.2 y 8.3).

??? question "9. ¿Para qué sirve `.catch(() => [])` en `Promise.all([cargarEventos(), cargarResenas().catch(() => [])])`?"

    Para que un fallo en las reseñas, que son prescindibles, no impida mostrar los eventos: en ese caso se continúa con una lista vacía (apartado 8.5).

!!! salto-pagina-pdf ""
