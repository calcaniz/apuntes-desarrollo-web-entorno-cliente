---

title: A09.02 · Patrones para validar

---

## A09.02. Patrones para validar

El formulario admite una localidad llamada `123` y rechaza un precio de `12,50`. Comprueba si hay algo escrito, pero no **qué forma** tiene. En esta actividad usarás expresiones regulares para cuatro tareas distintas:

| Tarea { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | En FestWeb { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| **Validar** | La localidad, el precio, el correo y el código de una reserva. |
| **Limpiar** | Los espacios de más y la coma de los decimales. |
| **Ocultar** | Un correo en la pantalla. |
| **Extraer** | Los filtros escritos en el buscador: `port en:valència hasta:20`. |

Es la actividad de la **sesión 2** y pone en práctica los apartados 4 y 5. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 2 · Expresiones regulares (apartados 4 y 5) |
| Criterios | CE05-g |
| Duración | 4 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | TypeScript, Vue 3, regex101, Git (Git Flow) y Laboratorio de expresiones regulares |
| Punto de partida | Proyecto de la A09.01 y su archivo del proyecto |
| Resultado | Patrones documentados, formulario que comprueba la forma de los datos y buscador con filtros |
| Entrega | Informe PDF del laboratorio y archivo del proyecto, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a09-02-patrones` (rama `feature/a09-02-patrones`).

[Abrir el laboratorio en una pestaña nueva](../assets/up09/laboratorio-patrones.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up09/laboratorio-patrones.html"
        title="Laboratorio de expresiones regulares: patrones para validar"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 0. Punto de partida | Continuar desde tu A09.01, cargar el archivo del proyecto o usar la versión del profesorado. |
| 1. Leer un patrón | Decir qué acepta cada expresión. |
| 2. Cuatro patrones | Escribirlos a partir de lo que deben aceptar y rechazar. |
| 3. Funciones | Escribir `patron()`, `limpiarEspacios()`, `leerPrecio()` y `ocultarCorreo()`. |
| 4. La búsqueda | Extraer los filtros con grupos con nombre. |
| 5. Integración | Ejecutar las pruebas del formulario y del catálogo. |

Cuando termines, descarga el PDF (`A09.02_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto, y súbelos a Aules.

### 3. Los cuatro patrones

Crea `src/utils/patrones.ts`. Antes de escribir cada patrón, completa sus dos listas con un caso más de cada clase:

| Constante { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Acepta { .table-content .table-bg-principal .table-cl-secundario } | Rechaza { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `LOCALIDAD` | `Gandia` · `L'Alcúdia` · `Xàtiva, València` | `123` · `Gandia,Valencia` · `Gandia, ` |
| `PRECIO` | `0` · `35,5` · `35.50` | `35,` · `35,505` · `35 €` · `12345` |
| `CORREO` | `ana@correo.es` | `ana@correo` · `ana pons@correo.es` |
| `CODIGO_RESERVA` | `FW-0001` · `FW-12345` | `FW-1` · `fw-0001` · `FW0001` |

Documenta cada una con una línea y un ejemplo:

```ts
/** El código de una reserva: «FW-0001». */
export const CODIGO_RESERVA = /* TODO */;
```

### 4. Las funciones

En el mismo archivo, añade las cuatro funciones de los apartados 5.3 a 5.5:

| Función { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Ejemplo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `patron(expresion, mensaje)` | Una regla para el esquema. Un campo vacío es correcto. |
| `limpiarEspacios(texto)` | `"  Nits   al Castell "` → `"Nits al Castell"` |
| `leerPrecio(texto)` | `"35,50"` → `35.5` |
| `ocultarCorreo(correo)` | `"ana@correo.es"` → `"a•••@correo.es"` |

### 5. En los formularios

En `FormularioEvento.vue`:

1. La localidad usa `patron(LOCALIDAD, …)`, con un mensaje que explique las dos formas de escribirla.
2. El precio usa `patron(PRECIO, …)` y `leerPrecio()` al enviar. Cambia `inputmode` a `decimal` y la ayuda a «En euros: 35 o 35,50».
3. El nombre y la localidad se envían con `limpiarEspacios()`.

Si tienes el formulario de las reservas (A07.05) o la agenda (A08.05), valida ahí el correo con `CORREO` antes de enviar la petición, y muestra la confirmación con `ocultarCorreo()`.

### 6. Un buscador con filtros

Crea `src/utils/consulta.ts`:

```ts
export interface Consulta {
  texto: string;
  lugar: string;
  precioMaximo: number | null;
}

const FILTRO = /* TODO: con los grupos clave y valor */;

/** Separa el texto que se busca de los filtros escritos en él: «port en:valència hasta:20». */
export const interpretarBusqueda = (escrito: string): Consulta => {
  /* TODO */
};

/** Eventos del lugar y hasta el precio máximo que indica la consulta. */
export const filtrarPorConsulta = (
  eventos: readonly IEvento[],
  consulta: Consulta
): IEvento[] => {
  /* TODO */
};
```

En `CatalogoView.vue`, interpreta lo escrito con un `computed()`. Pasa `consulta.value.texto` a `filtrarEventos()`, como hasta ahora, y aplica después `filtrarPorConsulta()`. Si guardas la búsqueda en `localStorage`, guarda **lo que se ha escrito**, no el resultado de interpretarlo.

Añade una ayuda junto al buscador para que se sepa que los filtros existen: «Prueba con en:gandia o hasta:20».

### 7. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Localidad `123`, `Gandia` y `Xàtiva, València` | Solo se rechaza la primera, con un mensaje que explica cómo escribirla. |
| Precio `35 €`, `12,50` y `12.50` | Solo se rechaza el primero. |
| Dar de alta un evento a `12,50`, con espacios de más en el nombre | En **Red**, el precio es el número `12.5` y el nombre está limpio. |
| Salir dos veces seguidas del mismo campo correcto | Nunca aparece un error. |
| Buscar `en:gandia` | Solo los eventos de Gandia. |
| Buscar `hasta:20` y `HASTA:20` | Los mismos eventos, de 20 € o menos. |
| Buscar `fest en:"gandia"` | El Festival Mediterránea. |
| Buscar `hasta:gratis` | No falla: el filtro se ignora. |
| Recargar con una búsqueda escrita | Se conserva tal como se escribió. |
| `npm run type-check` | Termina sin errores. |

### 8. Resultado esperado

Al finalizar la actividad:

- Todos los patrones están en `patrones.ts` o en `consulta.ts`, con nombre y documentados.
- Los formularios arreglan lo que se puede interpretar y explican lo que no.
- Ningún patrón de validación usa la opción `g`.
- El buscador entiende los filtros y sigue funcionando sin ellos.
- El informe y el archivo del proyecto están entregados en Aules.

Finaliza la funcionalidad con Git Flow para integrarla en `develop`.

### 9. Cierre de la actividad

Responde brevemente:

1. ¿Por qué `LOCALIDAD` necesita la opción `u` y `PRECIO` no?
2. ¿Qué ocurriría en el buscador sin la `\b` del principio del patrón?
3. `CORREO` acepta `noexiste@correo.es`. ¿Es un defecto?
4. ¿Qué dato de tu proyecto **no** comprobarías con una expresión regular? ¿Por qué?
