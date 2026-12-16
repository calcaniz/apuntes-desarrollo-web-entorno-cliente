<script setup lang="ts">
import { computed, ref } from "vue";

import type { IEvento } from "../domain/IEvento";
import { crearEvento } from "../services/catalogo";
import type { DatosEvento } from "../services/catalogo";
import { ErrorApi } from "../services/peticiones";
import { mensajeDeError } from "../utils/errores";

const emit = defineEmits<{ creado: [evento: IEvento] }>();

const datos = ref<DatosEvento>({ nombre: "", categoria: "", localidad: "", fecha: "", precioEntrada: 0, aforoTotal: 100, destacado: false });
const enviando = ref(false);
const errores = ref<Record<string, string>>({});
const resultado = ref("");
const formularioValido = computed(() => datos.value.nombre.trim().length >= 3 && datos.value.categoria !== "");

async function gestionarAltaEvento(): Promise<void> {
  if (enviando.value) return;
  if (!formularioValido.value) {
    resultado.value = "Revisa el nombre y la categoría.";
    return;
  }

  enviando.value = true;
  errores.value = {};
  try {
    emit("creado", await crearEvento(datos.value));
  } catch (error) {
    errores.value = error instanceof ErrorApi ? error.campos : {};
    resultado.value = mensajeDeError(error);
  } finally {
    enviando.value = false;
  }
}
</script>

<template>
  <form id="formulario-evento" novalidate @submit.prevent="gestionarAltaEvento">
    <div class="campo"><label for="nombre">Nombre</label><input id="nombre" v-model="datos.nombre" type="text" /><p v-if="errores.nombre" class="error-campo">{{ errores.nombre }}</p></div>
    <div class="campo"><label for="categoria">Categoría</label>
      <select id="categoria" v-model="datos.categoria"><option value="">Selecciona una categoría</option><option>Música</option><option>Teatro</option><option>Deporte</option><option>Tecnología</option></select></div>
    <div class="campo"><label for="localidad">Localidad</label><input id="localidad" v-model="datos.localidad" type="text" /><p v-if="errores.localidad" class="error-campo">{{ errores.localidad }}</p></div>
    <div class="campo"><label for="fecha">Fecha</label><input id="fecha" v-model="datos.fecha" type="date" /><p v-if="errores.fecha" class="error-campo">{{ errores.fecha }}</p></div>
    <button class="boton-formulario" type="submit" :disabled="enviando">{{ enviando ? "Guardando…" : "Añadir evento" }}</button>
    <p class="resultado-formulario" aria-live="polite">{{ resultado }}</p>
  </form>
</template>
