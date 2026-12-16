import { describe, expect, it } from "vitest";

import { LOCALIDAD, PRECIO, leerPrecio, limpiarEspacios, ocultarCorreo } from "../patrones";

describe("LOCALIDAD", () => {
  it.each(["Gandia", "L'Alcúdia", "Vila-real", "Gandia, Valencia", "Xàtiva, València"])("acepta «%s»", (texto) => {
    expect(texto).toMatch(LOCALIDAD);
  });

  it.each(["", "123", "Gandia,Valencia", "Gandia, ", "Gandia, Valencia, España"])("rechaza «%s»", (texto) => {
    expect(texto).not.toMatch(LOCALIDAD);
  });
});

describe("PRECIO", () => {
  it.each(["0", "35", "35,5", "35.50"])("acepta «%s»", (texto) => {
    expect(texto).toMatch(PRECIO);
  });

  it.each(["", "35,", "35,505", "-5", "35 €", "12345"])("rechaza «%s»", (texto) => {
    expect(texto).not.toMatch(PRECIO);
  });
});

describe("conversiones", () => {
  it("leerPrecio admite la coma y el punto", () => {
    expect(leerPrecio("35,50")).toBe(35.5);
    expect(leerPrecio(" 35.5 ")).toBe(35.5);
  });

  it("limpiarEspacios deja un espacio entre palabras", () => {
    expect(limpiarEspacios("  Nits   al  Castell ")).toBe("Nits al Castell");
  });

  it("ocultarCorreo solo deja ver la primera letra y el dominio", () => {
    expect(ocultarCorreo("ana@correo.es")).toBe("a•••@correo.es");
  });
});
