<script setup lang="ts">
import { storeToRefs } from "pinia";
import { computed, ref, useTemplateRef } from "vue";

import EstadoCarga from "../components/EstadoCarga.vue";
import PanelPrograma from "../components/PanelPrograma.vue";
import { useCatalogoStore } from "../stores/catalogo";
import NoEncontradaView from "./NoEncontradaView.vue";

const props = defineProps<{ id: number }>();

const catalogo = useCatalogoStore();
const { estado, mensaje } = storeToRefs(catalogo);
const evento = computed(() => catalogo.buscarEvento(props.id));
const conPrograma = ref(false);
const dialogo = useTemplateRef<HTMLDialogElement>("dialogo");

function verPrograma(visible: boolean): void {
  conTransicion(() => {
    conPrograma.value = visible;
  });
}

function abrirResenas(): void {
  activarCierreExterno(dialogo.value);
  dialogo.value.showModal();
}
</script>

<template>
  <EstadoCarga v-if="estado !== 'listo'" :estado="estado" :mensaje="mensaje" @reintentar="catalogo.cargar" @cancelar="catalogo.cancelar" />
  <NoEncontradaView v-else-if="evento === undefined" />
  <section v-else class="seccion-eventos ficha">
    <p><RouterLink :to="{ name: 'catalogo' }">← Volver al catálogo</RouterLink></p>
    <h1>{{ evento.nombre }}</h1>
    <p>{{ formatearFecha(evento.fecha) }} · {{ evento.localidad }} · {{ textoDisponibilidad(evento) }}</p>
    <button class="boton-consulta" type="button" @click="verPrograma(true)">Programa</button>
    <button class="boton-consulta" type="button" @click="abrirResenas">Reseñas</button>
    <PanelPrograma v-if="conPrograma" :evento="evento" @cerrar="verPrograma(false)" />
    <img class="ficha__cartel" :src="evento.imagen" :alt="evento.textoAlternativo" />
    <dialog ref="dialogo" aria-labelledby="titulo-resenas">
      <h2 id="titulo-resenas">Reseñas de {{ evento.nombre }}</h2>
      <p v-if="catalogo.resenasDe(evento.id).length === 0">Sin reseñas.</p>
      <p v-for="resena in catalogo.resenasDe(evento.id)" :key="resena.id">{{ resena.autor }}: {{ resena.comentario }}</p>
      <button class="boton-consulta" type="button" @click="dialogo?.close()">Cerrar</button>
    </dialog>
  </section>
</template>
