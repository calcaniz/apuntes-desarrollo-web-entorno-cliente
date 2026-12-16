import { nextTick } from "vue";
import { describe, expect, it } from "vitest";

import { longitudMinima, obligatorio } from "../../utils/reglas";
import { useFormulario } from "../useFormulario";

const crear = () =>
  useFormulario({ nombre: "", localidad: "" }, { nombre: [obligatorio(), longitudMinima(3)] });

describe("useFormulario", () => {
  it("al empezar no es válido, pero no muestra errores", () => {
    const { esValido, errorDe } = crear();

    expect(esValido.value).toBe(false);
    expect(errorDe("nombre")).toBe("");
  });

  it("muestra el error del campo que se ha tocado", () => {
    const { errorDe, tocar } = crear();
    tocar("nombre");

    expect(errorDe("nombre")).toBe("Este dato es obligatorio.");
  });

  it("validar muestra todos los errores y dice si se puede enviar", () => {
    const { datos, errorDe, validar } = crear();

    expect(validar()).toBe(false);
    expect(errorDe("nombre")).not.toBe("");

    datos.nombre = "Nits";
    expect(validar()).toBe(true);
    expect(errorDe("nombre")).toBe("");
  });

  it("el error del servidor desaparece al corregir el campo", async () => {
    const { datos, errorDe, ponerErrores } = crear();
    datos.nombre = "Nits";
    await nextTick();
    ponerErrores({ nombre: "Ya existe." });
    expect(errorDe("nombre")).toBe("Ya existe.");

    datos.nombre = "Nits al Castell";
    await nextTick();
    expect(errorDe("nombre")).toBe("");
  });

  it("reiniciar recupera los valores iniciales", () => {
    const { datos, errorDe, reiniciar, validar } = crear();
    datos.localidad = "Xàtiva";
    validar();
    reiniciar();

    expect(datos).toEqual({ nombre: "", localidad: "" });
    expect(errorDe("nombre")).toBe("");
  });
});
