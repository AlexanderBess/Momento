<script setup lang="ts">
import type { ImageAsset } from '~/types/service'

const image: ImageAsset = {
  src: '/images/pages/home/sections/graduation-albums.webp',
  alt: 'Открытые выпускные альбомы для школы и детского сада',
  width: 1536,
  height: 1024,
}
</script>

<template>
  <section class="container-page" aria-labelledby="graduation-title">
    <div class="home-feature home-feature--graduation">
      <div class="home-feature__copy">
        <p class="eyebrow text-photobooks-deep">Выпускные альбомы</p>
        <h2 id="graduation-title" class="font-display text-h2">
          Истории, с которых всё <em class="text-photobooks-deep">начинается</em>
        </h2>
        <p class="text-text-secondary">Выпускные альбомы для школ и детских садов с портретами детей и общими фотографиями.</p>
        <BaseButton to="/services/photobooks">Подробнее <span class="sr-only">о выпускных альбомах</span></BaseButton>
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
