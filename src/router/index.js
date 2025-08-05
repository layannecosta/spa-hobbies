import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Movies from '../views/Movies.vue'
import MovieDetail from '../views/MovieDetail.vue'
import NotFound from '../views/NotFound.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/movies',
      name: 'movies',
      component: Movies
    },
    {
      path: '/movies/:id(\\d+)', // Rota dinâmica que aceita apenas números
      name: 'movie-detail',
      component: MovieDetail,
      props: true // Passa os parâmetros da rota como props para o componente
    },
    {
      path: '/:pathMatch(.*)*', // Rota curinga para 404
      name: 'not-found',
      component: NotFound
    }
  ]
})

export default router
