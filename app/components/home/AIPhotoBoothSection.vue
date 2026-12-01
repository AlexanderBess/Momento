<script setup lang="ts">
import type { ImageAsset } from '~/types/service'

const image: ImageAsset = {
  src: '/images/pages/home/sections/ai-photobooth-feature.webp',
  alt: 'Фотобудка и примеры напечатанных AI-портретов',
  width: 1536,
  height: 1024,
}
</script>

<template>
  <section id="booth" class="container-page" aria-labelledby="booth-title">
    <div class="home-feature home-feature--booth">
      <div class="home-feature__copy">
        <p class="eyebrow">AI-фотобудка</p>
        <h2 id="booth-title" class="font-display text-h2">Новый взгляд на ваши фото</h2>
        <p>Фотобудка превращает снимки гостей в портреты в новых образах с помощью искусственного интеллекта.</p>
        <BaseButton to="/services/booth" class="ring-1 ring-white/65 ring-inset">
          Подробнее <span class="sr-only">об AI-фотобудке</span>
        </BaseButton>
      </div>
      <PhotoFrame
        class="home-feature__image"
        :image="image"
        ratio="var(--home-feature-ratio, 3 / 2)"
        :rounded="false"
        sizes="400px sm:700px lg:600px xl:760px xxl:870px"
      />
    </div>
  </section>
</template>
