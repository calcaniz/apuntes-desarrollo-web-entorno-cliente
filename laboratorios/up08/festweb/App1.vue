<script setup lang="ts">
import { computed, onMounted, ref } from "vue";

import BuscadorEventos from "./components/BuscadorEventos.vue";
import EstadoCarga from "./components/EstadoCarga.vue";
import EventoCard from "./components/EventoCard.vue";
import PanelPrograma from "./components/PanelPrograma.vue";

const { datos, estado, mensaje, cargar, cancelar } = usePeticion(cargarCatalogo);
onMounted(cargar);

const eventos = computed(() => datos.value?.eventos ?? []);
const busqueda = ref("");
const categoriaElegida = ref("");
const orden = ref("fecha");
const soloDisponibles = ref(false);
const categorias = computed(() => obtenerCategorias(eventos.value));
const eventosVisibles = computed(() => ordenarEventos(filtrarEventos(eventos.value, { texto: busqueda.value, categoria: categoriaElegida.value, soloDisponibles: soloDisponibles.value }), orden.value));
const conPrograma = ref(null);
</script>

<template>
  <section class="seccion-eventos">
    <h1>Próximos eventos</h1>
    <EstadoCarga v-if="estado !== 'listo'" :estado="estado" :mensaje="mensaje" @reintentar="cargar" @cancelar="cancelar" />
    <template v-else>
      <BuscadorEventos v-model:texto="busqueda" v-model:categoria="categoriaElegida" v-model:orden="orden" v-model:solo-disponibles="soloDisponibles" :categorias="categorias" />
      <PanelPrograma v-if="conPrograma" :evento="conPrograma" @cerrar="conPrograma = null" />
      <div id="catalogo" class="catalogo">
        <EventoCard v-for="evento in eventosVisibles" :key="evento.id" :evento="evento" @programa="conPrograma = evento" />
      </div>
    </template>
  </section>
</template>
