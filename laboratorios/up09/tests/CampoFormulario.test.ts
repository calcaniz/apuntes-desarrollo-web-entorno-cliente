import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import CampoFormulario from "../CampoFormulario.vue";

const montar = (error: string) =>
  mount(CampoFormulario, {
    props: { etiqueta: "Nombre", ayuda: "Como en el cartel", error },
    slots: { default: `<template #default="{ atributos }"><input v-bind="atributos" /></template>` },
  });

describe("CampoFormulario", () => {
  it("une la etiqueta con el campo", () => {
    const campo = montar("");

    expect(campo.get("label").attributes("for")).toBe(campo.get("input").attributes("id"));
  });

  it("sin error muestra la ayuda", () => {
    const campo = montar("");

    expect(campo.get("p").text()).toBe("Como en el cartel");
    expect(campo.get("input").attributes("aria-invalid")).toBe("false");
  });

  it("con error lo muestra y marca el campo", async () => {
    const campo = montar("");
    await campo.setProps({ error: "Falta el nombre." });

    expect(campo.get(".error-campo").text()).toBe("Falta el nombre.");
    expect(campo.get("input").attributes("aria-invalid")).toBe("true");
    expect(campo.get("input").attributes("aria-describedby")).toBe(campo.get("p").attributes("id"));
  });
});
