<script setup lang="ts">
import type { ImageAsset, Service } from '~/types/service'

defineProps<{ service: Service; image: ImageAsset }>()
</script>

<template>
  <article class="home-service group" :data-home-service="service.slug">
    <PhotoFrame
      class="home-service__image"
      :image="image"
      ratio="4 / 3"
      :rounded="false"
      sizes="360px sm:440px md:260px lg:350px xl:430px xxl:464px"
    />
    <div class="home-service__copy">
      <h3 class="font-display text-h3">
        <NuxtLink :to="service.href" class="home-service__link">{{ service.title }}</NuxtLink>
      </h3>
      <p class="text-text-secondary">{{ service.summary }}</p>
    </div>
  </article>
</template>
