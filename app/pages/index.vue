<script setup lang="ts">
import HomeHeroSection from '~/components/home/HeroSection.vue'
import HomeFinalCTA from '~/components/home/FinalCTASection.vue'
import { brand } from '~/config/brand'

useSeoMeta({
  description: brand.description,
  ogTitle: `${brand.name} — ${brand.tagline}`,
  ogDescription: brand.description,
  ogType: 'website',
  ogLocale: 'ru_RU',
})

const canvas = useTemplateRef('canvas')
let observer: IntersectionObserver | undefined

onMounted(() => {
  if (!window.matchMedia('(min-width: 768px) and (hover: hover) and (prefers-reduced-motion: no-preference)').matches
    || !('IntersectionObserver' in window)) return
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('editorial-reveal')
      observer?.unobserve(entry.target)
    }
  })
  canvas.value?.querySelectorAll('[data-editorial-reveal]').forEach(node => observer?.observe(node))
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div ref="canvas" class="home-page">
    <HomeHeroSection />
    <ServicesSection />
    <ApproachSection />
    <OccasionsSection />
    <HomeFinalCTA />
  </div>
</template>

<style src="~/assets/css/home.css"></style>
