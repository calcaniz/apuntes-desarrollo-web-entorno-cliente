---

title: A09.03 · Pruebas que encuentran defectos

---

## A09.03. Pruebas que encuentran defectos

Tienes reglas, patrones, un composable y varios stores. Los has probado a mano y funcionan **hoy**. En esta actividad escribirás las pruebas automáticas que lo comprobarán a partir de ahora, y después intentarás engañarlas: introducirás defectos en el código para ver si los descubren.

Es la actividad de la **sesión 3** y pone en práctica los apartados 6 y 7. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 3 · Pruebas unitarias (apartados 6 y 7) |
| Criterios | CE05-h |
| Duración | 4 horas |
| Agrupamiento | Grupo-clase |
| Herramientas | Vitest, jsdom, TypeScript, Vue 3, Pinia, Git (Git Flow) y Laboratorio de pruebas unitarias |
| Punto de partida | Proyecto de la A09.02 |
| Resultado | Pruebas de las reglas, los patrones, el composable y un store |
| Entrega | Informe PDF del laboratorio, archivo del proyecto y tabla del paso 7, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a09-03-pruebas` (rama `feature/a09-03-pruebas`) e instala las herramientas:

```bash
npm install -D vitest @vue/test-utils jsdom @vitest/coverage-v8
```

Crea `vitest.config.ts` en la raíz. Aprovecha la configuración de Vite y añade el entorno:

```ts
import { defineConfig, mergeConfig } from "vitest/config";

import viteConfig from "./vite.config.ts";

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: "jsdom",
      coverage: { include: ["src/utils/**", "src/composables/**", "src/components/**"] },
    },
  })
);
```

Para que `npm run type-check` revise también las pruebas, crea `tsconfig.vitest.json`:

```json
{
  "extends": "./tsconfig.app.json",
  "include": ["src/**/__tests__/*", "env.d.ts"],
  "exclude": [],
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.vitest.tsbuildinfo"
  }
}
```

Y tres cambios más:

1. En `tsconfig.json`, añade `{ "path": "./tsconfig.vitest.json" }` a `references`.
2. En `package.json`, añade los comandos `test`, `test:run` y `coverage` del apartado 6.2.
3. En `.gitignore`, añade `coverage`.

[Abrir el laboratorio en una pestaña nueva](../assets/up09/laboratorio-pruebas.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up09/laboratorio-pruebas.html"
        title="Laboratorio de pruebas unitarias: pruebas que encuentran defectos"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 1. Qué merece una prueba | Elegir casos y responder sobre Vitest. |
| 2. Reglas | Completar `reglas.test.ts`. |
| 3. Patrones | Completar `patrones.test.ts`. |
| 4. Estado | Completar `useFormulario.test.ts` y `favoritos.test.ts`. |
| 5. Todo junto | Ejecutar los cuatro archivos. |

Aquí los papeles se invierten: tú escribes las pruebas y el laboratorio las ejecuta dos veces. Primero, con el código correcto: **deben pasar**. Después, con copias que tienen un defecto cada una: **alguna debe fallar**.

Cuando termines, descarga el PDF (`A09.03_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto, y súbelos a Aules.

### 3. Las reglas

Crea `src/utils/__tests__/reglas.test.ts`:

```ts
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { desdeHoy, enteroEntre, longitudMinima, obligatorio, primerError } from "../reglas";
```

| Función { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué hay que comprobar { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `obligatorio` | Vacío, solo espacios y mensaje propio. |
| `longitudMinima` | Uno menos, justo el mínimo y espacios en los extremos. |
| `enteroEntre` | Los dos límites, los dos valores de fuera, un decimal y un texto, con `it.each()`. |
| `desdeHoy` | Ayer, hoy y mañana, con el reloj fijo. |
| `primerError` | Devuelve el primero y no ejecuta los siguientes. |

Deja `npm test` abierto en un terminal mientras trabajas.

### 4. Los patrones

Crea `src/utils/__tests__/patrones.test.ts`. Las dos listas de la A09.02 son ya tus casos:

```ts
describe("PRECIO", () => {
  it.each(["0", "35", "35,5", "35.50"])("acepta «%s»", (texto) => {
    expect(texto).toMatch(PRECIO);
  });

  it.each([/* TODO */])("rechaza «%s»", (texto) => {
    expect(texto).not.toMatch(PRECIO);
  });
});
```

Haz lo mismo con los otros tres patrones y prueba las cuatro funciones e `interpretarBusqueda()`.

### 5. El composable

Crea `src/composables/__tests__/useFormulario.test.ts`. Como mínimo, cinco pruebas:

1. Al empezar no es válido, pero no enseña errores.
2. Al tocar un campo, enseña el suyo.
3. `validar()` los enseña todos y responde si se puede enviar.
4. El error del servidor desaparece al corregir el campo.
5. `reiniciar()` vuelve al principio.

### 6. Un store

Crea `src/stores/__tests__/favoritos.test.ts` con las dos pruebas del apartado 7.6. Después, comprueba que son independientes: quita un momento `beforeEach()` y mira qué pasa.

### 7. Poner a prueba las pruebas

En **tu proyecto**, introduce estos defectos **de uno en uno**. Ejecuta `npm run test:run`, anota el resultado y deshaz el cambio con `git restore`:

| Defecto { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | ¿Qué prueba falla? { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| En `enteroEntre()`, cambia `<=` por `<`. | |
| En `desdeHoy()`, cambia `<` por `<=`. | |
| En `PRECIO`, quita el `$`. | |
| En `errorDe()`, no compruebes si el campo se ha tocado. | |
| En el store de los favoritos, borra el `watch()`. | |
| Uno que se te ocurra | |

Si alguno pasa desapercibido, falta una prueba: escríbela.

### 8. Resultado esperado

Al finalizar la actividad:

- `npm run test:run` y `npm run type-check` terminan sin errores.
- Cada prueba tiene un nombre que dice qué debe ocurrir.
- Las pruebas no dependen de la fecha ni del orden en que se ejecutan.
- La tabla del paso 7 tiene una prueba que falla en cada fila.
- El informe, el archivo del proyecto y la tabla están entregados en Aules.

Finaliza la funcionalidad con Git Flow para integrarla en `develop`.

### 9. Cierre de la actividad

Responde brevemente:

1. ¿Qué defecto te ha costado más descubrir? ¿Qué caso faltaba?
2. ¿Por qué se fija el reloj en lugar de calcular en la prueba la fecha de hoy?
3. En la prueba de `primerError()`, ¿qué aporta `vi.fn()` que no aporte una función normal?
4. ¿Qué pieza de FestWeb sería difícil de probar así? ¿De qué depende?
