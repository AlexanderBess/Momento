<script setup lang="ts">
import { MapPin } from '@lucide/vue'
import { brand } from '~/config/brand'
import { primaryCta } from '~/config/navigation'
</script>

<template>
  <section class="container-page" aria-labelledby="cta-title">
    <div class="home-inquiry">
      <svg class="size-8 text-accent" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M24 0 28 15 40 8 33 20 48 24 33 28 40 40 28 33 24 48 20 33 8 40 15 28 0 24 15 20 8 8 20 15Z" />
      </svg>
      <h2 id="cta-title" class="font-display text-h2">У каждого момента <em class="text-accent">своя история</em></h2>
      <p class="text-lead text-text-secondary">Давайте создадим вашу вместе</p>
      <BaseButton :to="primaryCta.to">{{ primaryCta.label }}</BaseButton>
      <p class="flex items-center gap-2 text-sm text-text-secondary">
        <MapPin class="size-4 text-accent" :stroke-width="1.75" aria-hidden="true" />
        {{ brand.region }}
      </p>
    </div>
  </section>
</template>
