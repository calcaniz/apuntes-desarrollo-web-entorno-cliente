---

title: UP07 · Consumo de APIs y gestión de datos externos · Peticiones robustas

---

### 9.1. Fallos pasajeros

El metro entra en un túnel. El wifi cambia de antena. El servidor se reinicia y tarda dos segundos. Muchos fallos de red desaparecen solos, y pedirle a la persona que pulse **Reintentar** es trasladarle un problema que podemos resolver.

La solución es repetir la petición automáticamente, con tres condiciones:

1. **Que el fallo pueda ser temporal.** Un `TypeError`, que indica que no se ha podido conectar, o un código 5xx. Un 404 dirá lo mismo todas las veces.
2. **Que repetir no tenga consecuencias.** Solo peticiones idempotentes (apartado 4.4). Nunca un `POST` de una reserva.
3. **Que haya un límite.** Dos o tres intentos. Después hay que rendirse y explicarlo.

| Fallo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | ¿Se repite? { .table-content .table-bg-principal .table-cl-secundario } | Motivo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `GET` → 503 | Sí | El servidor puede recuperarse. |
| `GET` → `TypeError` | Sí | La conexión puede volver. |
| `GET` → 404 | No | Seguirá sin existir. |
| `GET` → cancelada | No | Alguien ha decidido pararla. |
| `POST` → sin respuesta | No | Quizá sí llegó. |

### 9.2. Esperar cada vez más

Un servidor saturado no se recupera si mil navegadores le insisten sin parar. Entre un intento y el siguiente se deja un tiempo, que se **duplica**: 500 ms, 1 s, 2 s…

```ts
export const pedirConReintentos = async (
  ruta: string,
  opciones: RequestInit = {},
  intentos = 3
): Promise<Response> => {
  for (let intento = 1; ; intento++) {
    try {
      return await pedir(ruta, opciones);
    } catch (error) {
      const esTemporal =
        error instanceof TypeError ||
        (error instanceof ErrorApi && error.codigo >= 500);

      if (!esTemporal || intento === intentos) {
        throw error;
      }

      await esperar(500 * 2 ** (intento - 1));
    }
  }
};
```

- El `for` no tiene condición: siempre se sale con `return`, si va bien, o con `throw`.
- `return await` es imprescindible. Sin `await`, la promesa saldría del `try` antes de fallar (UP06, apartado 6.6).
- `2 ** (intento - 1)` vale 1, 2, 4…

Si los dos primeros intentos fallan, la persona solo nota que la carga ha tardado un poco más.

Como `leerJson()` hace siempre un `GET`, puede usar `pedirConReintentos()` en lugar de `pedir()`. Con cambiar esa línea, **todas** las lecturas de FestWeb se vuelven más resistentes. `enviarJson()` sigue con `pedir()`.

### 9.3. Con conexión y sin ella

`navigator.onLine` indica si el dispositivo está conectado a una red, y la ventana avisa cuando cambia con los eventos `online` y `offline`:

```ts
onMounted(() => window.addEventListener("online", refrescarCatalogo));
onUnmounted(() => window.removeEventListener("online", refrescarCatalogo));
```

Así, los datos se actualizan solos al recuperar la conexión.

!!! warning "`true` no significa que haya Internet"

    Si `navigator.onLine` es `false`, seguro que no hay conexión. Si es `true`, hay **alguna** red, pero puede no llegar a Internet, o el servidor puede estar apagado. Sirve para elegir el mensaje; para saber si el servidor responde, hay que preguntarle.

### 9.4. Que nada quede a medias

Esta lista recoge lo aprendido en las dos unidades. Repásala con cada petición que programes:

- ¿Se ve que está en marcha?
- ¿Qué se ve si falla? ¿Se entiende? ¿Se puede volver a intentar?
- ¿Qué pasa si se pulsa dos veces?
- ¿Y si la respuesta tarda diez segundos? ¿Y si llega cuando ya no interesa?
- ¿Se comprueba la forma de lo que se recibe?
- ¿Se conserva lo que la persona había escrito?

### 9.5. Probar en varios navegadores

Probar «que funciona» no es suficiente: hay que saber **qué** se ha probado y **dónde**. Una **matriz de pruebas** lo resume:

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Chrome { .table-content .table-bg-principal .table-cl-secundario } | Firefox { .table-content .table-bg-principal .table-cl-secundario } | Safari { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|:---:|:---:|:---:|
| Carga del catálogo | ✔ | ✔ | ✔ |
| Servidor apagado: mensaje comprensible | ✔ | ✔ | ✔ |
| Compartir un evento | Menú | Copia el enlace | Menú |

La última fila es la más interesante: el resultado **es distinto y es correcto** en los tres. No se trata de que todo sea idéntico, sino de que nadie se quede sin la función.

Cada prueba se anota con el navegador, su versión y el sistema operativo. Si algo falla, se describe el síntoma, se busca la causa en la consola de **ese** navegador y se repite la prueba en todos después de corregirlo: un arreglo para Safari puede romper Firefox.

!!! nota "¿Y si no tengo un Mac?"

    Safari solo está en dispositivos de Apple. Puedes probar en un iPhone o un iPad, en un ordenador del centro o con **GNOME Web** en Linux, que usa el mismo motor, WebKit. Si no puedes, indícalo en la matriz: «no probado» es una respuesta honesta; dejarlo en blanco, no.

!!! example "Práctica guiada · Ver los reintentos"

    Cuando termines el paso 3 de la A07.04, con FestWeb abierta:

    1. En el panel del servidor, elige **Solo las dos próximas peticiones, con un 503**.
    2. Recarga FestWeb con el panel **Red** abierto. ¿Cuántas peticiones se hacen? Mira la columna **Cascada**: ¿cuánto se espera entre ellas?
    3. Detén el servidor con **Ctrl + C** y recarga. ¿Cuánto tarda en aparecer el error? ¿Por qué no es inmediato?
    4. Da de alta un evento con el fallo **Siempre, con un 500**. ¿Se repite el `POST`? ¿Por qué?

---

### Resumen de la sesión 4

- Hay tres motores: Chromium, Firefox y Safari. Para cubrirlos basta con probar un navegador de cada uno.
- MDN y su distintivo Baseline indican si una función se puede usar sin alternativa.
- Vite adapta la sintaxis, pero no añade las funciones que le faltan al navegador.
- Se detecta **la función**, no el navegador, y se ofrece una alternativa.
- El texto de los errores cambia de un navegador a otro. Se comprueban el tipo, el `name` o el código.
- Los fallos temporales de las lecturas se reintentan, con un límite y con esperas crecientes. Un `POST` no se repite.
- Una matriz de pruebas indica qué se ha probado, en qué navegador y con qué resultado.

### Autoevaluación de la sesión 4

Responde cada pregunta antes de abrir su solución.

??? question "1. Has probado la aplicación en Chrome, Edge y Brave. ¿Cuántos motores has probado?"

    Uno: los tres usan Chromium. Faltan Firefox y Safari (apartado 8.1).

??? question "2. ¿Por qué no se debe usar `navigator.userAgent` para decidir si se muestra el botón de compartir?"

    Porque identifica el navegador, y no siempre bien, pero no dice qué funciones tiene. Se comprueba `typeof navigator.share` (apartado 8.4).

??? question "3. `navigator.share` es `undefined` en un navegador. ¿Lo arregla Vite al compilar?"

    No. Vite transforma la sintaxis, no añade funciones. Hace falta una alternativa o un *polyfill* (apartado 8.3).

??? question "4. ¿Qué tiene en común el error de `fetch()` sin conexión en todos los navegadores?"

    Que es un `TypeError`. El mensaje cambia (apartado 8.5).

??? question "5. ¿Por qué se duplica la espera en cada reintento?"

    Para dar tiempo a que el problema se resuelva y no sobrecargar más un servidor que ya tiene dificultades (apartado 9.2).

??? question "6. Una petición recibe un 400. ¿Cuántas veces la enviará `pedirConReintentos()`?"

    Una. No es un fallo temporal: los datos seguirán siendo incorrectos (apartado 9.1).

??? question "7. `navigator.onLine` es `true`, pero `fetch()` falla. ¿Cómo es posible?"

    Hay red, pero el servidor está apagado o no se puede llegar a él. La propiedad no comprueba la conexión a Internet (apartado 9.3).

??? question "8. En Firefox, compartir copia el enlace; en Safari, abre un menú. ¿Es un fallo?"

    No. Es mejora progresiva: en los dos se consigue compartir el evento, con lo que ofrece cada navegador (apartados 8.4 y 9.5).

!!! salto-pagina-pdf ""
