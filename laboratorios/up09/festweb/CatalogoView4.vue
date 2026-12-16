<script setup lang="ts">
import { storeToRefs } from "pinia";
import { computed, ref } from "vue";

import BuscadorEventos from "../components/BuscadorEventos.vue";
import EstadoCarga from "../components/EstadoCarga.vue";
import EventoCard from "../components/EventoCard.vue";
import { useCatalogoStore } from "../stores/catalogo";
import { useFavoritosStore } from "../stores/favoritos";
import { filtrarEventos, obtenerCategorias, ordenarEventos } from "../utils/colecciones";
import { filtrarPorConsulta, interpretarBusqueda } from "../utils/consulta";

const catalogo = useCatalogoStore();
const favoritos = useFavoritosStore();
const { eventos, estado, mensaje } = storeToRefs(catalogo);

const busqueda = ref("");
const categoriaElegida = ref("");
const orden = ref("fecha");
const soloDisponibles = ref(false);
const consulta = computed(() => interpretarBusqueda(busqueda.value));
const eventosVisibles = computed(() => ordenarEventos(filtrarPorConsulta(filtrarEventos(eventos.value, { texto: consulta.value.texto, categoria: categoriaElegida.value, soloDisponibles: soloDisponibles.value }), consulta.value), orden.value));
</script>

<template>
  <section class="seccion-eventos">
    <h1>Próximos eventos</h1>
    <EstadoCarga v-if="estado !== 'listo'" :estado="estado" :mensaje="mensaje" @reintentar="catalogo.cargar" @cancelar="catalogo.cancelar" />
    <template v-else>
      <BuscadorEventos v-model:texto="busqueda" v-model:categoria="categoriaElegida" v-model:orden="orden" v-model:solo-disponibles="soloDisponibles" :categorias="obtenerCategorias(eventos)" />
      <div id="catalogo" class="catalogo">
        <EventoCard v-for="evento in eventosVisibles" :key="evento.id" :evento="evento" :resenas="catalogo.resenasDe(evento.id)" :es-favorito="favoritos.esFavorito(evento.id)" @favorito="favoritos.alternar" />
      </div>
    </template>
  </section>
</template>
