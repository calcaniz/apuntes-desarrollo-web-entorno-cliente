<script setup lang="ts">
import type { IEvento } from "../domain/IEvento";
import type { IResena } from "../domain/IResena";
import { formatearFecha, formatearPrecio, textoDisponibilidad } from "../utils/formato";
import { textoValoracion } from "../utils/valoracion";

const props = defineProps<{ evento: IEvento; resenas: readonly IResena[]; esFavorito: boolean }>();
const emit = defineEmits<{ favorito: [eventoId: number] }>();
</script>

<template>
  <article class="evento" :data-evento-id="props.evento.id">
    <img :src="props.evento.imagen" :alt="props.evento.textoAlternativo" />
    <div class="evento__contenido">
      <p class="evento__categoria">{{ props.evento.categoria }}</p>
      <h3 class="evento__titulo">
        <RouterLink :to="{ name: 'evento', params: { id: props.evento.id } }">{{ props.evento.nombre }}</RouterLink>
      </h3>
      <p class="evento__fecha">{{ formatearFecha(props.evento.fecha) }} · {{ formatearPrecio(props.evento.precioEntrada) }}</p>
      <p class="evento__disponibilidad">{{ textoDisponibilidad(props.evento) }}</p>
      <p class="evento__valoracion">{{ textoValoracion(props.resenas) }}</p>
      <button class="boton-consulta" type="button" :aria-pressed="props.esFavorito" @click="emit('favorito', props.evento.id)">{{ props.esFavorito ? "★ En favoritos" : "☆ Favorito" }}</button>
    </div>
  </article>
</template>
