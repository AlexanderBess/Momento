<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'

function focusOccasions() {
  document.querySelector<HTMLElement>('#occasions h2')?.focus({ preventScroll: true })
}
</script>

<template>
  <section class="home-hero" aria-labelledby="hero-title">
    <div class="home-hero__inner home-container">
      <div class="home-hero__copy">
        <p class="home-hero__eyebrow" lang="en">The Art of Moments</p>
        <h1 id="hero-title">Для моментов, <em>которые важны.</em></h1>
        <p class="home-hero__intro">От живых эмоций до воспоминаний, которые можно держать в руках.</p>
        <a class="home-action" href="#occasions" @click="focusOccasions">
          Найти свою идею <ArrowRight aria-hidden="true" />
        </a>
      </div>
    </div>
    <picture class="home-hero__picture">
      <source media="(min-width: 768px)" srcset="/images/pages/home/hero/signature-desktop.webp" width="1672" height="941">
      <img
        src="/images/pages/home/hero/signature-mobile.webp"
        width="1122" height="1402"
        alt="Девушка в тёплом солнечном свете, рядом с ней фотокнига в сливовой обложке."
        fetchpriority="high" loading="eager"
      >
    </picture>
    <img
      class="home-hero__foreground"
      src="/images/pages/home/hero/signature-foreground.webp"
      width="2048" height="682" alt="" aria-hidden="true" decoding="async"
    >
  </section>
</template>
