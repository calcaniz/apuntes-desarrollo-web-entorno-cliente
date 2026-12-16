---

title: UP09 · Aplicaciones Vue con TypeScript · Pruebas unitarias con Vitest

---

!!! abstract "Sesión 3 · Pruebas unitarias"

    **Apartados:** 6. Vitest · 7. Probar el estado

    **Al terminar la sesión serás capaz de:**

    - Explicar qué aporta una prueba automática frente a una manual.
    - Escribir pruebas con `describe`, `it` y `expect`.
    - Elegir los casos que encuentran defectos.
    - Probar código que depende de la fecha, de otra función o de un store.
    - Comprobar si tus pruebas sirven para algo.

    **Actividad de la sesión:** A09.03. Pruebas que encuentran defectos.

### 6.1. Un programa que prueba a otro

En cada unidad has seguido una tabla de pruebas a mano. Funciona, pero lleva tiempo, y por eso se hace una vez, al terminar. Una **prueba automática** es código que ejecuta tu código y comprueba el resultado. Se escribe una vez y se ejecuta miles.

Su mayor valor no es el día que la escribes, sino tres meses después, cuando alguien cambia una función y la prueba avisa de que algo ha dejado de funcionar. A eso se le llama evitar **regresiones**.

| Tipo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué prueba { .table-content .table-bg-principal .table-cl-secundario } | Cuántas conviene tener { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| **Unitaria** | Una función, un composable o un store, por separado. | Muchas: son rápidas y dicen dónde está el fallo. |
| **De componente** | Un componente de Vue montado, sin el resto de la página. | Bastantes. |
| **De extremo a extremo** | La aplicación completa, en un navegador de verdad. | Pocas: son lentas. |

En esta unidad haremos las dos primeras. Para la tercera se usan herramientas como **Playwright** o **Cypress**.

### 6.2. Instalación

**Vitest** usa la configuración de Vite, así que entiende TypeScript, los archivos `.vue` y los mismos `import`:

```bash
npm install -D vitest @vue/test-utils jsdom @vitest/coverage-v8
```

| Paquete { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Para qué { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `vitest` | Ejecuta las pruebas. |
| `jsdom` | Imita el DOM de un navegador dentro de Node: `document`, `localStorage`… |
| `@vue/test-utils` | Monta componentes de Vue. Lo usaremos en la sesión 4. |
| `@vitest/coverage-v8` | Mide qué líneas se han ejecutado. |

Se instalan con `-D` porque solo se usan al desarrollar: no llegan a quien visita la página. En `package.json` añadimos los comandos:

```json
"test": "vitest",
"test:run": "vitest run",
"coverage": "vitest run --coverage"
```

`npm test` se queda esperando y repite las pruebas afectadas cada vez que guardas. `npm run test:run` las ejecuta una vez y termina.

### 6.3. La primera prueba

Las pruebas van junto al código que comprueban, en una carpeta `__tests__`, con la extensión `.test.ts`:

```ts
// utils/__tests__/reglas.test.ts
import { describe, expect, it } from "vitest";

import { longitudMinima } from "../reglas";

describe("longitudMinima", () => {
  it("rechaza un texto más corto que el mínimo", () => {
    const regla = longitudMinima(3); // preparar
    const error = regla("ab"); // actuar

    expect(error).toBe("Escribe al menos 3 caracteres."); // comprobar
  });
});
```

| Función { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Para qué { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `describe()` | Agrupa las pruebas de una misma pieza. |
| `it()` | Una prueba. `test()` es lo mismo. |
| `expect()` | Comprueba un resultado. Si no se cumple, lanza un error y la prueba falla. |

El nombre de `it()` dice **qué debe ocurrir**, no cómo está programado: cuando falle, será lo primero que leas. «Rechaza un texto más corto que el mínimo» ayuda; «prueba 2» no.

### 6.4. Comparar

| Comparación { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Comprueba { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `toBe(x)` | Que es **el mismo** valor. Para textos, números y booleanos. |
| `toEqual(x)` | Que tiene **el mismo contenido**. Para objetos y listas. |
| `toMatch(/…/)` | Que un texto cumple un patrón. |
| `toContain(x)` | Que una lista o un texto contiene algo. |
| `toHaveLength(n)` | Cuántos elementos tiene. |
| `toBeUndefined()` | Que no hay valor. |
| `toThrow("texto")` | Que una función lanza un error. Hay que pasarle la función, sin llamarla. |
| `.not` | Lo contrario: `expect(x).not.toBe("")`. |

```ts
expect({ a: 1 }).toBe({ a: 1 }); // ✗ son dos objetos distintos
expect({ a: 1 }).toEqual({ a: 1 }); // ✓
expect(() => calcular(-1)).toThrow("negativo"); // ✓ la función va sin llamar
```

### 6.5. Elegir los casos

No se puede probar todo. `enteroEntre(1, 100)` admite infinitos textos, pero muchos recorren el mismo camino: si funciona con 50, funciona con 51. Los defectos se esconden en los **límites**:

| Grupo { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Valores { .table-content .table-bg-principal .table-cl-secundario } | Por qué { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| Uno normal | `50` | Comprueba que funciona. |
| Los límites | `1` y `100` | Descubren un `<` donde va un `<=`. |
| Justo fuera | `0` y `101` | Descubren un límite que falta. |
| Otro tipo de dato | `2.5`, `abc`, vacío | Descubren lo que no se ha previsto. |

Cuando la comprobación es la misma y solo cambian los datos, se escribe una tabla con `it.each()`. Cada fila es una prueba, y `%s` coloca los valores en el nombre:

```ts
it.each([
  ["0", false],
  ["1", true],
  ["100", true],
  ["101", false],
  ["2.5", false],
  ["abc", false],
])("entre 1 y 100, «%s» es válido: %s", (valor, valido) => {
  expect(enteroEntre(1, 100)(valor) === "").toBe(valido);
});
```

Las dos listas que hacíamos para escribir un patrón, lo que acepta y lo que rechaza, son ya sus pruebas.

### 6.6. Leer un fallo

Cambiamos `<=` por `<` en `enteroEntre()` y ejecutamos las pruebas:

```text
 FAIL  src/utils/__tests__/reglas.test.ts > enteroEntre > entre 1 y 100, «100» es válido: true
AssertionError: expected false to be true

- Expected
+ Received

- true
+ false

 ❯ src/utils/__tests__/reglas.test.ts:35:47

 Test Files  1 failed (1)
      Tests  1 failed | 14 passed (15)
```

De arriba abajo: qué prueba ha fallado, qué se esperaba (`-`), qué se ha obtenido (`+`) y en qué línea. Como el nombre incluye el valor, sabemos que el problema está en el `100` sin abrir el archivo.

### 6.7. Probar las pruebas

¿Sirve de algo una prueba que nunca has visto fallar? Puede que esté mal escrita y pase siempre:

```ts
it("rechaza el 101", () => {
  enteroEntre(1, 100)("101"); // falta expect(): pasa siempre
});
```

Lo que acabamos de hacer es la forma de comprobarlo: **estropear el código a propósito** y ver si alguna prueba se queja. Si cambias `<=` por `<` y todas siguen en verde, falta un caso.

Hay herramientas, como **Stryker**, que introducen cientos de defectos de este tipo y cuentan cuántos se descubren. Los laboratorios de esta unidad hacen lo mismo en pequeño.

!!! warning "Cuidado con arreglar la prueba"

    Cuando una prueba falla, hay dos posibilidades: el código tiene un defecto o la prueba pedía algo que ya no se quiere. Antes de cambiar lo que espera la prueba, decide cuál de las dos es. Copiar en `toBe()` lo que devuelve la función solo consigue que el defecto quede aprobado.

!!! example "Práctica guiada · Del rojo al verde"

    1. Instala Vitest y escribe las pruebas de `formatearPrecio()`: un precio con decimales, uno sin ellos y el `0`.
    2. Deja `npm test` abierto en un terminal y cambia algo en `formato.ts`. Mira cuánto tarda en avisar.
    3. Escribe **antes** de programarla una prueba para un precio negativo, que debe lanzar un error. Comprueba que falla, y después haz que pase.

Escribir primero la prueba y después el código se llama **desarrollo guiado por pruebas** (TDD). No es obligatorio, pero resulta cómodo cuando el resultado está claro y el camino no.

!!! salto-pagina-pdf ""
