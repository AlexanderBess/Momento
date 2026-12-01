<script setup lang="ts">
import { publicServices, serviceCardImages } from '~/config/services'
</script>

<template>
  <section id="services" class="container-page" aria-labelledby="services-title">
    <h2 id="services-title" class="sr-only">Услуги</h2>
    <ul class="home-services" role="list">
      <li v-for="service in publicServices" :key="service.slug">
        <ServiceCard :service="service" :image="serviceCardImages[service.slug] ?? service.image" />
      </li>
    </ul>
  </section>
</template>
