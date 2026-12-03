<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { primaryCta } from '~/config/navigation'
</script>

<template>
  <section class="container-page" aria-labelledby="cta-title">
    <div class="home-inquiry">
      <NuxtImg
        class="home-inquiry__ribbon"
        src="/images/pages/home/decor/lilac-ribbon.webp"
        alt=""
        width="1536"
        height="1024"
        sizes="160px md:320px xl:440px"
        format="webp"
        loading="lazy"
        decoding="async"
      />
      <BrandMark class="size-8 text-accent" />
      <h2 id="cta-title" class="font-display text-h2">Давайте создадим <em class="text-accent">вашу историю</em> вместе</h2>
      <BaseButton :to="primaryCta.to">
        {{ primaryCta.label }}
        <template #icon><ArrowRight class="size-4" /></template>
      </BaseButton>
    </div>
  </section>
</template>
