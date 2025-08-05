<template>
  <header>
    <h1>Minha SPA de Filmes</h1>
    <nav>
      <router-link to="/">Início</router-link>
      <router-link to="/movies">Filmes</router-link>
    </nav>
  </header>
  <main>
    <router-view />
  </main>
</template>
