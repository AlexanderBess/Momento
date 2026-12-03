<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
</script>

<template>
  <section class="home-story" data-service="photobooks" aria-labelledby="graduation-title">
    <div class="home-editorial-copy">
      <p class="eyebrow text-accent">Выпускные альбомы</p>
      <h2 id="graduation-title" class="font-display text-h2">
        Истории, с которых всё <em class="text-accent">начинается</em>
      </h2>
      <p class="max-w-lg text-text-secondary">
        Выпускные альбомы для школ и детских садов с портретами детей и общими фотографиями.
      </p>
      <NuxtLink to="/services/photobooks/graduation" class="home-text-link">
        О выпускных альбомах <ArrowUpRight class="size-4 shrink-0" aria-hidden="true" />
      </NuxtLink>
    </div>
    <figure class="home-story__art">
      <NuxtImg
        src="/images/pages/home/sections/graduation-memories.webp"
        alt="Раскрытые выпускные альбомы с портретами и общими фотографиями"
        width="1536"
        height="1024"
        sizes="360px sm:384px md:288px xl:280px xxl:320px"
        format="webp"
        loading="lazy"
        decoding="async"
      />
    </figure>
  </section>
</template>
