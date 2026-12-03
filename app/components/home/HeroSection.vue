<script setup lang="ts">
import { ArrowRight, MapPin } from '@lucide/vue'
import { brand } from '~/config/brand'
</script>

<template>
  <section class="home-hero" aria-labelledby="hero-title">
    <div class="home-hero__inner container-page">
      <div class="home-hero__copy motion-safe:animate-hero-rise">
        <p class="eyebrow text-accent">{{ brand.positioning }}</p>
        <h1 id="hero-title" class="home-hero__title font-display">Подарите <em class="text-accent">особенное.</em></h1>
        <p class="home-hero__slogan text-lead text-text-secondary">{{ brand.tagline }}</p>
        <BaseButton to="/#services" size="lg">
          Выбрать подарок
          <template #icon><ArrowRight class="size-4" /></template>
        </BaseButton>
        <p class="flex items-center gap-2 text-sm text-muted">
          <MapPin class="size-4 shrink-0 text-accent" :stroke-width="1.75" aria-hidden="true" />
          {{ brand.region }}
        </p>
      </div>
    </div>

    <picture class="home-hero__picture">
      <source media="(min-width: 768px)" srcset="/images/pages/home/hero/hero-desktop.webp" width="1328" height="793">
      <img
        src="/images/pages/home/hero/hero-mobile.webp"
        width="1024"
        height="1536"
        alt="Раскрытая фотокнига, напечатанные снимки и подарок с сиреневой лентой"
        fetchpriority="high"
      >
    </picture>
  </section>
</template>
