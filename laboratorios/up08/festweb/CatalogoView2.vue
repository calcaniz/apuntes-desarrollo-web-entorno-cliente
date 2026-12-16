<script setup lang="ts">
import { computed, onMounted, ref } from "vue";

import BuscadorEventos from "../components/BuscadorEventos.vue";
import EstadoCarga from "../components/EstadoCarga.vue";
import EventoCard from "../components/EventoCard.vue";

const { datos, estado, mensaje, cargar, cancelar } = usePeticion(cargarCatalogo);
onMounted(cargar);

const eventos = computed(() => datos.value?.eventos ?? []);
const resenas = computed(() => datos.value?.resenas ?? []);
const busqueda = ref("");
const categoriaElegida = ref("");
const orden = ref("fecha");
const soloDisponibles = ref(false);
const eventosVisibles = computed(() => ordenarEventos(filtrarEventos(eventos.value, { texto: busqueda.value, categoria: categoriaElegida.value, soloDisponibles: soloDisponibles.value }), orden.value));
const favoritos = ref(recuperarFavoritos());
function cambiarFavorito(id: number): void {
  favoritos.value = alternarFavorito(favoritos.value, id);
  guardarFavoritos(favoritos.value);
}
</script>

<template>
  <section class="seccion-eventos">
    <h1>Próximos eventos</h1>
    <EstadoCarga v-if="estado !== 'listo'" :estado="estado" :mensaje="mensaje" @reintentar="cargar" @cancelar="cancelar" />
    <template v-else>
      <BuscadorEventos v-model:texto="busqueda" v-model:categoria="categoriaElegida" v-model:orden="orden" v-model:solo-disponibles="soloDisponibles" :categorias="obtenerCategorias(eventos)" />
      <div id="catalogo" class="catalogo">
        <EventoCard v-for="evento in eventosVisibles" :key="evento.id" :evento="evento" :resenas="resenas.filter((r) => r.eventoId === evento.id)" :es-favorito="favoritos.includes(evento.id)" @favorito="cambiarFavorito" />
      </div>
    </template>
  </section>
</template>
