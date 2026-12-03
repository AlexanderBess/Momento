<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { findService } from '~/config/services'

const service = findService('personal-adventures')
</script>

<template>
  <section class="home-games" data-service="games" aria-labelledby="games-title">
    <div class="home-games__inner container-page">
      <div class="home-editorial-copy">
        <p class="eyebrow text-accent">Персональные игры</p>
        <h2 id="games-title" class="font-display text-h2">
          Подарите игру, где герой — <em class="text-accent">ваш близкий.</em>
        </h2>
        <p class="max-w-lg text-text-secondary">
          Персональная браузерная игра строится вокруг истории вашего близкого. Имена, общие воспоминания и знакомые детали
          становятся частью сюжета. Игру можно открыть по ссылке прямо в браузере.
        </p>
        <BaseButton v-if="service?.availability === 'available'" :to="service.href" size="lg">
          Подробнее об играх
          <template #icon><ArrowRight class="size-4" /></template>
        </BaseButton>
        <p v-else class="home-games__status text-sm font-semibold">В разработке</p>
      </div>
      <figure class="home-games__art">
        <NuxtImg
          class="home-games__image home-editorial-image"
          src="/images/pages/home/sections/personal-games.webp"
          alt="Герой и сказочный пейзаж в окне браузера"
          width="1536"
          height="1024"
          sizes="400px sm:700px md:360px lg:500px xl:640px xxl:760px"
          format="webp"
          loading="lazy"
          decoding="async"
        />
        <figcaption class="text-xs text-muted">Иллюстрация игрового мира</figcaption>
      </figure>
    </div>
  </section>
</template>
