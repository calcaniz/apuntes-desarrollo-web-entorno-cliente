<script setup lang="ts">
import { nextTick, ref, useTemplateRef } from "vue";

import { useFormulario } from "../composables/useFormulario";
import type { IEvento } from "../domain/IEvento";
import { crearEvento } from "../services/catalogo";
import { ErrorApi } from "../services/peticiones";
import { mensajeDeError } from "../utils/errores";
import { desdeHoy, enteroEntre, longitudMinima, obligatorio } from "../utils/reglas";
import CampoFormulario from "./CampoFormulario.vue";

const emit = defineEmits<{ creado: [evento: IEvento] }>();

const { datos, errorDe, tocar, validar, ponerErrores } = useFormulario(
  { nombre: "", categoria: "", localidad: "", fecha: "", precioEntrada: "", aforoTotal: "" },
  {
    nombre: [obligatorio(), longitudMinima(3)],
    categoria: [obligatorio("Elige una categoría.")],
    localidad: [obligatorio(), longitudMinima(3)],
    fecha: [obligatorio(), desdeHoy()],
    precioEntrada: [obligatorio(), enteroEntre(0, 1000)],
    aforoTotal: [obligatorio(), enteroEntre(1, 100000)],
  }
);

const formulario = useTemplateRef<HTMLFormElement>("formulario");
const enviando = ref(false);
const resultado = ref("");

async function enviar(): Promise<void> {
  if (enviando.value) {
    return;
  }

  resultado.value = "";

  if (!validar()) {
    await nextTick();
    formulario.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    return;
  }

  enviando.value = true;

  try {
    const evento = await crearEvento({
      nombre: datos.nombre.trim(),
      categoria: datos.categoria,
      localidad: datos.localidad.trim(),
      fecha: datos.fecha,
      precioEntrada: Number(datos.precioEntrada),
      aforoTotal: Number(datos.aforoTotal),
      destacado: false,
    });
    emit("creado", evento);
  } catch (error) {
    ponerErrores(error instanceof ErrorApi ? error.campos : {});
    resultado.value = mensajeDeError(error);
  } finally {
    enviando.value = false;
  }
}
</script>

<template>
  <form id="formulario-evento" ref="formulario" novalidate @submit.prevent="enviar">
    <CampoFormulario v-slot="{ atributos }" etiqueta="Nombre" :error="errorDe('nombre')">
      <input v-bind="atributos" v-model="datos.nombre" type="text" @blur="tocar('nombre')" />
    </CampoFormulario>

    <CampoFormulario v-slot="{ atributos }" etiqueta="Categoría" :error="errorDe('categoria')">
      <select v-bind="atributos" v-model="datos.categoria" @blur="tocar('categoria')">
        <option value="">Selecciona una categoría</option>
        <option>Música</option>
        <option>Teatro</option>
        <option>Deporte</option>
        <option>Tecnología</option>
      </select>
    </CampoFormulario>

    <CampoFormulario v-slot="{ atributos }" etiqueta="Localidad" ayuda="Por ejemplo: Gandia, Valencia" :error="errorDe('localidad')">
      <input v-bind="atributos" v-model="datos.localidad" type="text" @blur="tocar('localidad')" />
    </CampoFormulario>

    <CampoFormulario v-slot="{ atributos }" etiqueta="Fecha" :error="errorDe('fecha')">
      <input v-bind="atributos" v-model="datos.fecha" type="date" @blur="tocar('fecha')" />
    </CampoFormulario>

    <CampoFormulario v-slot="{ atributos }" etiqueta="Precio" ayuda="En euros, sin decimales. Escribe 0 si es gratuito" :error="errorDe('precioEntrada')">
      <input v-bind="atributos" v-model="datos.precioEntrada" type="text" inputmode="numeric" @blur="tocar('precioEntrada')" />
    </CampoFormulario>

    <CampoFormulario v-slot="{ atributos }" etiqueta="Aforo" :error="errorDe('aforoTotal')">
      <input v-bind="atributos" v-model="datos.aforoTotal" type="text" inputmode="numeric" @blur="tocar('aforoTotal')" />
    </CampoFormulario>

    <button class="boton-formulario" type="submit" :disabled="enviando">
      {{ enviando ? "Guardando…" : "Añadir evento" }}
    </button>
    <p class="resultado-formulario" role="status">{{ resultado }}</p>
  </form>
</template>
