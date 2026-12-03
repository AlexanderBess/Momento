<script setup lang="ts">
import { services } from '~/config/services'
import type { ServiceSlug, ServiceTheme } from '~/types/service'

const directionThemes: Partial<Record<ServiceSlug, ServiceTheme>> = {
  photography: 'photography',
  photobooks: 'photobooks',
  'photo-gifts': 'printing',
  'personal-adventures': 'games',
}

const directions = services.flatMap((service) => {
  const theme = directionThemes[service.slug]
  return theme ? [{ service, theme }] : []
})
</script>

<template>
  <section id="services" class="home-directions container-page" aria-labelledby="services-title">
    <div class="home-directions__intro">
      <p class="eyebrow text-accent">Подарки и впечатления</p>
      <h2 id="services-title" class="font-display text-h2">Выберите, что подарить</h2>
      <p class="text-text-secondary">От семейной съёмки до игры по истории близкого человека.</p>
    </div>
    <ul class="home-services" role="list">
      <li v-for="direction in directions" :key="direction.service.slug">
        <ServiceCard :service="direction.service" :theme="direction.theme" />
      </li>
    </ul>
  </section>
</template>
