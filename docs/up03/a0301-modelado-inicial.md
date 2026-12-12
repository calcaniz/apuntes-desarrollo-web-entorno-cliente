---

title: A03.01 · Modelado inicial

---

## A03.01. Modelado inicial

En esta actividad pasaremos FestWeb a TypeScript y crearemos la primera pieza de su modelo: la interfaz `IEvento`, que describe los datos de un evento. Con ella, los eventos dejarán de ser variables sueltas y TypeScript comprobará que cada uno tiene todos sus datos y con el tipo correcto.

Es la actividad de la **sesión 1** y pone en práctica los apartados 2 y 3. Primero ensayaremos en el **Laboratorio de tipos** y después trabajaremos en el proyecto.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 1 · TypeScript e interfaces (apartados 2 y 3) |
| Criterios | CE04-g |
| Duración | 1,5 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vite, TypeScript, VS Code, Git (Git Flow) y Laboratorio de tipos |
| Punto de partida | Repositorio de FestWeb con la versión `v0.2.0` |
| Resultado | Proyecto en TypeScript con la interfaz `src/domain/IEvento.ts` |
| Entrega | Informe PDF del laboratorio y archivo del proyecto `FestWeb_UP03_Nombre_Apellido.json`, en Aules |

### 2. Preparar el proyecto

Desde `develop`, con `git status` limpio, inicia con Git Flow la funcionalidad `a03-01-modelado-inicial`. Confirma los cambios al terminar cada paso que modifique el proyecto.

### 3. Ensayar en el laboratorio

[Abrir el laboratorio en una pestaña nueva](../assets/up03/laboratorio-tipos.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up03/laboratorio-tipos.html"
        title="Laboratorio de tipos: modelado inicial"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Tipos | Decidir qué acepta TypeScript y corregir los errores de tipos de un programa. |
| 2. Interfaces | Escribir `CategoriaEvento` e `IEvento`, que el laboratorio prueba con objetos correctos e incorrectos. |
| 3. TypeScript en Vite | Ordenar los pasos de la migración y responder sobre `tsconfig.json`. |
| 4. El modelo | Crear los dos primeros eventos con el tipo `IEvento`. |

El laboratorio usa el compilador real de TypeScript: los errores que veas son los mismos que te mostrará VS Code. Cuando termines, descarga el informe y el archivo del proyecto desde la pestaña **Informe**.

### 4. Instalar y configurar TypeScript

1. Instala el compilador como dependencia de desarrollo:

    ```bash
    npm install -D typescript
    ```

2. Crea `tsconfig.json` en la raíz del proyecto con la configuración del apartado 2.8.
3. En `package.json`, cambia el script de construcción para que compruebe los tipos antes de construir:

    ```json
    "build": "tsc && vite build"
    ```

### 5. Pasar los archivos a TypeScript

1. Cambia la extensión de los archivos con Git, para que conserve su historial:

    ```bash
    git mv src/main.js src/main.ts
    git mv src/configuracion.js src/configuracion.ts
    ```

2. En `index.html`, el `<script>` debe cargar `/src/main.ts`.
3. Los programas de la UP02 ya no se necesitan: borra la carpeta `src/practicas` con `git rm -r src/practicas`. Siguen guardados en la versión `v0.2.0` del repositorio.
4. Deja `src/main.ts` así, con la importación sin extensión:

    ```ts
    import "./style.css";
    import { nombreAplicacion } from "./configuracion";

    console.log(`${nombreAplicacion} se ha cargado`);
    ```

5. Comprueba los tipos y arranca el proyecto:

    ```bash
    npx tsc
    npm run dev
    ```

    `npx tsc` no debe mostrar nada (sin errores) y la página debe verse igual que antes, con el mensaje en la consola.

### 6. Crear la interfaz `IEvento`

Crea la carpeta `src/domain` y, dentro, `IEvento.ts`:

```ts
export type CategoriaEvento = "Música" | "Teatro" | "Deporte" | "Tecnología" | "Gastronomía";

export interface IEvento {
  readonly id: number;
  nombre: string;
  categoria: CategoriaEvento;
  localidad: string;
  fecha: string;              // Formato "AAAA-MM-DD"
  precioEntrada: number;
  aforoTotal: number;
  entradasVendidas: number;
  destacado: boolean;
  recinto?: string;
}
```

`export` permite usar el tipo y la interfaz desde otros archivos.

### 7. Crear los primeros eventos

En `main.ts`, importa la interfaz con `import type` (solo se usa para comprobar tipos) y crea los dos eventos del laboratorio:

```ts
import type { IEvento } from "./domain/IEvento";

const eventoPrincipal: IEvento = {
  id: 1,
  nombre: "Festival Mediterránea",
  // …
};
```

Muestra en la consola una línea por evento con su nombre, su categoría, su recinto (o «Recinto por confirmar») y las entradas que quedan.

### 8. Comprobar lo que detecta TypeScript

Añade, una a una, estas instrucciones. Observa el subrayado de VS Code, lee el mensaje y ejecuta `npx tsc`. Después bórralas:

```ts
eventoPrincipal.id = 20;
eventoPrincipal.precioEntrada = "gratuito";
eventoPrincipal.categoria = "Cine";
const recinto: string = eventoSecundario.recinto;
```

Con `npm run dev` en marcha, ¿se sigue cargando la página mientras hay errores? ¿Y `npm run build`?

### 9. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `npx tsc` | No muestra errores. |
| `npm run dev` | La página se ve como antes y la consola muestra los dos eventos. |
| Quitar `localidad` de un evento | VS Code y `tsc` marcan que falta una propiedad. |
| Quitar `recinto` del evento principal | No hay error (es opcional) y se muestra «Recinto por confirmar». |
| `npm run build` | Termina sin errores y genera la carpeta `dist`. |

### 10. Finalizar la funcionalidad

Con `git status` limpio, finaliza la funcionalidad con Git Flow y comprueba que `feature/a03-01-modelado-inicial` se ha integrado en `develop`.

!!! tip "Para practicar más (opcional)"

    Añade a `IEvento.ts` un tipo `EstadoEvento` con los valores `"programado"`, `"agotado"` y `"cancelado"`, y una propiedad `estado` en la interfaz. ¿Qué tienes que cambiar en los eventos de `main.ts`?

### 11. Resultado esperado

Al finalizar la actividad:

- El proyecto está en TypeScript: `tsconfig.json`, `main.ts` y `configuracion.ts`, y el script `build` comprueba los tipos.
- `src/domain/IEvento.ts` exporta `CategoriaEvento` e `IEvento`, con `id` de solo lectura y `recinto` opcional.
- `main.ts` crea dos eventos con el tipo `IEvento` y los muestra en la consola.
- `npx tsc` y `npm run build` terminan sin errores.
- La rama `feature/a03-01-modelado-inicial` está integrada en `develop`.
- El informe del laboratorio y el archivo del proyecto están entregados en Aules.

### 12. Cierre de la actividad

Responde brevemente:

1. ¿Qué información desaparece cuando el código de `main.ts` se transpila a JavaScript?
2. ¿Por qué `npm run dev` carga la página aunque haya errores de tipos y `npm run build` no termina?
3. ¿Qué diferencia hay entre una propiedad opcional y una propiedad cuyo valor es `undefined`?
4. ¿Qué ventaja tiene la interfaz frente a las variables independientes de la UP02?
