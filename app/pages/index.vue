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
    <svg class="home-canvas__curves" viewBox="0 0 1440 2400" preserveAspectRatio="none" aria-hidden="true">
      <path d="M-80 1015 C220 1145 423 1119 708 1082 S1226 1028 1500 1188" />
      <path d="M-80 1034 C236 1153 434 1145 746 1096 S1254 1050 1500 1211" />
      <path d="M-80 1982 C210 1878 449 1944 721 2000 S1193 2133 1500 1966" />
    </svg>
    <HomeHeroSection />
    <ServicesSection />
    <ApproachSection />
    <OccasionsSection />
    <HomeFinalCTA />
  </div>
</template>

<style src="~/assets/css/home.css"></style>
