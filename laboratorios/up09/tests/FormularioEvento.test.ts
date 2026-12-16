import { flushPromises, mount } from "@vue/test-utils";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { crearEvento } from "../../services/catalogo";
import { ErrorApi } from "../../services/peticiones";
import FormularioEvento from "../FormularioEvento.vue";

vi.mock("../../services/catalogo");

const rellenar = async (formulario: ReturnType<typeof mount>): Promise<void> => {
  const campo = (etiqueta: string) => {
    const id = formulario.findAll("label").find((l) => l.text() === etiqueta)?.attributes("for");
    return formulario.get(`[id="${id}"]`);
  };

  await campo("Nombre").setValue("Nits  de Jazz");
  await campo("Categoría").setValue("Música");
  await campo("Localidad").setValue("Gandia, Valencia");
  await campo("Fecha").setValue("2099-07-01");
  await campo("Precio").setValue("12,50");
  await campo("Aforo").setValue("200");
};

describe("FormularioEvento", () => {
  beforeEach(() => {
    vi.mocked(crearEvento).mockReset();
  });

  it("vacío no se envía y muestra un error en cada campo", async () => {
    const formulario = mount(FormularioEvento);
    await formulario.get("form").trigger("submit");

    expect(crearEvento).not.toHaveBeenCalled();
    expect(formulario.findAll(".error-campo")).toHaveLength(6);
  });

  it("envía los datos convertidos y avisa con el evento creado", async () => {
    const creado = { id: 9, nombre: "Nits de Jazz" } as Awaited<ReturnType<typeof crearEvento>>;
    vi.mocked(crearEvento).mockResolvedValue(creado);
    const formulario = mount(FormularioEvento);
    await rellenar(formulario);
    await formulario.get("form").trigger("submit");
    await flushPromises();

    expect(crearEvento).toHaveBeenCalledWith(expect.objectContaining({ nombre: "Nits de Jazz", precioEntrada: 12.5, aforoTotal: 200 }));
    expect(formulario.emitted("creado")).toEqual([[creado]]);
  });

  it("muestra junto a su campo el error que devuelve el servidor", async () => {
    vi.mocked(crearEvento).mockRejectedValue(new ErrorApi("Revisa los datos.", 400, { nombre: "Ya existe." }));
    const formulario = mount(FormularioEvento);
    await rellenar(formulario);
    await formulario.get("form").trigger("submit");
    await flushPromises();

    expect(formulario.get(".error-campo").text()).toBe("Ya existe.");
    expect(formulario.get('[role="status"]').text()).toBe("Revisa los datos.");
    expect(formulario.get("button").attributes("disabled")).toBeUndefined();
  });
});
