<script setup>
import MedicamentList from './components/MedicamentList.vue';
</script>

<template>
  <div class="app">
    <h1>Ma Pharmacie</h1>
    <MedicamentList />
  </div>
</template>

<style scoped>
.app {
  width: 95%;
  max-width: 1200px;
  margin: 20px auto;
  padding: 25px;
  font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
  background: #f4f8f6;
  border-radius: 12px;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
  box-sizing: border-box;
}

h1 {
  text-align: center;
  margin-bottom: 25px;
  color: #1f3b2d;
  font-weight: 700;
  letter-spacing: 1px;
  font-size: clamp(2rem, 6vw, 4rem);
}
</style>
