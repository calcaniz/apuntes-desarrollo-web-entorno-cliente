---

title: UP08 · Desarrollo de componentes con Vue · Diseñar los stores

---

### 8.1. Dónde vive cada dato

Al descubrir los stores, la tentación es ponerlo todo en uno. Pero un estado global es fácil de leer y difícil de seguir: cualquiera puede cambiarlo. Antes de mover un dato, pregúntate quién lo necesita.

| Lugar { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Cuándo { .table-content .table-bg-principal .table-cl-secundario } | En FestWeb { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| El **componente**, con `ref()` | Solo lo usa él | Si un panel está abierto, lo escrito en un formulario |
| La **dirección** | Debe conservarse al enviar el enlace | Qué evento se ve |
| Un **store** | Lo usan varias vistas | Los favoritos, la cesta, los eventos |
| El **navegador** | Debe seguir ahí mañana | Los favoritos y la cesta, en `localStorage` |
| El **servidor** | Es de todos | Los eventos, las reseñas, las reservas |

Un dato puede estar en dos sitios, pero solo uno **manda**. El servidor manda sobre los eventos; el store guarda la última copia que conocemos.

### 8.2. Un store por tema

Se reparten por asunto, no por vista: `favoritos`, `catalogo`, `cesta`. Si hubiera un store para cada página volveríamos a tener los datos encerrados.

Un store puede usar otro:

```ts
export const useAgendaStore = defineStore("agenda", () => {
  const catalogo = useCatalogoStore();
  const favoritos = useFavoritosStore();

  const eventos = computed(() =>
    catalogo.eventos.filter((evento) => favoritos.esFavorito(evento.id))
  );

  return { eventos };
});
```

La agenda no guarda ninguna lista: la **calcula**. Si guardase una copia, habría que actualizarla cada vez que cambiara cualquiera de los otros dos.

!!! tip "No guardes lo que puedas calcular"

    Dos datos que deben coincidir acaban, tarde o temprano, sin coincidir. Si uno se deduce del otro, que sea un `computed()`.

### 8.3. El catálogo, en un store

El store del catálogo contiene los eventos y las reseñas, y se encarga de pedirlos. Aquí se aprecia la ventaja de haber extraído `usePeticion()`: funciona igual dentro de un store.

```ts
export const useCatalogoStore = defineStore("catalogo", () => {
  const eventos = ref<IEvento[]>([]);
  const resenas = ref<IResena[]>([]);

  const { estado, mensaje, cargar, cancelar } = usePeticion(async (signal) => {
    const catalogo = await cargarCatalogo(signal);
    eventos.value = catalogo.eventos;
    resenas.value = catalogo.resenas;
  });

  // …
});
```

Las vistas no saben de dónde salen los datos. Les basta con `eventos`, `estado` y `mensaje`.

### 8.4. Cargar una sola vez

¿Quién debe iniciar la carga? Si lo hace `CatalogoView`, al entrar directamente en `/eventos/4` no habría datos. Si lo hacen todas las vistas, se pediría varias veces. Lo resolvemos con una función que se puede llamar sin miedo:

```ts
let iniciado = false;

function iniciar(): void {
  if (!iniciado) {
    iniciado = true;
    cargar();
  }
}
```

`iniciado` es una variable normal, no una referencia: ninguna plantilla la necesita. `App.vue` llama a `iniciar()` al montarse y `cargar()` queda para el botón **Reintentar**.

Ahora, ir a una ficha y volver no repite ninguna petición. A cambio, los datos pueden quedarse antiguos, y por eso se mantiene la actualización periódica de la UP07.

### 8.5. Acciones que fallan

El store se ocupa de los **datos**. Los **mensajes** dependen de cada pantalla: en una ficha van en un párrafo y en un diálogo, dentro de él. Así, una acción deshace lo que haga falta y deja pasar el error:

```ts
async function borrarResena(id: number): Promise<void> {
  const anteriores = resenas.value;
  resenas.value = anteriores.filter((resena) => resena.id !== id);

  try {
    await eliminarResena(id);
  } catch (error) {
    resenas.value = anteriores;   // Los datos, aquí.
    throw error;                  // El mensaje, en quien ha llamado.
  }
}
```

```ts
// En la vista
try {
  await catalogo.borrarResena(id);
} catch (error) {
  aviso.value = `No se ha podido borrar la reseña. ${mensajeDeError(error)}`;
}
```

Es el mismo reparto que hicimos con los servicios: cada capa resuelve lo que sabe resolver.

```mermaid
flowchart LR
  V[Vista] --> S[Store]
  S --> R[Servicio]
  R --> A[(API)]
```

### 8.6. Conservar el estado

El estado de Pinia está en memoria: al recargar, empieza de cero. Para conservar una parte, se lee al crear el store y se guarda al cambiar:

```ts
const ids = ref<number[]>(recuperarFavoritos());

watch(ids, guardarFavoritos);
```

Ya no hay que acordarse de guardar en cada sitio donde se modifican los favoritos: hay una sola línea, y está junto al dato. Estas funciones son las de la UP05, sin cambios.

Como `alternarFavorito()` devuelve una lista nueva, `watch` detecta el cambio. Si se modificara la lista con `push()`, haría falta la opción `{ deep: true }`. Es lo que ocurre con la cesta, que es una clase y cambia por dentro.

!!! warning "Qué no se guarda"

    Nunca contraseñas ni datos de pago, y tampoco lo que el servidor puede cambiar, como las entradas disponibles: al volver mañana se vería un dato falso con aspecto de verdadero.

!!! example "Práctica guiada · Contar peticiones"

    Cuando termines el paso 4 de la A08.03:

    1. Con el panel **Red** abierto, entra en el catálogo, abre una ficha, vuelve y abre otra. ¿Cuántas veces se piden los eventos?
    2. Recarga estando en una ficha. ¿Funciona? ¿Quién ha iniciado la carga?
    3. Comenta el `if` de `iniciar()` y llama a la función también desde `CatalogoView`. Repite el paso 1.
    4. Deshaz el cambio. Da de alta un evento y vuelve al catálogo. ¿Aparece? ¿Se han vuelto a pedir los eventos?

---

### Resumen de la sesión 3

- Un store es un estado que no pertenece a ningún componente. Todos los que lo usan ven lo mismo.
- Se define con una función: `ref()` es el estado, `computed()` los datos calculados y las funciones, las acciones.
- La función de un composable se ejecuta en cada llamada; la de un store, una sola vez.
- Los datos se extraen con `storeToRefs()`; las funciones, directamente.
- Un dato va en un store solo si lo necesitan varias vistas. Cada dato tiene un único lugar que manda.
- Lo que se puede calcular no se guarda.
- Las acciones gestionan los datos y vuelven a lanzar el error; la vista muestra el mensaje.
- El estado está en memoria. Para conservarlo, se lee al crear el store y se guarda con `watch`.

### Autoevaluación de la sesión 3

Responde cada pregunta antes de abrir su solución.

??? question "1. ¿Por qué no basta con guardar los favoritos en `CatalogoView`?"

    Porque los necesitan la cabecera y la ficha, que no están dentro de esa vista. Además, al cambiar de vista se desmonta y se pierden (apartado 7.1).

??? question "2. ¿En qué se diferencia un store de un composable?"

    En que su función se ejecuta una sola vez: el estado es común. La de un composable se ejecuta en cada llamada (apartado 7.3).

??? question "3. La cabecera muestra siempre 0 favoritos, sin errores. ¿Qué sospechas?"

    Que se ha desestructurado el store sin `storeToRefs()` (apartado 7.5).

??? question "4. ¿Pondrías en un store si el diálogo de las reseñas está abierto?"

    No: solo lo usa un componente. Basta con una `ref()` (apartado 8.1).

??? question "5. La agenda depende de los eventos y de los favoritos. ¿Por qué no guarda su propia lista?"

    Porque se puede calcular. Una copia habría que actualizarla con cada cambio de los otros dos (apartado 8.2).

??? question "6. ¿Para qué sirve `iniciado`?"

    Para que `iniciar()` pueda llamarse desde varios sitios y los datos se pidan una sola vez (apartado 8.4).

??? question "7. En `borrarResena()`, ¿qué pasaría sin `throw error`?"

    Que la reseña volvería a aparecer sin explicación: la vista no sabría que ha fallado (apartado 8.5).

??? question "8. ¿Por qué la cesta necesita `{ deep: true }` y los favoritos no?"

    Los favoritos se sustituyen por una lista nueva. La cesta es el mismo objeto, que cambia por dentro (apartado 8.6).

!!! salto-pagina-pdf ""
