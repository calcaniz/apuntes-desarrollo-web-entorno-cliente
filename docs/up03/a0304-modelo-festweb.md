---

title: A03.04 · Modelo de objetos de FestWeb

---

## A03.04. Modelo de objetos de FestWeb

En esta actividad completaremos el modelo de FestWeb con varias clases que colaboran: cada evento tendrá su **ubicación** y su **organizador**, y las compras se representarán con **reservas** que se confirman y se cancelan contra el evento. Terminaremos publicando la versión `v0.3.0`.

Es la actividad de la **sesión 4** y pone en práctica el apartado 6. Primero ensayaremos en el **Laboratorio del modelo** y después trabajaremos en el proyecto.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 4 · Relaciones entre objetos (apartado 6) |
| Criterios | CE04-f, CE04-i |
| Duración | 2 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vite, TypeScript, VS Code, Git (Git Flow) y Laboratorio del modelo |
| Punto de partida | Proyecto de la A03.03 y su archivo del proyecto |
| Resultado | Clases `Ubicacion`, `Organizador` y `Reserva` relacionadas con `Evento`, y versión `v0.3.0` publicada |
| Entrega | Informe PDF del laboratorio, archivo del proyecto actualizado y captura del historial del repositorio, en Aules |

### 2. Preparar el proyecto

Desde `develop`, inicia con Git Flow la funcionalidad `a03-04-modelo-festweb`. Confirma los cambios al terminar cada paso que modifique el proyecto.

### 3. Ensayar en el laboratorio

[Abrir el laboratorio en una pestaña nueva](../assets/up03/laboratorio-modelo.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up03/laboratorio-modelo.html"
        title="Laboratorio del modelo: modelo de objetos de FestWeb"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Relaciones | Distinguir asociación, composición y herencia. |
| 2. Referencias | Predecir qué ocurre cuando varios objetos comparten otro. |
| 3. El modelo | Escribir `Ubicacion`, `Organizador` y `Reserva`, que el laboratorio prueba con la secuencia de esta actividad. |
| 4. Herencia | Crear `EventoOnline` a partir de `Evento`. |

Cuando termines, descarga el informe y el archivo del proyecto actualizado desde la pestaña **Informe**.

### 4. Las clases del modelo

| Clase { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Propiedades { .table-content .table-bg-principal .table-cl-secundario } | Responsabilidad { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `Ubicacion` | `recinto`, `localidad` | Representar el lugar del evento. |
| `Organizador` | `nombre`, `correo` | Representar a la entidad organizadora. |
| `Evento` | Datos del evento, su ubicación y su organizador | Gestionar la información y la disponibilidad. |
| `Reserva` | `codigo` (solo lectura), `evento`, `cantidad` y `confirmada` (privada) | Confirmar o cancelar una compra de entradas. |

Relaciones:

- Cada `Evento` **tiene** una `Ubicacion` (composición): se crea con el evento.
- Un `Organizador` se **asigna** a un `Evento` (asociación): existe por su cuenta.
- Una `Reserva` **corresponde** a un `Evento` y, al confirmarse, le pide las entradas.

### 5. Crear `Ubicacion` y `Organizador`

Crea `src/domain/Ubicacion.ts` y `src/domain/Organizador.ts`, cada uno con su clase exportada y la declaración abreviada en el constructor.

### 6. Adaptar `Evento`

1. Sustituye en el constructor los parámetros `localidad` y `recinto` por `public ubicacion: Ubicacion`, y colócalo después de `aforoTotal`.
2. Para que la clase siga cumpliendo `IEvento`, añade dos `get` que lean los datos de la ubicación:

    ```ts
    get localidad(): string {
      return this.ubicacion.localidad;
    }

    get recinto(): string {
      return this.ubicacion.recinto;
    }
    ```

3. Añade una propiedad privada opcional `organizador?: Organizador`, el método `asignarOrganizador(organizador: Organizador): void` y un `get nombreOrganizador` que devuelva su nombre o «Sin organizador».
4. Importa `Ubicacion` y `Organizador` con `import type`: en `Evento.ts` solo se usan como tipos.
5. Actualiza los `new Evento(…)` de `main.ts`: ahora reciben una ubicación.

### 7. Crear `Reserva`

Crea `src/domain/Reserva.ts` con los métodos del laboratorio:

| Método { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué hace { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `confirmar(): boolean` | Pide las entradas al evento con `reservarEntradas()`. Una reserva ya confirmada no se vuelve a confirmar. |
| `cancelar(): boolean` | Si está confirmada, devuelve las entradas al evento con `cancelarReserva()` y deja de estar confirmada. |
| `calcularImporte(): number` | Devuelve la cantidad por el precio de la entrada del evento. |

La reserva nunca toca las entradas vendidas del evento: se lo pide a él, que es quien las valida.

### 8. Probar el modelo

En `main.ts`, crea una ubicación, un organizador y un evento con aforo para 100 personas, y ejecuta la secuencia del laboratorio: confirmar una reserva de 20 entradas, intentar otra de 90, cancelar la primera dos veces y, por último, cambiar el recinto **en la ubicación** y mostrarlo **desde el evento**. La consola debe mostrar:

```text
Evento creado: Festival Mediterránea (Parc Central, Tavernes de la Valldigna)
Organiza: FestWeb Producciones
Entradas disponibles: 100
Reserva R-001 confirmada: 20 entradas, 700 €
Entradas disponibles: 80
No hay suficientes entradas para R-002
Reserva R-001 cancelada
Entradas disponibles: 100
No se puede cancelar R-001: no está confirmada
Recinto actualizado: Parc Central (zona norte)
```

### 9. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `npx tsc` | No muestra errores. |
| Consola del navegador | La secuencia del paso 8. |
| Dos eventos con la misma ubicación; cambiar la localidad desde uno | El cambio se ve en los dos: comparten la referencia. |
| `reserva.codigo = "R-999";` | Error de TypeScript: es de solo lectura. |
| `new Reserva("R-003", evento, "2");` | Error de TypeScript: la cantidad es un número. |

### 10. Finalizar la funcionalidad y publicar la versión

Con `git status` limpio, finaliza la funcionalidad con Git Flow.

Después publica la versión de la unidad: inicia con Git Flow la versión `up03` (rama `release/up03`) y comprueba que el proyecto se construye. Recuerda que ahora `npm run build` comprueba antes los tipos:

```bash
npm run build
npm run preview
```

Si todo funciona, finaliza la versión con la etiqueta `v0.3.0`. Comprueba el historial y haz una captura para la entrega:

```bash
git log --oneline --graph --all
```

Deben verse las cuatro ramas `feature/a03-…` integradas en `develop`, y `main` con las etiquetas `v0.1.0`, `v0.2.0` y `v0.3.0`.

!!! tip "Para practicar más (opcional)"

    Lleva al proyecto la clase `EventoOnline` del laboratorio: hereda de `Evento`, añade la plataforma y adapta el resumen. ¿Qué ubicación le darías a un evento en línea?

### 11. Resultado esperado

Al finalizar la actividad:

- `src/domain` contiene `IEvento.ts`, `Evento.ts`, `Ubicacion.ts`, `Organizador.ts` y `Reserva.ts`.
- `Evento` tiene una `Ubicacion`, se le puede asignar un `Organizador` y sigue cumpliendo `IEvento`.
- `Reserva` confirma y cancela a través del evento, sin tocar su estado interno.
- La secuencia de prueba produce la salida esperada y `npm run build` termina sin errores.
- `main` tiene la versión `v0.3.0` etiquetada.
- El informe del laboratorio, el archivo del proyecto y la captura del historial están entregados en Aules.

### 12. Cierre de la actividad

Responde brevemente:

1. ¿Qué clases de tu modelo pueden existir de manera independiente y cuáles no tienen sentido sin otra?
2. ¿Qué clase valida la disponibilidad al confirmar una reserva? ¿Por qué no lo hace la propia reserva?
3. ¿Qué ventaja tienen los `get localidad` y `get recinto` frente a guardar la localidad dos veces (en el evento y en la ubicación)?
4. ¿Qué ventajas aporta dividir el modelo en varias clases?
