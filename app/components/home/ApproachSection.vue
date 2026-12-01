<script setup lang="ts">
import { Camera, Heart, Sparkles } from '@lucide/vue'
import type { ImageAsset } from '~/types/service'

const image: ImageAsset = {
  src: '/images/pages/home/sections/momento-approach.webp',
  alt: 'Фотоаппарат и напечатанные семейные фотографии',
  width: 1536,
  height: 1024,
}

const principles = [
  { label: 'Индивидуальный подход', icon: Heart },
  { label: 'Внимание к деталям', icon: Sparkles },
  { label: 'Воспоминания на годы', icon: Camera },
]
</script>

<template>
  <section id="benefits" class="home-approach container-page" aria-labelledby="approach-title">
    <div class="home-approach__copy">
      <p class="eyebrow text-accent">Подход MOMENTO</p>
      <h2 id="approach-title" class="font-display text-h2">
        Внимание к каждому <em class="text-accent">моменту</em>
      </h2>
      <p class="max-w-lg text-text-secondary">
        Снимаем живые эмоции и бережно оформляем фотографии, чтобы к важным моментам можно было возвращаться.
      </p>
      <ul class="home-principles" role="list">
        <li v-for="principle in principles" :key="principle.label">
          <component :is="principle.icon" class="size-6 text-accent" :stroke-width="1.5" aria-hidden="true" />
          {{ principle.label }}
        </li>
      </ul>
    </div>
    <PhotoFrame class="home-approach__image" :image="image" sizes="400px sm:700px md:350px lg:480px xl:610px xxl:700px" />
  </section>
</template>
