<script setup lang="ts">
import type { CriterioOrden } from "../utils/colecciones";

const props = defineProps<{ categorias: readonly string[] }>();

const texto = defineModel<string>("texto", { required: true });
const categoria = defineModel<string>("categoria", { required: true });
const orden = defineModel<CriterioOrden>("orden", { required: true });
const soloDisponibles = defineModel<boolean>("soloDisponibles", { required: true });
</script>

<template>
  <div class="buscador" role="search" aria-label="Buscar eventos">
    <div class="buscador__campo buscador__texto">
      <label for="busqueda">Buscar</label>
      <input id="busqueda" v-model="texto" type="search" placeholder="Nombre o localidad" autocomplete="off" />
    </div>

    <div class="buscador__campo">
      <label for="filtro-categoria">Categoría</label>
      <select id="filtro-categoria" v-model="categoria">
        <option value="">Todas</option>
        <option v-for="nombre in props.categorias" :key="nombre" :value="nombre">{{ nombre }}</option>
      </select>
    </div>

    <div class="buscador__campo">
      <label for="orden">Ordenar por</label>
      <select id="orden" v-model="orden">
        <option value="fecha">Fecha</option>
        <option value="precio-asc">Precio: de menor a mayor</option>
        <option value="precio-desc">Precio: de mayor a menor</option>
        <option value="nombre">Nombre</option>
      </select>
    </div>

    <label class="buscador__check">
      <input id="solo-disponibles" v-model="soloDisponibles" type="checkbox" />
      Solo con entradas
    </label>
  </div>
</template>
