<script setup lang="ts">
import { useRouter } from "vue-router";

import FormularioEvento from "../components/FormularioEvento.vue";
import type { IEvento } from "../domain/IEvento";

const router = useRouter();

function alCrear(evento: IEvento): void {
  router.push({ name: "evento", params: { id: evento.id } });
}
</script>

<template>
  <section class="seccion-formulario">
    <h1>Añadir un evento</h1>
    <FormularioEvento @creado="alCrear" />
  </section>
</template>
