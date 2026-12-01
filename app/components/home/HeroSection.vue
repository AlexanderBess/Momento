<script setup lang="ts">
import { MapPin } from '@lucide/vue'
import { brand } from '~/config/brand'
import type { ImageAsset } from '~/types/service'

const prints = [
  {
    name: 'birthday',
    image: { src: '/images/pages/home/hero/birthday.webp', alt: 'Семейный праздник с именинницей и тортом', width: 1535, height: 1025 },
    sizes: '220px sm:340px lg:380px xl:440px xxl:520px',
    priority: true,
  },
  {
    name: 'graduation',
    image: { src: '/images/pages/home/hero/graduation.webp', alt: 'Выпускники на улице', width: 1535, height: 1025 },
    sizes: '125px sm:200px lg:240px xl:300px',
    priority: false,
  },
  {
    name: 'corporate',
    image: { src: '/images/pages/home/hero/corporate.webp', alt: 'Гости за столом на корпоративном мероприятии', width: 1199, height: 1312 },
    sizes: '125px sm:200px lg:240px xl:300px',
    priority: false,
  },
] satisfies { name: string; image: ImageAsset; sizes: string; priority: boolean }[]
</script>

<template>
  <section class="home-hero container-page" aria-labelledby="hero-title">
    <div class="home-hero__copy">
      <p class="eyebrow text-accent">Фотоуслуги для ваших событий</p>
      <h1 id="hero-title" class="home-hero__title font-display">
        Сохраняем<br> ваши главные <em class="text-accent">моменты</em>
      </h1>
      <p class="max-w-md text-lead text-text-secondary">
        Фотосъёмка, AI-фотобудка и фотокниги для частных и корпоративных событий.
      </p>
      <BaseButton to="/#services" size="lg">Выбрать услуги</BaseButton>
      <p class="flex items-center gap-2 text-sm text-muted">
        <MapPin class="size-4 shrink-0 text-accent" :stroke-width="1.75" aria-hidden="true" />
        {{ brand.region }}
      </p>
    </div>

    <figure class="home-hero__figure">
      <div class="home-hero__collage">
        <div
          v-for="print in prints"
          :key="print.name"
          class="home-print"
          :class="'home-print--' + print.name"
        >
          <PhotoFrame :image="print.image" ratio="fill" :rounded="false" :sizes="print.sizes" :priority="print.priority" />
        </div>
      </div>
      <figcaption class="home-caption">На странице использованы изображения, созданные ИИ</figcaption>
    </figure>
  </section>
</template>
