<script setup lang="ts">
import { Pause, Play } from '@lucide/vue'
import LivingCanvasWave from '~/components/decor/LivingCanvasWave.vue'
import HomeHeroSection from '~/components/home/HeroSection.vue'
import HomeFinalCTA from '~/components/home/FinalCTASection.vue'
import { useLivingFlow } from '~/composables/useLivingFlow'
import { brand } from '~/config/brand'

useSeoMeta({
  description: brand.description,
  ogTitle: `${brand.name} — ${brand.tagline}`,
  ogDescription: brand.description,
  ogType: 'website',
  ogLocale: 'ru_RU',
})

const canvas = useTemplateRef('canvas')
const flow = useLivingFlow()
const { available, paused } = flow
let observer: IntersectionObserver | undefined

onMounted(() => {
  if (typeof window.matchMedia !== 'function'
    || !window.matchMedia('(min-width: 768px) and (hover: hover) and (prefers-reduced-motion: no-preference)').matches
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
    <div class="home-flow-start">
      <LivingCanvasWave :variant="0" :flow="flow" />
      <button
        v-if="available" type="button" class="home-flow-control"
        :title="paused ? 'Включить анимацию' : 'Приостановить анимацию'"
        :aria-label="paused ? 'Включить анимацию' : 'Приостановить анимацию'"
        @click="paused = !paused"
      >
        <Play v-if="paused" aria-hidden="true" />
        <Pause v-else aria-hidden="true" />
      </button>
    </div>
    <ServicesSection />
    <LivingCanvasWave :variant="1" :flow="flow" />
    <ApproachSection />
    <LivingCanvasWave :variant="2" :flow="flow" />
    <OccasionsSection />
    <LivingCanvasWave :variant="3" :flow="flow" />
    <HomeFinalCTA />
  </div>
</template>

<style src="~/assets/css/home.css"></style>
