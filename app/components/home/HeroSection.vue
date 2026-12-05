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
    <div class="home-hero__signature" aria-hidden="true">
      <svg class="home-hero__curves" viewBox="0 0 1440 330" preserveAspectRatio="none">
        <path d="M-40 200 C190 253 301 309 562 291 S1029 191 1480 232" />
        <path d="M-40 218 C183 266 348 327 612 295 S1057 203 1480 248" />
      </svg>
      <BrandMark class="home-hero__star home-hero__star--upper" />
      <BrandMark class="home-hero__star home-hero__star--lower" />
    </div>
    <img
      class="home-hero__foreground"
      src="/images/pages/home/hero/signature-foreground.webp"
      width="2048" height="682" alt="" aria-hidden="true" decoding="async"
    >
  </section>
</template>
