<script setup lang="ts">
import { useId } from "vue";

const props = defineProps<{ titulo: string }>();
const emit = defineEmits<{ cerrar: [] }>();

const idTitulo = useId();
</script>

<template>
  <section class="panel" :aria-labelledby="idTitulo">
    <header class="panel__cabecera">
      <h2 :id="idTitulo">{{ props.titulo }}</h2>
      <button class="panel__cerrar" type="button" aria-label="Cerrar" @click="emit('cerrar')">✕</button>
    </header>

    <slot>
      <p>No hay nada que mostrar.</p>
    </slot>

    <footer v-if="$slots.acciones" class="panel__acciones">
      <slot name="acciones"></slot>
    </footer>
  </section>
</template>
