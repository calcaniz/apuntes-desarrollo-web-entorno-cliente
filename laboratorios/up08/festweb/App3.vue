<script setup lang="ts">
import { storeToRefs } from "pinia";
import { onMounted } from "vue";

import { useCatalogoStore } from "./stores/catalogo";
import { useFavoritosStore } from "./stores/favoritos";

const catalogo = useCatalogoStore();
const { total } = storeToRefs(useFavoritosStore());

onMounted(catalogo.iniciar);
</script>

<template>
  <header class="cabecera">
    <RouterLink class="marca" :to="{ name: 'catalogo' }">FestWeb</RouterLink>
    <nav class="navegacion" aria-label="Navegación principal">
      <RouterLink :to="{ name: 'catalogo' }">Eventos</RouterLink>
      <RouterLink :to="{ name: 'alta' }">Añadir un evento</RouterLink>
      <span class="contador">★ {{ total }}</span>
    </nav>
  </header>
  <main><RouterView /></main>
</template>
