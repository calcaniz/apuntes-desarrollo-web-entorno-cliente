---

title: UP07 · Consumo de APIs y gestión de datos externos · Enviar datos

---

!!! abstract "Sesión 2 · Modificar los datos"

    **Apartados:** 4. Enviar datos · 5. Actualizar la página

    **Al terminar la sesión serás capaz de:**

    - Enviar datos en JSON con `POST`, `PUT` y `PATCH`, y borrar con `DELETE`.
    - Reconocer qué peticiones se pueden repetir sin peligro.
    - Actualizar la página con la respuesta del servidor, sin recargarla.
    - Evitar los envíos dobles y mostrar los errores en su campo.
    - Elegir entre esperar al servidor o adelantarse a él.

    **Actividad de la sesión:** A07.02. Crear y borrar sin recargar.

### 4.1. Las partes de un envío

Para crear un evento hay que decir tres cosas que en un `GET` no hacían falta:

```ts
const respuesta = await pedir("/eventos", {
  method: "POST",                                   // 1. Qué se quiere hacer.
  headers: { "Content-Type": "application/json" },  // 2. En qué formato van los datos.
  body: JSON.stringify(datos),                      // 3. Los datos.
});
```

1. **`method`**: si no se indica, es `GET`.
2. **`Content-Type`**: el servidor recibe una secuencia de caracteres. Esta cabecera le dice cómo interpretarla. Sin ella, nuestra API responde con un 415.
3. **`body`**: el cuerpo. Tiene que ser texto o alguno de los objetos que veremos en la sesión 3. Un objeto normal hay que convertirlo con `JSON.stringify()`.

!!! warning "El error más silencioso"

    Si escribes `body: datos` con un objeto, no se produce ningún error en el navegador. Se envía, literalmente, el texto `[object Object]`.

### 4.2. Lo que responde el servidor

Cuando crea el evento, la API devuelve un 201 y **el evento completo**:

```json
{
  "id": 9,
  "nombre": "Fira del Llibre",
  "imagen": "/imagenes/mediterranea.svg",
  "entradasVendidas": 0,
  "…": "…"
}
```

Compara con lo que hemos enviado: el `id`, la imagen y las entradas vendidas los ha puesto el servidor. Hasta ahora el `id` era `Date.now()`, que se inventaba cada navegador: dos personas podrían generar el mismo. Al asignarlo el servidor, es único.

Por eso se añade a la página **lo que responde el servidor**, no lo que se ha enviado.

Para describir lo que se envía, TypeScript permite partir de la interfaz que ya existe:

```ts
type DatosEvento = Pick<IEvento, "nombre" | "categoria" | "localidad" | "fecha"
  | "precioEntrada" | "aforoTotal" | "destacado">;

type DatosResena = Omit<IResena, "id">;
```

`Pick` elige propiedades y `Omit` las quita. Si algún día cambia `IEvento`, estos tipos cambian con ella.

### 4.3. Modificar y borrar

`PATCH` envía solo lo que cambia. `PUT`, el recurso entero:

```ts
await enviarJson("PATCH", "/eventos/4", { precioEntrada: 25 });
```

`DELETE` no lleva cuerpo. La API responde con un 204, «correcto y sin contenido», así que **no hay nada que leer**: llamar a `json()` daría un error.

```ts
export const eliminarResena = async (id: number): Promise<void> => {
  await pedir(`/resenas/${id}`, { method: "DELETE" });
};
```

### 4.4. Repetir una petición

La red se corta justo después de enviar un `POST`. ¿Ha llegado? No hay forma de saberlo. Si lo repetimos y el primero sí había llegado, habrá dos eventos iguales.

Una operación es **idempotente** si hacerla varias veces deja los datos igual que hacerla una:

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | ¿Idempotente? { .table-content .table-bg-principal .table-cl-secundario } | Por qué { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `GET` | Sí | No cambia nada. |
| `PUT` | Sí | Siempre deja el recurso con los mismos valores. |
| `DELETE` | Sí | Después de la primera, ya no está. |
| `POST` | **No** | Cada petición crea otro recurso. |
| `PATCH` | Depende | «Precio 25» se puede repetir; «súmale 1», no. |

Es como el botón de un ascensor y el de una máquina de refrescos. Pulsar el primero cinco veces no cambia nada; el segundo conviene pulsarlo una sola vez.

### 4.5. La comprobación previa de CORS

Al hacer un `DELETE` verás **dos** peticiones en el panel **Red**. La primera tiene el método `OPTIONS` y no la ha escrito nadie: es la **comprobación previa** (*preflight*).

Antes de enviar a otro origen una petición que podría modificar datos, el navegador pregunta si está permitida:

```mermaid
sequenceDiagram
  participant N as Navegador
  participant A as API
  N->>A: OPTIONS /api/resenas/7 · ¿puedo hacer un DELETE?
  A-->>N: 204 · Sí: GET, POST, PUT, PATCH, DELETE
  N->>A: DELETE /api/resenas/7
  A-->>N: 204
```

Ocurre con `PUT`, `PATCH` y `DELETE`, y también con un `POST` que envía JSON. No hay que hacer nada: solo saber qué es.

### 4.6. Validar en los dos lados

El formulario ya comprueba los datos. ¿Por qué los comprueba otra vez el servidor?

- La validación del **cliente** es una ayuda: avisa al momento, sin esperar a la red.
- La del **servidor** es una garantía: cualquiera puede enviar una petición desde la consola y saltarse el formulario.

Además, hay reglas que solo conoce el servidor. Que no haya ya un evento con el mismo nombre en la misma fecha, por ejemplo: otra persona pudo crearlo hace un minuto.

!!! example "Práctica guiada · Un evento de ida y vuelta"

    Con el servidor en marcha, en la consola de FestWeb:

    1. Prepara los datos:

        ```js
        const URL_API = "http://localhost:3000/api";
        const datos = { nombre: "Fira del Llibre", categoria: "Teatro", localidad: "Xest", fecha: "2027-05-01", precioEntrada: 0, aforoTotal: 200 };
        ```

    2. Envíalos con `POST` y muestra `status` y el evento que devuelve. ¿Qué `id` tiene?
    3. Envíalos otra vez. ¿Qué código recibes? Lee `campos`.
    4. Cambia el precio con `PATCH` y comprueba el resultado pidiendo `/api/eventos/9`, con el `id` que hayas recibido.
    5. Bórralo con `DELETE`. Localiza en el panel **Red**, con el filtro **Todo**, la petición `OPTIONS`.
    6. Quita la cabecera `Content-Type` de un `POST`. ¿Qué responde el servidor?

!!! salto-pagina-pdf ""
