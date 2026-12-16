---

title: A09.04 · Probar y documentar

---

## A09.04. Probar y documentar

En esta última actividad guiada probarás dos componentes **desde fuera**, sin navegador ni servidor, y dejarás FestWeb preparado para que otra persona pueda continuarlo: con su documentación, sus instrucciones y una versión publicada.

Es la actividad de la **sesión 4** y pone en práctica los apartados 8 y 9. Se realizará mediante **programación guiada** durante la sesión síncrona.

### 1. Información de la actividad

| Elemento { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Descripción { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Tipo | Actividad formativa guiada |
| Sesión | Sesión 4 · Componentes y documentación (apartados 8 y 9) |
| Criterios | CE05-h |
| Duración | 3 horas |
| Agrupamiento | Grupo-clase y parejas (paso 6) |
| Herramientas | Vitest, Vue Test Utils, TypeScript, Git (Git Flow) y Laboratorio de pruebas de componentes |
| Punto de partida | Proyecto de la A09.03 y su archivo del proyecto |
| Resultado | Componentes probados, proyecto documentado y versión `v0.9.0` |
| Entrega | Informe PDF del laboratorio, archivo del proyecto y respuestas del paso 9, en Aules |

### 2. Preparar el proyecto y el laboratorio

Desde `develop`, inicia con Git Flow la funcionalidad `a09-04-componentes` (rama `feature/a09-04-componentes`).

[Abrir el laboratorio en una pestaña nueva](../assets/up09/laboratorio-pruebas-componentes.html){ .md-button .md-button--primary target="_blank" }

<iframe src="../../assets/up09/laboratorio-pruebas-componentes.html"
        title="Laboratorio de pruebas de componentes: probar y documentar"
        style="width:100%;height:900px;border:1px solid #d9c9b6;border-radius:8px"
        loading="lazy"></iframe>

| Bloque { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué debes hacer { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| 0. Punto de partida | Continuar desde tu A09.03, cargar el archivo del proyecto o usar la versión del profesorado. |
| 1. Qué se mira | Distinguir comportamiento y detalle interno. |
| 2. CampoFormulario | Completar sus pruebas. |
| 3. FormularioEvento | Completar sus pruebas, con el servicio simulado. |
| 4. Documentar | Decidir qué comentarios se quedan y escribir un bloque TSDoc. |
| 5. Todo junto | Ejecutar los seis archivos de la unidad. |

Cuando termines, descarga el PDF (`A09.04_Laboratorio_Nombre_Apellido.pdf`) y el archivo del proyecto, y súbelos a Aules.

### 3. `CampoFormulario`

Crea `src/components/__tests__/CampoFormulario.test.ts`. Escribe primero una función que lo monte, para no repetirlo en cada prueba:

```ts
const montar = (error: string) =>
  mount(CampoFormulario, {
    props: { etiqueta: "Nombre", ayuda: "Como en el cartel", error },
    slots: {
      default: `<template #default="{ atributos }"><input v-bind="atributos" /></template>`,
    },
  });
```

Comprueba que la etiqueta está unida al campo, que sin error se lee la ayuda y que, al recibir un error, cambian el texto y los atributos.

### 4. `FormularioEvento`

Crea `src/components/__tests__/FormularioEvento.test.ts` con `vi.mock("../../services/catalogo")` y tres pruebas:

1. **Vacío**, no llama a `crearEvento()` y enseña seis errores.
2. **Correcto**, envía el precio como número y emite `creado` con el evento que devuelve el servicio.
3. **Rechazado por el servidor**, enseña el error junto a su campo y permite volver a enviar.

Para rellenarlo, busca cada campo por **el texto de su etiqueta**, como lo haría una persona. Así la prueba comprueba, de paso, que todas están unidas:

```ts
const campo = (etiqueta: string) => {
  const id = formulario.findAll("label").find((l) => l.text() === etiqueta)?.attributes("for");

  return formulario.get(`[id="${id}"]`);
};

await campo("Precio").setValue("12,50");
```

### 5. Documentar el código

Revisa los archivos que has creado en la unidad:

- **TSDoc** en `interpretarBusqueda()`, `useFormulario()` y las reglas o patrones con algún caso especial.
- Una línea con un ejemplo en **cada expresión regular**.
- En `CampoFormulario.vue`, un comentario en las propiedades que no se explican por su nombre.
- **Borra** los comentarios que repiten el código, los `TODO` ya hechos y el código comentado.

Comprueba el resultado: usa `interpretarBusqueda()` en otro archivo y pasa el ratón por encima. Debe verse tu ayuda.

### 6. El README

El `README.md` sigue siendo el que creó Vue al principio del curso, en inglés. Escribe el de FestWeb con el contenido del apartado 9.5: qué es, qué necesita, cómo se pone en marcha (**con su servidor**), cómo se organiza y cómo se prueba.

**En parejas**, intercambiad los repositorios. Cada persona clona el de la otra en una carpeta nueva y sigue **solo** lo que dice el README. Anota dónde te has tenido que parar. Con esas notas, corrige el tuyo.

### 7. Pruebas que debes realizar

| Prueba { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Resultado esperado { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| `npm run test:run`, con `npm run api` **parado** | Todas las pruebas pasan: ninguna necesita el servidor. |
| Quitar `if (!validar())` del formulario | Falla la prueba del formulario vacío. Deshaz el cambio. |
| Enviar `datos.precioEntrada` sin convertir | Falla la del formulario correcto. Deshaz el cambio. |
| `npm run coverage` | `reglas.ts`, `patrones.ts` y `useFormulario.ts` están casi al 100 %. |
| `npm run type-check` | Termina sin errores, también en los archivos de prueba. |
| Clonar el repositorio y seguir el README | FestWeb funciona sin ayuda. |

En el informe de cobertura, busca **tres zonas sin probar** en otros archivos. Para cada una, decide si merece una prueba ahora y por qué.

### 8. Publicar la versión

Finaliza la funcionalidad para integrarla en `develop`. Después, inicia con Git Flow la versión `up09` (rama `release/up09`), ejecuta `npm run test:run` y `npm run build`, y finalízala con la etiqueta `v0.9.0`.

### 9. Resultado esperado y cierre

Al finalizar la actividad:

- Los dos componentes se prueban por lo que hacen, no por cómo están escritos.
- Las pruebas no necesitan servidor ni navegador.
- La documentación aporta lo que el código no dice.
- Otra persona puede poner en marcha FestWeb con el README.
- `main` tiene la versión `v0.9.0` etiquetada.

Responde brevemente y sube las respuestas a Aules, con el informe y el archivo del proyecto:

1. ¿Qué tres zonas sin probar has encontrado y qué has decidido?
2. ¿Qué frase de tu README ha cambiado después de que otra persona lo siguiera?
3. ¿Qué error de `FormularioEvento` no encontraría ninguna de tus pruebas, porque solo se ve en un navegador?
4. ¿Por qué se simula `crearEvento()` y no `fetch()`?
