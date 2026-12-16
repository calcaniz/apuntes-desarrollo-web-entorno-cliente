---

title: UP09 · Aplicaciones Vue con TypeScript · Probar el estado

---

### 7.1. Qué hace que algo sea fácil de probar

`longitudMinima()` se prueba en una línea porque es una **función pura**: con los mismos datos da siempre el mismo resultado, y no cambia nada fuera. Otras piezas dependen de algo más:

| Depende de… { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Ejemplo { .table-content .table-bg-principal .table-cl-secundario } | Cómo se prueba { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| La fecha o el tiempo | `desdeHoy()` | Se fija el reloj. |
| Otra función | `primerError()` | Se le pasa una de prueba. |
| La reactividad de Vue | `useFormulario()` | Se espera con `nextTick()`. |
| Pinia y `localStorage` | `useFavoritosStore()` | Se empieza de cero en cada prueba. |
| El servidor | `FormularioEvento` | Se simula el servicio. Lo veremos en la sesión 4. |

Si una función resulta muy difícil de probar, suele ser porque hace demasiadas cosas. Separar el cálculo de lo demás la hace más fácil de probar **y** de entender.

### 7.2. Preparar cada prueba

Las pruebas no deben depender unas de otras. Si la segunda solo pasa cuando se ha ejecutado la primera, un día fallará sin motivo aparente. Lo que haga falta al principio se prepara en `beforeEach()`, y lo que haya que deshacer, en `afterEach()`:

```ts
beforeEach(() => {
  localStorage.clear();
});
```

### 7.3. Fijar el reloj

`desdeHoy()` rechaza las fechas anteriores a hoy. ¿Con qué fecha la probamos? Si escribimos `2027-06-15`, la prueba funcionará hasta el 15 de junio de 2027 y fallará al día siguiente, **sin que nadie haya cambiado nada**.

Vitest puede sustituir el reloj:

```ts
describe("desdeHoy", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2027, 5, 15, 10, 0));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("acepta la fecha de hoy", () => {
    expect(desdeHoy()("2027-06-15")).toBe("");
  });
});
```

Para el código, hoy es 15 de junio de 2027 a las diez de la mañana. Recuerda que en `new Date()` los meses empiezan en 0.

También sustituye a `setTimeout()`. Para probar el límite de 8 segundos de `usePeticion()` no hace falta esperar: `await vi.advanceTimersByTimeAsync(8000)` adelanta el reloj.

### 7.4. Funciones que apuntan lo que pasa

`primerError()` debe **parar** en el primer error. ¿Cómo se comprueba que algo no ha ocurrido? Con una función que apunta cuándo la llaman, creada con `vi.fn()`:

```ts
it("no ejecuta las reglas que siguen a la que falla", () => {
  const segunda = vi.fn(() => "segundo error");

  expect(primerError("", [() => "primer error", segunda])).toBe("primer error");
  expect(segunda).not.toHaveBeenCalled();
});
```

| Comparación { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Comprueba { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `toHaveBeenCalled()` | Que se ha llamado. |
| `toHaveBeenCalledTimes(2)` | Cuántas veces. |
| `toHaveBeenCalledWith("ana", 3)` | Con qué argumentos, alguna de las veces. |

A las piezas que ocupan el lugar de otras en una prueba se las llama **dobles**. Se usan cuando la pieza de verdad es lenta, cambia o no se puede observar. Si todo en tu prueba es un doble, ya no pruebas nada tuyo.

### 7.5. Un composable

`useFormulario()` solo necesita la reactividad, que funciona sin componentes:

```ts
const crear = () =>
  useFormulario({ nombre: "" }, { nombre: [obligatorio(), longitudMinima(3)] });

it("al empezar no es válido, pero no muestra errores", () => {
  const { esValido, errorDe } = crear();

  expect(esValido.value).toBe(false);
  expect(errorDe("nombre")).toBe("");
});
```

Los `computed()` se recalculan en el momento de leerlos. Los `watch()`, en cambio, se ejecutan **un instante después** del cambio. Por eso hay que esperar:

```ts
it("el error del servidor desaparece al corregir el campo", async () => {
  const { datos, errorDe, ponerErrores } = crear();
  ponerErrores({ nombre: "Ya existe." });
  expect(errorDe("nombre")).toBe("Ya existe.");

  datos.nombre = "Nits al Castell";
  await nextTick();

  expect(errorDe("nombre")).toBe("");
});
```

Una prueba que espera es una función `async`. Si olvidas el `await`, comprobará el valor antiguo.

!!! nota "Composables que usan el ciclo de vida"

    Los que llaman a `onMounted()`, como `useConexion()`, necesitan un componente. Para probarlos se monta uno mínimo que solo llama al composable, con las herramientas de la sesión 4.

### 7.6. Un store

Cada prueba empieza con una instancia nueva de Pinia. Si no, los favoritos que marca una aparecerían en la siguiente:

```ts
beforeEach(() => {
  localStorage.clear();
  setActivePinia(createPinia());
});

it("alternar marca y desmarca", () => {
  const favoritos = useFavoritosStore();

  favoritos.alternar(4);
  expect(favoritos.esFavorito(4)).toBe(true);

  favoritos.alternar(4);
  expect(favoritos.total).toBe(0);
});
```

Para comprobar que los favoritos se conservan, hacemos lo mismo que haría una persona: marcar uno, **volver a abrir la aplicación** y mirar si sigue ahí. Abrirla de nuevo es crear otra Pinia:

```ts
it("recupera los favoritos guardados", async () => {
  useFavoritosStore().alternar(4);
  await nextTick();
  setActivePinia(createPinia());

  expect(useFavoritosStore().ids).toEqual([4]);
});
```

Fíjate en que la prueba no menciona la clave `festweb-favoritos`. Si mañana se guardan de otra forma, seguirá sirviendo: comprueba **lo que hace** el store, no cómo lo hace.

!!! example "Práctica guiada · El límite de tiempo"

    1. Escribe una prueba de `usePeticion()` con una función que nunca responde: `() => new Promise(() => {})`. ¿Cancela al pasar el límite? Recuerda que la función recibe una señal.
    2. Usa `vi.useFakeTimers()` y `vi.advanceTimersByTimeAsync()` para que no tarde 8 segundos.
    3. ¿Qué mensaje muestra Vitest sobre `onScopeDispose()`? Investiga para qué sirve `effectScope()`.

---

### Resumen de la sesión 3

- Una prueba automática ejecuta tu código y comprueba el resultado. Su mayor valor es avisar cuando algo deja de funcionar.
- `describe` agrupa, `it` es una prueba y `expect` comprueba. Sin `expect`, la prueba pasa siempre.
- `toBe` compara valores; `toEqual`, el contenido de objetos y listas.
- Los defectos están en los límites. `it.each()` prueba muchos valores con poco código.
- Una prueba debe dar siempre el mismo resultado: se fija el reloj y se empieza de cero cada vez.
- `vi.fn()` apunta sus llamadas. Sirve para comprobar que algo ha ocurrido o que no.
- Para saber si tus pruebas sirven, estropea el código y mira si fallan.

### Autoevaluación de la sesión 3

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Por qué falla `expect([1, 2]).toBe([1, 2])`?"

    Porque son dos listas distintas con el mismo contenido. Para comparar el contenido se usa `toEqual()` (apartado 6.4).

??? question "2. Ya pruebas `enteroEntre(1, 100)` con 50. ¿Qué dos casos añadirías primero?"

    Los límites, 1 y 100. Después, 0 y 101 (apartado 6.5).

??? question "3. Una prueba no tiene `expect()`. ¿Qué resultado da?"

    Pasa, siempre que el código no lance un error. No comprueba nada (apartado 6.7).

??? question "4. Una prueba funciona en clase y falla al año siguiente, sin cambios. ¿Qué sospechas?"

    Que depende de la fecha. Hay que fijar el reloj con `vi.setSystemTime()` (apartado 7.3).

??? question "5. ¿Cómo se comprueba que una función **no** se ha llamado?"

    Se pasa una creada con `vi.fn()` y se usa `expect(f).not.toHaveBeenCalled()` (apartado 7.4).

??? question "6. Cambias un dato del formulario y el error del servidor sigue ahí en la prueba. ¿Qué falta?"

    `await nextTick()`: los `watch()` se ejecutan un instante después del cambio (apartado 7.5).

??? question "7. ¿Por qué se llama a `setActivePinia(createPinia())` antes de cada prueba?"

    Para que cada una empiece con los stores recién creados y no dependa de las anteriores (apartado 7.6).

??? question "8. La cuarta prueba falla. La arreglas copiando en `toBe()` lo que devuelve la función. ¿Qué riesgo hay?"

    Que el código tenga un defecto y la prueba lo dé ahora por bueno (apartado 6.7).

!!! salto-pagina-pdf ""
