import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { desdeHoy, enteroEntre, longitudMinima, obligatorio, primerError } from "../reglas";

describe("obligatorio", () => {
  it("rechaza un texto vacío o con solo espacios", () => {
    expect(obligatorio()("")).toBe("Este dato es obligatorio.");
    expect(obligatorio()("   ")).not.toBe("");
  });

  it("usa el mensaje que recibe", () => {
    expect(obligatorio("Elige una categoría.")("")).toBe("Elige una categoría.");
  });
});

describe("longitudMinima", () => {
  it.each([
    ["ab", false],
    ["abc", true],
    ["  ab  ", false],
  ])("con un mínimo de 3, «%s» es válido: %s", (valor, valido) => {
    expect(longitudMinima(3)(valor) === "").toBe(valido);
  });
});

describe("enteroEntre", () => {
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
});

describe("desdeHoy", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2027, 5, 15, 10, 0));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("acepta hoy y los días siguientes", () => {
    expect(desdeHoy()("2027-06-15")).toBe("");
    expect(desdeHoy()("2027-06-16")).toBe("");
  });

  it("rechaza ayer", () => {
    expect(desdeHoy()("2027-06-14")).toBe("La fecha no puede ser anterior a hoy.");
  });
});

describe("primerError", () => {
  it("devuelve solo el primer error y no ejecuta las reglas siguientes", () => {
    const segunda = vi.fn(() => "segundo");

    expect(primerError("", [() => "primero", segunda])).toBe("primero");
    expect(segunda).not.toHaveBeenCalled();
  });

  it("devuelve un texto vacío si no hay errores", () => {
    expect(primerError("x", [() => "", () => ""])).toBe("");
  });
});
