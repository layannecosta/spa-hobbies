<template>
  <div v-if="movie" class="movie-detail">
    <h2>{{ movie.title }}</h2>
    <p><strong>Diretor:</strong> {{ movie.director }}</p>
    <p><strong>Ano:</strong> {{ movie.year }}</p>
    <p><strong>Gênero:</strong> {{ movie.genre }}</p>
    <p><strong>Sinopse:</strong> {{ movie.synopsis }}</p>
    <router-link to="/movies">Voltar para a lista</router-link>
  </div>
  <div v-else class="not-found">
    <h3>Filme não encontrado.</h3>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  id: {
    type: String,
    required: true
  }
})

const movie = ref(null)
const router = useRouter()

onMounted(() => {
  fetch('/src/assets/movies.json')
    .then(response => response.json())
    .then(data => {
      const foundMovie = data.movies.find(m => m.id == props.id) // Comparação solta, pois o parâmetro da rota é uma string
      if (foundMovie) {
        movie.value = foundMovie
      } else {
        // Redireciona para 404 se o filme não for encontrado
        router.push({ name: 'not-found' })
      }
    })
    .catch(error => {
      console.error('Erro ao buscar o filme:', error)
      router.push({ name: 'not-found' })
    })
})
</script>
