<script setup lang="ts"></script>

<template>
  <header class="cabecera">
    <RouterLink class="marca" :to="{ name: 'catalogo' }">FestWeb</RouterLink>
    <nav class="navegacion" aria-label="Navegación principal">
      <RouterLink :to="{ name: 'catalogo' }">Eventos</RouterLink>
      <RouterLink :to="{ name: 'alta' }">Añadir un evento</RouterLink>
    </nav>
  </header>
  <main><RouterView /></main>
</template>
