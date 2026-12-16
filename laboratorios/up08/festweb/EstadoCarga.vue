<script setup lang="ts">
const props = defineProps<{
  estado: "cargando" | "error";
  mensaje: string;
}>();

const emit = defineEmits<{
  reintentar: [];
  cancelar: [];
}>();
</script>

<template>
  <div class="estado-carga" :class="{ 'estado-carga--error': props.estado === 'error' }">
    <template v-if="props.estado === 'cargando'">
      <p role="status">Cargando los eventos…</p>
      <button class="boton-carga" type="button" @click="emit('cancelar')">Cancelar</button>
    </template>

    <template v-else>
      <p role="alert">{{ props.mensaje }}</p>
      <button class="boton-carga" type="button" @click="emit('reintentar')">Reintentar</button>
    </template>
  </div>
</template>
