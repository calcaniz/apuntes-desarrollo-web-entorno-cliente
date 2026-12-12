---

title: A03.02 · La clase Evento

---

## A03.02. La clase Evento

En la actividad anterior describimos los eventos con una interfaz y los creamos como objetos literales. Ahora crearemos la clase `Evento`: una plantilla que construye eventos con una estructura común y que protege sus entradas vendidas para que nadie pueda modificarlas desde fuera.

Es la actividad de la **sesión 2** y pone en práctica el apartado 4. Primero ensayaremos en el **Laboratorio de clases** y después trabajaremos en el proyecto.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 2 · Clases (apartado 4) |
| Criterios | CE04-f, CE04-g, CE04-h |
| Duración | 1,5 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vite, TypeScript, VS Code, Git (Git Flow) y Laboratorio de clases |
| Punto de partida | Proyecto de la A03.01 y su archivo del proyecto |
| Resultado | Clase `src/domain/Evento.ts` que implementa `IEvento` |
| Entrega | Informe PDF del laboratorio y archivo del proyecto actualizado, en Aules |

### 2. Preparar el proyecto

Desde `develop`, inicia con Git Flow la funcionalidad `a03-02-clase-evento`. Confirma los cambios al terminar cada paso que modifique el proyecto.

### 3. Ensayar en el laboratorio

[Abrir el laboratorio en una pestaña nueva](../assets/up03/laboratorio-clases.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up03/laboratorio-clases.html"
        title="Laboratorio de clases: la clase Evento"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Clases e instancias | Completar la sintaxis de una clase y responder sobre clases, instancias y constructores. |
| 2. Modificadores | Decidir qué permite TypeScript con propiedades públicas, privadas, protegidas y de solo lectura. |
| 3. La clase Evento | Escribir la clase, que el laboratorio prueba con siete usos correctos e incorrectos. |
| 4. Instancias | Crear tres eventos independientes con la clase. |

Cuando termines, descarga el informe y el archivo del proyecto actualizado desde la pestaña **Informe**.

### 4. Ajustar la interfaz

Las entradas vendidas van a ser un dato **privado** de la clase: solo podrán cambiar mediante sus métodos (lo haremos en la A03.03). Una interfaz describe lo que se ve desde fuera, así que quita `entradasVendidas` de `IEvento`.

!!! pregunta "Piensa"

    Si la interfaz exigiera `entradasVendidas`, ¿podría la clase declararla `private`? Pruébalo después de crear la clase y lee el mensaje de TypeScript.

### 5. Crear la clase `Evento`

Crea `src/domain/Evento.ts`:

```ts
import type { CategoriaEvento, IEvento } from "./IEvento";

export class Evento implements IEvento {
  private entradasVendidas = 0;

  constructor(
    public readonly id: number,
    public nombre: string,
    // … categoria, localidad, fecha, precioEntrada y aforoTotal
    public destacado: boolean = false,
    public recinto?: string
  ) {}
}
```

Completa el constructor con la declaración abreviada, en el mismo orden que en el laboratorio. Los parámetros con valor por defecto y los opcionales van al final.

### 6. Crear los eventos con la clase

En `main.ts`, importa la clase y sustituye los objetos literales por instancias. Crea los tres eventos:

| Id { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Evento { .table-content .table-bg-principal .table-cl-secundario } | Categoría { .table-content .table-bg-principal .table-cl-secundario } | Localidad y fecha { .table-content .table-bg-principal .table-cl-secundario } | Precio { .table-content .table-bg-principal .table-cl-secundario } | Aforo { .table-content .table-bg-principal .table-cl-secundario } | Recinto { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|---|---:|---:|---|
| 1 | Festival Mediterránea | Música | Tavernes de la Valldigna · 2027-07-18 | 35 € | 5000 | Parc Central (destacado) |
| 2 | La función inesperada | Teatro | València · 2027-09-25 | 18 € | 400 | Teatre Principal |
| 3 | Carrera nocturna | Deporte | València · 2027-10-03 | 12 € | 1500 | — |

```ts
import { Evento } from "./domain/Evento";

const festival = new Evento(1, "Festival Mediterránea", "Música", /* … */);
```

Muestra el nombre, la localidad y el precio de cada uno. Después cambia el precio de la carrera a 15 € y comprueba que los otros dos no cambian.

### 7. Comprobar lo que protege la clase

Añade, una a una, estas instrucciones y lee el mensaje de VS Code. Después bórralas:

```ts
festival.id = 20;
console.log(festival.entradasVendidas);
const cine = new Evento(4, "Cine de verano", "Cine", "Sueca", "2027-08-01", 5, 200);
const gratis = new Evento(5, "Charla", "Tecnología", "Cullera", "2027-11-12", "gratis", 100);
```

### 8. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `npx tsc` | No muestra errores. |
| Consola del navegador | Los tres eventos con sus datos. |
| Cambiar el precio de la carrera | Solo cambia el de la carrera. |
| Quitar `localidad` de la clase | TypeScript indica que `Evento` no implementa correctamente `IEvento`. |

### 9. Finalizar la funcionalidad

Con `git status` limpio, finaliza la funcionalidad con Git Flow y comprueba que se ha integrado en `develop`.

!!! tip "Para practicar más (opcional)"

    Si hiciste el tipo `EstadoEvento` en la A03.01, añade a la clase una propiedad `estado` que empiece siempre en `"programado"`, sin pasarla al constructor.

### 10. Resultado esperado

Al finalizar la actividad:

- `src/domain/Evento.ts` exporta la clase `Evento`, que implementa `IEvento`.
- El constructor usa la declaración abreviada; `id` es de solo lectura, `destacado` vale `false` por defecto y `recinto` es opcional.
- `entradasVendidas` es privada, empieza en 0 y ya no forma parte de la interfaz.
- `main.ts` crea los tres eventos con `new` y los muestra en la consola.
- La rama `feature/a03-02-clase-evento` está integrada en `develop`.
- El informe del laboratorio y el archivo del proyecto actualizado están entregados en Aules.

### 11. Cierre de la actividad

Responde brevemente:

1. ¿Qué ventaja tiene crear los eventos con una clase frente a escribir los objetos literales?
2. ¿Por qué has tenido que quitar `entradasVendidas` de la interfaz?
3. ¿Qué queda de `public`, `private` y `readonly` en el JavaScript que ejecuta el navegador? Entonces, ¿quién protege las propiedades?
4. ¿Por qué `recinto` tiene que ser el último parámetro del constructor?
