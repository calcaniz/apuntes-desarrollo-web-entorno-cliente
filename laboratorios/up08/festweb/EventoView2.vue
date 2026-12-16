<script setup lang="ts">
import { ref, watch } from "vue";

import PanelPrograma from "../components/PanelPrograma.vue";
import { usePeticion } from "../composables/usePeticion";
import { cargarEvento } from "../services/catalogo";
import { formatearFecha, textoDisponibilidad } from "../utils/formato";

const props = defineProps<{ id: number }>();

const { datos: evento, estado, mensaje, cargar } = usePeticion((signal) =>
  cargarEvento(props.id, signal)
);
const conPrograma = ref(false);

watch(() => props.id, cargar, { immediate: true });
</script>

<template>
  <section class="seccion-eventos ficha">
    <p><RouterLink :to="{ name: 'catalogo' }">← Volver al catálogo</RouterLink></p>
    <p v-if="estado === 'cargando'" role="status">Cargando el evento…</p>
    <p v-else-if="evento === null || estado === 'error'" role="alert">{{ mensaje }}</p>
    <template v-else>
      <h1>{{ evento.nombre }}</h1>
      <p>{{ formatearFecha(evento.fecha) }} · {{ evento.localidad }}</p>
      <p>{{ textoDisponibilidad(evento) }}</p>
      <img class="ficha__cartel" :src="evento.imagen" :alt="evento.textoAlternativo" />
      <button class="boton-consulta" type="button" @click="conPrograma = true">Programa</button>
      <PanelPrograma v-if="conPrograma" :evento="evento" @cerrar="conPrograma = false" />
    </template>
  </section>
</template>
