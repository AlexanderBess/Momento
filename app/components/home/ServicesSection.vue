<script setup lang="ts">
import { worlds } from '~/config/homeWorlds'
</script>

<template>
  <section id="services" class="worlds home-container" aria-labelledby="services-title">
    <h2 id="services-title" class="font-display">Наши направления</h2>
    <ul class="worlds__grid" role="list">
      <li v-for="world in worlds" :key="world.service.slug">
        <ServiceCard :world="world" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.worlds {
  padding-block: clamp(1.25rem, 3vw, 3rem) clamp(1.9rem, 3.5vw, 3.75rem);
}

.worlds h2 {
  margin-bottom: clamp(1.3rem, 2.6vw, 2.5rem);
  text-align: center;
  font-size: clamp(2rem, 4.25vw, 4rem);
  line-height: 1.08;
  letter-spacing: -.045em;
}

.worlds__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(1rem, 1.5vw, 1.5rem);
}

@media (max-width: 57.99rem) {
  .worlds__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(.625rem, 2vw, 1rem);
  }
}
</style>
