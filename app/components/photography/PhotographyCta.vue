<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
</script>

<template>
  <section id="photography-cta" class="bg-surface pb-12 md:pb-16" aria-labelledby="photo-cta-title">
    <div class="container-page">
      <div class="grid justify-items-center gap-6 rounded-card bg-service-bg px-6 py-12 text-center md:py-16">
        <BrandMark class="size-8 text-accent" />
        <h2 id="photo-cta-title" class="font-display text-h2">
          Давайте обсудим <em class="text-service-accent">вашу съёмку</em>
        </h2>
        <BaseButton to="#pricing" size="lg">
          Выбрать тариф
          <template #icon><ArrowRight class="size-4" /></template>
        </BaseButton>
      </div>
    </div>
  </section>
</template>
