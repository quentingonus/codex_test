<script setup>
const { data } = await useFetch('/api/health');
</script>

<template>
  <main>
    <h1>Nuxt SSR fixture</h1>
    <p>{{ data?.message }}</p>
    <a href="/fixture.txt">Public asset</a>
  </main>
</template>
