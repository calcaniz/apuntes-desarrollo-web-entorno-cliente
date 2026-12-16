---

title: A06.01 · El orden de ejecución

---

## A06.01. El orden de ejecución

En FestWeb, cuando alguien pulsa **Inscribirme**, aparece un mensaje que se queda ahí para siempre. Un minuto después sigue diciendo «Inscripción solicitada», aunque la persona ya esté mirando otra cosa. En esta actividad haremos que el mensaje **desaparezca solo** a los cinco segundos.

Parece un cambio pequeño, pero obliga a pensar en algo nuevo: en **qué orden** se ejecuta un programa cuando parte de su código llega más tarde.

Es la actividad de la **sesión 1** y pone en práctica los apartados 2 y 3. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 1 · Esperar sin bloquear (apartados 2 y 3) |
| Criterios | CE07-a, CE07-b |
| Duración | 1,5 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vue 3, Vite, TypeScript, Git (Git Flow), DevTools (Consola) y Laboratorio de asincronía |
| Punto de partida | Proyecto `festweb-vue` con la versión `v0.5.1` (o la `v0.5.0`) |
| Resultado | Mensajes de FestWeb que se retiran solos |
| Entrega | Informe PDF del laboratorio, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, con `git status` limpio, inicia con Git Flow la funcionalidad `a06-01-aviso-temporal` (rama `feature/a06-01-aviso-temporal`).

[Abrir el laboratorio en una pestaña nueva](../assets/up06/laboratorio-asincronia.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up06/laboratorio-asincronia.html"
        title="Laboratorio de asincronía: el orden de ejecución"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Conceptos | Distinguir operaciones síncronas y asíncronas, y valorar ventajas e inconvenientes. |
| 2. Predecir el orden | Escribir en qué orden se muestran los mensajes de tres programas. |
| 3. Temporizadores | Escribir una cuenta atrás y corregir una función que devuelve un valor demasiado pronto. |
| 4. El aviso temporal | Escribir `mostrarMensaje()` y probarla en la página. |

!!! info "El reloj del laboratorio"

    En las pruebas, el laboratorio **adelanta el reloj**: no tienes que esperar los segundos de cada temporizador. Junto a cada línea verás en qué milisegundo se habría mostrado. En la página de la izquierda y en la consola libre, en cambio, el tiempo es real.

Cuando termines, descarga el PDF (`A06.01_Laboratorio_Nombre_Apellido.pdf`) y súbelo a Aules.

### 3. Predecir y comprobar

Trabaja por parejas con este programa, **sin ejecutarlo**:

```js
console.log("Abrir taquilla");

setTimeout(() => {
  console.log("Llega el primer grupo");
  setTimeout(() => console.log("Entran al recinto"), 200);
}, 300);

setTimeout(() => console.log("Suena la música"), 400);

for (let i = 1; i <= 2; i++) {
  console.log(`Comprobar lector ${i}`);
}

setTimeout(() => console.log("Encender las luces"), 0);
```

1. Escribe los siete mensajes en el orden en que crees que aparecerán, con el milisegundo aproximado de cada uno.
2. Compara tu lista con la de otra pareja. Si no coinciden, explicad por qué.
3. Ejecuta el programa en la consola y corrige tu predicción.

### 4. Un mensaje que se retira solo

Ensaya primero la función en el bloque 4 del laboratorio. Después, en `App.vue`, saca el texto inicial a una constante y añade la duración y una variable para el temporizador:

```ts
const MENSAJE_INICIAL = "Selecciona un evento para consultar sus datos.";
const DURACION_MENSAJE = 5000;

const mensaje = ref(MENSAJE_INICIAL);
let temporizadorMensaje: number | undefined;
```

`temporizadorMensaje` es una variable normal, no un `ref()`: no se muestra en la página, así que Vue no necesita vigilarla.

Completa la función:

```ts
function mostrarMensaje(texto: string): void {
  /* TODO 1: anular el temporizador anterior */
  /* TODO 2: mostrar el texto */
  /* TODO 3: programar la vuelta a MENSAJE_INICIAL y guardar el temporizador */
}
```

Por último, en `gestionarInscripcion()`, sustituye cada asignación `mensaje.value = …` por una llamada a `mostrarMensaje(…)`.

### 5. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Pulsar **Inscribirme** en un evento | El mensaje aparece al momento. |
| Esperar cinco segundos | Vuelve «Selecciona un evento para consultar sus datos.» |
| Pulsar **Inscribirme** en un evento y, a los tres segundos, en otro | El segundo mensaje permanece cinco segundos completos. |
| Durante la espera, escribir en el buscador | La página responde con normalidad. |
| `npm run type-check` | Termina sin errores. |

Para ver qué ocurre sin el TODO 1, coméntalo un momento y repite la tercera prueba. Después, recupéralo.

Cuando todas las pruebas sean correctas, confirma los cambios y finaliza la funcionalidad para integrarla en `develop`.

### 6. Resultado esperado

Al finalizar la actividad:

- `mostrarMensaje()` es la única función que cambia `mensaje.value`.
- Dos mensajes seguidos no se interfieren.
- La rama `feature/a06-01-aviso-temporal` está integrada en `develop`.
- El informe del laboratorio está entregado en Aules.

### 7. Cierre de la actividad

Responde brevemente:

1. ¿Qué ocurriría en FestWeb si, en lugar de `setTimeout()`, esperáramos los cinco segundos con un bucle `while`?
2. En el programa del paso 3, ¿por qué «Encender las luces» no aparece antes que «Comprobar lector 1», si su temporizador es de 0 milisegundos?
3. FestWeb va a pedir su catálogo a un servidor. Escribe dos ventajas y dos inconvenientes de hacerlo de forma asíncrona.
4. ¿Para qué sirve guardar lo que devuelve `setTimeout()`?
