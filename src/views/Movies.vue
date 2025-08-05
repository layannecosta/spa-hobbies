<template>
  <div>
    <h2>Catálogo de Filmes</h2>
    <div class="movie-list">
      <div v-for="movie in movies" :key="movie.id" class="movie-card">
        <h3>{{ movie.title }}</h3>
        <p>Ano: {{ movie.year }}</p>
        <router-link :to="{ name: 'movie-detail', params: { id: movie.id } }">
          Ver detalhes
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const movies = ref([])

onMounted(() => {
  fetch('/src/assets/movies.json')
    .then(response => response.json())
    .then(data => {
      movies.value = data.movies
    })
    .catch(error => {
      console.error('Erro ao buscar os filmes:', error)
    })
})
</script>
