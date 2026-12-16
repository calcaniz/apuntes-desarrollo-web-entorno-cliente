<script setup lang="ts">
import { watch } from "vue";

import { usePeticion } from "../composables/usePeticion";
import type { IEvento } from "../domain/IEvento";
import { cargarPrograma } from "../services/catalogo";
import PanelContenido from "./PanelContenido.vue";

const props = defineProps<{ evento: IEvento }>();
const emit = defineEmits<{ cerrar: [] }>();

const { datos, estado, mensaje, cargar } = usePeticion((signal) =>
  cargarPrograma(props.evento.id, signal)
);

watch(() => props.evento.id, cargar, { immediate: true });
</script>

<template>
  <PanelContenido :titulo="`Programa de ${props.evento.nombre}`" @cerrar="emit('cerrar')">
    <p v-if="estado === 'cargando'" role="status">Cargando el programa…</p>
    <p v-else-if="estado === 'error'" role="alert">{{ mensaje }}</p>
    <p v-else-if="datos?.length === 0">Este evento todavía no tiene programa.</p>
    <ul v-else>
      <li v-for="actuacion in datos" :key="`${actuacion.hora}-${actuacion.escenario}`">
        {{ actuacion.hora }} · {{ actuacion.titulo }} ({{ actuacion.escenario }})
      </li>
    </ul>

    <template v-if="estado === 'error'" #acciones>
      <button class="boton-consulta" type="button" @click="cargar">Reintentar</button>
    </template>
  </PanelContenido>
</template>
