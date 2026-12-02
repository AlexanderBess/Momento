<script setup lang="ts">
import { brand } from '~/config/brand'

useSeoMeta({
  title: 'О нас',
  description: brand.description,
  ogTitle: `О нас — ${brand.name}`,
  ogDescription: brand.description,
  ogType: 'website',
  ogLocale: 'ru_RU',
})
</script>

<template>
  <div>
    <AboutHeroSection />
    <OurStorySection />
    <OurApproachSection />
    <FinalCtaSection />
  </div>
</template>
