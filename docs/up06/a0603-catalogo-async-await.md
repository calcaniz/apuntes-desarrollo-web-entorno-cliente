---

title: A06.03 · El catálogo que carga

---

## A06.03. El catálogo que carga

FestWeb ya espera los eventos con una promesa. Ahora lo hará mejor:

- El código se leerá de arriba abajo, con `async` y `await`.
- Los eventos y las reseñas se pedirán **a la vez**. Si fallan las reseñas, el catálogo se mostrará igualmente.
- El aviso y el error pasarán a un componente reutilizable.

Es la actividad de la **sesión 3** y pone en práctica los apartados 6, 7 y 8. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 3 · async y await (apartados 6, 7 y 8) |
| Criterios | CE07-c, CE07-d |
| Duración | 2 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, Vite, TypeScript, Git (Git Flow), DevTools (Red), Vue DevTools y Laboratorio de async y await |
| Punto de partida | Proyecto de la A06.02 y su archivo del proyecto |
| Resultado | Carga de eventos y reseñas con `async` y `await`, y componente `EstadoCarga.vue` |
| Entrega | Informe PDF del laboratorio y archivo del proyecto actualizado, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a06-03-async-await` (rama `feature/a06-03-async-await`). Confirma los cambios al terminar cada paso.

Abre el laboratorio y elige el punto de partida: tu código de la A06.02 guardado en el navegador, el archivo del proyecto o la versión del profesorado.

[Abrir el laboratorio en una pestaña nueva](../assets/up06/laboratorio-async-await.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up06/laboratorio-async-await.html"
        title="Laboratorio de async y await: el catálogo que carga"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Leer y convertir | Predecir un orden, reconocer errores habituales y convertir una cadena de `then()`. |
| 2. Errores y tareas a la vez | Escribir `mensajeDeError()` y `cargarCatalogo()`. |
| 3. Integración | Escribir `iniciarCatalogo()` con `await` y ejecutar las pruebas del paso 7. |

Cuando termines, descarga el PDF (`A06.03_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto actualizado, y súbelos a Aules.

### 3. Un mensaje para cada error

Crea `src/utils/errores.ts`:

```ts
export const mensajeDeError = (error: unknown): string => {
  /* TODO */
};
```

Si recibe un `Error`, devuelve su mensaje. Con cualquier otro valor, devuelve `Se ha producido un error desconocido.`

### 4. Los eventos y las reseñas, a la vez

En `services/catalogo.ts`, añade la carga de las reseñas y una función que reúne todo lo que necesita el catálogo:

```ts
export const cargarResenas = (): Promise<IResena[]> => {
  return simularPeticion([...resenasIniciales], 900);
};

export interface DatosCatalogo {
  eventos: IEvento[];
  resenas: IResena[];
}

export const cargarCatalogo = async (): Promise<DatosCatalogo> => {
  /* TODO */
};
```

`cargarCatalogo()` pide las dos cosas **a la vez** y devuelve un objeto con las dos listas:

- Si fallan las reseñas, continúa con una lista vacía: son prescindibles.
- Si fallan los eventos, deja pasar el error: sin ellos no hay catálogo.

### 5. El componente `EstadoCarga.vue`

Crea `src/components/EstadoCarga.vue` con el código del apartado 7.3. Recibe el estado y el mensaje, muestra el aviso o el error y emite `reintentar`.

### 6. Conectar `App.vue`

**El estado.** Sustituye `cargando` y `errorCarga` por una sola referencia con tres valores posibles y otra para el mensaje. Las reseñas también empiezan vacías:

```ts
const resenas = ref<IResena[]>([]);
const estadoCarga = ref<"cargando" | "listo" | "error">("cargando");
const mensajeCarga = ref("");
```

**La carga.** Escribe de nuevo `iniciarCatalogo()`, ahora como función `async`:

```ts
async function iniciarCatalogo(): Promise<void> {
  estadoCarga.value = "cargando";
  mensajeCarga.value = "";

  try {
    const catalogo = /* TODO: esperar cargarCatalogo() */;
    /* TODO: guardar los eventos (con recuperarEventos), las reseñas y el estado */
  } catch (error) {
    /* TODO: guardar el mensaje y el estado */
  }
}
```

**La plantilla.** Sustituye los dos `<div class="estado-carga">` por el componente:

```vue
<EstadoCarga
  v-if="estadoCarga !== 'listo'"
  :estado="estadoCarga"
  :mensaje="mensajeCarga"
  @reintentar="iniciarCatalogo"
/>

<CatalogoEventos v-else … />
```

Actualiza también las condiciones del botón **Añadir evento** y de la cesta: ahora dependen de `estadoCarga`. TypeScript te señalará los lugares donde se usaban las referencias antiguas.

### 7. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Abrir la página | Aviso de carga durante 1,5 segundos. Después, ocho tarjetas con su valoración. |
| Recargar y elegir **Sin conexión** durante la carga | Mensaje de error y botón **Reintentar**. |
| Recuperar la conexión y pulsar **Reintentar** | Aviso de carga y, después, las tarjetas. |
| Hacer que `cargarResenas()` falle siempre: `return Promise.reject(new Error("Sin reseñas"))` | Las ocho tarjetas, todas con «Sin reseñas». Deshaz el cambio después. |
| Observar `estadoCarga` en las **Vue DevTools** durante una recarga | Pasa de `"cargando"` a `"listo"`. |
| Abrir las reseñas, publicar una y borrarla | Funciona como antes. |
| `npm run type-check` | Termina sin errores. |

Cuando todas las pruebas sean correctas, finaliza la funcionalidad para integrarla en `develop`.

### 8. Resultado esperado

Al finalizar la actividad:

- No queda ningún `then()` en `App.vue`.
- El estado de la carga está en una sola referencia, y `EstadoCarga.vue` la muestra.
- Los eventos y las reseñas se piden a la vez, y un fallo en las reseñas no impide ver el catálogo.
- La rama `feature/a06-03-async-await` está integrada en `develop`.
- El informe y el archivo del proyecto están entregados en Aules.

### 9. Cierre de la actividad

Responde brevemente:

1. ¿Cuánto tardaría la carga si `cargarCatalogo()` usara dos `await` seguidos? ¿Por qué aquí no es necesario?
2. ¿Por qué `cargarCatalogo()` no captura el error de los eventos y `App.vue`, sí?
3. Compara tu `iniciarCatalogo()` con la de la A06.02. ¿Cuál te resulta más fácil de leer? ¿Hacen lo mismo?
4. ¿Qué combinación sin sentido permitían `cargando` y `errorCarga` que `estadoCarga` no permite?
