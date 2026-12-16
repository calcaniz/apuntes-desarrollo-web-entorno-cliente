<script setup lang="ts">
import { computed, useId } from "vue";

const props = defineProps<{ etiqueta: string; error: string; ayuda?: string }>();

const id = useId();
const atributos = computed(() => ({
  id,
  "aria-invalid": props.error !== "",
  "aria-describedby": `${id}-nota`,
}));
</script>

<template>
  <div class="campo">
    <label :for="id">{{ props.etiqueta }}</label>
    <slot :atributos="atributos"></slot>
    <p :id="`${id}-nota`" :class="props.error !== '' ? 'error-campo' : 'ayuda-campo'">
      {{ props.error || props.ayuda }}
    </p>
  </div>
</template>
