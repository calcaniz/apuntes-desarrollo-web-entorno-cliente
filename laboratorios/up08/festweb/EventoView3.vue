<script setup lang="ts">
import { storeToRefs } from "pinia";
import { computed, ref } from "vue";

import EstadoCarga from "../components/EstadoCarga.vue";
import PanelPrograma from "../components/PanelPrograma.vue";
import { useCatalogoStore } from "../stores/catalogo";
import { useFavoritosStore } from "../stores/favoritos";
import NoEncontradaView from "./NoEncontradaView.vue";

const props = defineProps<{ id: number }>();

const catalogo = useCatalogoStore();
const favoritos = useFavoritosStore();
const { estado, mensaje } = storeToRefs(catalogo);
const evento = computed(() => catalogo.buscarEvento(props.id));
const conPrograma = ref(false);
const aviso = ref("");

async function borrar(id: number): Promise<void> {
  aviso.value = "";
  try {
    await catalogo.borrarResena(id);
  } catch (error) {
    aviso.value = `No se ha podido borrar la reseña. ${mensajeDeError(error)}`;
  }
}
</script>

<template>
  <EstadoCarga v-if="estado !== 'listo'" :estado="estado" :mensaje="mensaje" @reintentar="catalogo.cargar" @cancelar="catalogo.cancelar" />
  <NoEncontradaView v-else-if="evento === undefined" />
  <section v-else class="seccion-eventos ficha">
    <p><RouterLink :to="{ name: 'catalogo' }">← Volver al catálogo</RouterLink></p>
    <h1>{{ evento.nombre }}</h1>
    <p>{{ formatearFecha(evento.fecha) }} · {{ evento.localidad }} · {{ textoDisponibilidad(evento) }}</p>
    <img class="ficha__cartel" :src="evento.imagen" :alt="evento.textoAlternativo" />
    <button class="boton-consulta" type="button" :aria-pressed="favoritos.esFavorito(evento.id)" @click="favoritos.alternar(evento.id)">{{ favoritos.esFavorito(evento.id) ? "★ En favoritos" : "☆ Favorito" }}</button>
    <button class="boton-consulta" type="button" @click="conPrograma = true">Programa</button>
    <PanelPrograma v-if="conPrograma" :evento="evento" @cerrar="conPrograma = false" />
    <h2>Reseñas</h2>
    <p role="alert">{{ aviso }}</p>
    <ul id="resenas">
      <li v-for="resena in catalogo.resenasDe(evento.id)" :key="resena.id">{{ resena.autor }}: {{ resena.comentario }} <button class="boton-consulta" type="button" @click="borrar(resena.id)">Borrar</button></li>
    </ul>
  </section>
</template>
