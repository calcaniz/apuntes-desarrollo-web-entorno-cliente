---

title: A07.02 · Crear y borrar sin recargar

---

## A07.02. Crear y borrar sin recargar

FestWeb ya lee de la API. Ahora también la modificará: las altas y las reseñas se guardarán en el servidor, y la página mostrará el resultado sin recargarse.

Es la actividad de la **sesión 2** y pone en práctica los apartados 4 y 5. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 2 · Modificar los datos (apartados 4 y 5) |
| Criterios | CE07-e, CE07-f |
| Duración | 3 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, Vite, TypeScript, Node.js, Git (Git Flow), DevTools (Red) y Laboratorio de envío de datos |
| Punto de partida | Proyecto de la A07.01 y su archivo del proyecto |
| Resultado | Alta de eventos, publicación y borrado de reseñas en el servidor |
| Entrega | Informe PDF del laboratorio y archivo del proyecto, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a07-02-crear-borrar` (rama `feature/a07-02-crear-borrar`). Confirma los cambios al terminar cada paso.

[Abrir el laboratorio en una pestaña nueva](../assets/up07/laboratorio-envio.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up07/laboratorio-envio.html"
        title="Laboratorio de envío de datos: crear y borrar sin recargar"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 0. Punto de partida | Continuar desde tu A07.01, cargar el archivo del proyecto o usar la versión del profesorado. |
| 1. Enviar datos | Decidir qué peticiones se pueden repetir y completar un `POST`. |
| 2. El servicio | Escribir `enviarJson()` y `crearEvento()`. |
| 3. La página | Escribir `gestionarAltaEvento()` y `borrarResena()`. |
| 4. Integración | Ejecutar las pruebas del paso 8. |

Cuando termines, descarga el PDF (`A07.02_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto, y súbelos a Aules.

### 3. Una función para enviar JSON

En `services/peticiones.ts`:

```ts
export const enviarJson = async (
  metodo: "POST" | "PUT" | "PATCH",
  ruta: string,
  datos: unknown
): Promise<unknown> => {
  /* TODO */
};
```

- Envía `datos` convertidos a JSON, con las cabeceras `Content-Type` y `Accept`.
- Devuelve los datos de la respuesta. No captura los errores.

### 4. Crear eventos y reseñas en el servicio

En `services/catalogo.ts`, define qué datos se envían. El `id`, la imagen y las entradas vendidas no están: los decide el servidor.

```ts
export type DatosEvento = Pick<
  IEvento,
  "nombre" | "categoria" | "localidad" | "fecha" | "precioEntrada" | "aforoTotal" | "destacado"
>;
export type DatosResena = Omit<IResena, "id">;

export const crearEvento = async (datos: DatosEvento): Promise<IEvento> => {
  /* TODO: enviar, comprobar con esEventoValido() y devolver el evento creado */
};

export const crearResena = async (datos: DatosResena): Promise<IResena> => {
  /* TODO: igual, con "/resenas" y esResenaValida() */
};

export const eliminarResena = async (id: number): Promise<void> => {
  /* TODO: DELETE. La respuesta no tiene contenido. */
};
```

Si lo que responde el servidor no es válido, lanzan un `Error` con los mensajes `El evento recibido no tiene el formato esperado.` y `La reseña recibida no tiene el formato esperado.`

### 5. El alta, con el servidor

En `App.vue`, declara dos referencias nuevas y saca a una función la preparación de los datos, que antes estaba dentro del alta:

```ts
const enviando = ref(false);
const erroresServidor = ref<Record<string, string>>({});

const obtenerDatosEvento = (): DatosEvento => {
  const datos = datosFormulario.value;

  return {
    nombre: datos.nombre.trim(),
    categoria: datos.categoria,
    localidad: datos.localidad.trim(),
    fecha: datos.fecha,
    precioEntrada: datos.precio,
    aforoTotal: datos.aforo,
    destacado: datos.destacado,
  };
};
```

Convierte `gestionarAltaEvento()` en una función `async`. Después de comprobar que el formulario es válido:

1. Si ya se está enviando, termina. Si no, lo indica y borra los errores y el mensaje anteriores.
2. Crea el evento y añade a la lista **el que devuelve el servidor**. Muestra el mensaje de siempre y vacía el formulario.
3. Si falla, guarda en `erroresServidor` los errores de los campos, muestra `mensajeDeError(error)` y conserva lo escrito.
4. En los dos casos, al final deja de estar enviando.

En la plantilla, desactiva el botón mientras se envía y muestra el error del servidor debajo del error del cliente:

```vue
<p v-if="intentoEnvio && errores.nombre" class="error-campo">
  {{ errores.nombre }}
</p>
<p v-else-if="erroresServidor.nombre" class="error-campo">
  {{ erroresServidor.nombre }}
</p>
```

```vue
<button class="boton-formulario" type="submit" :disabled="enviando">
  {{ enviando ? "Guardando…" : "Añadir evento" }}
</button>
```

Haz lo mismo con los demás campos. Dos tienen otro nombre en el servidor: el precio es `precioEntrada` y el aforo, `aforoTotal`.

### 6. Publicar una reseña

Aquí hay un problema nuevo. `PanelResenas.vue` **emite** `publicar` y, sin esperar, vacía el formulario y da las gracias. Pero ahora la publicación tarda y puede fallar. Quien emite un evento no recibe ninguna respuesta: no puede saber cómo ha terminado.

La solución es que el padre le pase la **función** como propiedad. Así, el panel puede llamarla y esperarla:

```ts
const props = defineProps<{
  evento: IEvento;
  resenas: readonly IResena[];
  publicar: (autor: string, puntuacion: number, comentario: string) => Promise<void>;
  aviso: string;
}>();

const publicando = ref(false);
```

Quita `publicar` de `defineEmits` y cambia el manejador del envío, que pasa a ser `async`. Después de las validaciones y de leer los datos:

```ts
publicando.value = true;
resultado.value = "";

try {
  await props.publicar(autor, puntuacion, comentario);
  /* TODO: el mensaje de agradecimiento, reiniciar el formulario,
     actualizar el contador y devolver el foco, como antes */
} catch (error) {
  resultado.value = mensajeDeError(error);
} finally {
  publicando.value = false;
}
```

Si `publicando` ya es `true`, el manejador termina sin enviar nada. El botón **Publicar reseña** se desactiva mientras vale `true`.

En `App.vue`, `publicarResena()` crea la reseña en el servidor y la añade a la lista. **No captura** los errores: los espera el panel. En la plantilla, cambia la conexión:

```vue
<PanelResenas
  v-if="eventoAbierto !== null"
  :evento="eventoAbierto"
  :resenas="resenasDeEvento(eventoAbierto.id)"
  :publicar="publicarResena"
  :aviso="mensaje"
  @cerrar="cerrarResenas"
  @borrar="borrarResena"
/>
```

!!! nota "¿Evento o función?"

    Los eventos siguen siendo la opción normal: el hijo avisa y se desentiende. Pasa una función solo cuando el hijo necesite **esperar el resultado**.

### 7. Borrar una reseña

Convierte `borrarResena()` en una función optimista (apartado 5.4):

1. Guarda la lista actual.
2. Quita la reseña de la página.
3. Pide al servidor que la borre.
4. Si falla, recupera la lista y escribe en `mensaje` `No se ha podido borrar la reseña.`, seguido del motivo.

El diálogo tapa la página, así que el mensaje tiene que verse **dentro** del panel. Para eso es la propiedad `aviso`. En `PanelResenas.vue`, muéstrala encima de la lista y elimina el texto «La reseña se ha borrado.»: al ver desaparecer la reseña, sobra.

```vue
<p class="error-campo" role="alert">{{ props.aviso }}</p>
```

Para que no aparezca un mensaje antiguo, vacía `mensaje` en `abrirResenas()` y al principio de `borrarResena()`.

### 8. Pruebas que debes realizar

Con los dos programas en marcha y el panel **Red** abierto:

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Dar de alta un evento | Un `POST` con código 201. La tarjeta aparece sin recargar y el formulario se vacía. |
| Recargar la página | El evento sigue ahí. Abre FestWeb en otro navegador: también está. |
| Dar de alta «Jazz al Port» con la fecha 10/07/2027 | Código 400. «Ya hay un evento con ese nombre en esa fecha.», junto al nombre. No se pierde lo escrito. |
| Con un retraso de 3 segundos, dar de alta un evento pulsando varias veces el botón | El botón indica «Guardando…». Solo hay un `POST` y un evento nuevo. |
| Publicar una reseña, con el mismo retraso | El formulario no se vacía hasta que llega la respuesta. Después, la reseña aparece y cambia la media de la tarjeta. |
| Borrar una reseña, con el mismo retraso | Desaparece al momento. En el panel **Red** aparecen `OPTIONS` y `DELETE`. |
| Con el fallo **Siempre, con un 500**, borrar una reseña | Desaparece y vuelve a su sitio, con «No se ha podido borrar la reseña. El servidor ha tenido un problema.» |
| Con ese fallo, publicar una reseña y dar de alta un evento | Se ve el motivo y se conserva lo escrito. Quita el fallo y el retraso, y vuelve a enviar: funciona. |
| `npm run type-check` | Termina sin errores. |

Cuando todo funcione, finaliza la funcionalidad con Git Flow para integrarla en `develop`.

### 9. Resultado esperado

Al finalizar la actividad:

- Las altas y las reseñas se guardan en el servidor, que asigna los identificadores. Ya no se usa `Date.now()` como `id`.
- La página muestra cada cambio sin recargarse.
- No se puede enviar dos veces el mismo formulario.
- Los errores del servidor aparecen junto a su campo y no se pierde lo escrito.
- El borrado es inmediato y se deshace si falla.
- El informe y el archivo del proyecto están entregados en Aules.

### 10. Cierre de la actividad

Responde brevemente:

1. ¿Qué propiedades del evento creado no habías enviado? ¿De dónde salen?
2. ¿Por qué el alta espera al servidor y el borrado no?
3. ¿Qué ocurriría si `enviando.value = false` estuviera dentro del `try`?
4. ¿Por qué `publicarResena()` no captura el error? ¿Qué vería la persona usuaria si lo hiciera?
5. Antes del `DELETE` aparece una petición `OPTIONS` que no has escrito. ¿Quién la hace y para qué?
