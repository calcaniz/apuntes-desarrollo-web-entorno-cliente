<script setup lang="ts">
const props = defineProps<{ evento: IEvento }>();
const emit = defineEmits<{ programa: [] }>();
</script>

<template>
  <article class="evento" :data-evento-id="props.evento.id">
    <img :src="props.evento.imagen" :alt="props.evento.textoAlternativo" />
    <div class="evento__contenido">
      <p class="evento__categoria">{{ props.evento.categoria }}</p>
      <h3 class="evento__titulo">{{ props.evento.nombre }}</h3>
      <p class="evento__fecha">{{ formatearFecha(props.evento.fecha) }} · {{ formatearPrecio(props.evento.precioEntrada) }}</p>
      <p class="evento__disponibilidad">{{ textoDisponibilidad(props.evento) }}</p>
      <button class="boton-consulta" type="button" @click="emit('programa')">Programa</button>
    </div>
  </article>
</template>
