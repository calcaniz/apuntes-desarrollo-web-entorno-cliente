<script setup lang="ts">
import { useRouter } from "vue-router";

import FormularioEvento from "../components/FormularioEvento.vue";
import type { IEvento } from "../domain/IEvento";
import { useCatalogoStore } from "../stores/catalogo";

const router = useRouter();
const catalogo = useCatalogoStore();

function alCrear(evento: IEvento): void {
  catalogo.agregar(evento);
  router.push({ name: "evento", params: { id: evento.id } });
}
</script>

<template>
  <section class="seccion-formulario">
    <h1>Añadir un evento</h1>
    <FormularioEvento @creado="alCrear" />
  </section>
</template>
