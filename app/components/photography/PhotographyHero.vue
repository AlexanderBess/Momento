<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { photographyHero } from '~/config/photography'
import { serviceCardImages } from '~/config/services'

const hasPhoto = Boolean(photographyHero.image.src)
const image = hasPhoto ? photographyHero.image : (serviceCardImages.photography ?? photographyHero.image)
</script>

<template>
  <section
    id="photography-hero"
    class="clip-x -mt-(--header-height) bg-service-bg pt-(--header-height)"
    aria-labelledby="photo-hero-title"
  >
    <div class="container-page grid items-center gap-12 pt-10 pb-14 md:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
      <div class="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:pl-4">
        <h1 id="photo-hero-title" class="font-display text-display motion-safe:animate-hero-rise">
          Фотосессии
        </h1>
        <p class="mt-5 font-display text-h3 text-service-accent italic">Истории, которые остаются.</p>
        <p class="mt-5 max-w-lg text-lead text-muted">
          Снимаем в студии и на улице, работаем с индивидуальными проектами и школьными съёмками.
        </p>
        <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <BaseButton to="#formats" size="lg">
            Выбрать фотосессию
            <template #icon><ArrowRight class="size-4" /></template>
          </BaseButton>
          <BaseButton to="#pricing" variant="text">Смотреть тарифы</BaseButton>
        </div>
      </div>

      <figure class="mx-auto w-full max-w-[28rem] lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:max-w-none">
        <div class="relative isolate mx-3 lg:mx-5">
          <div class="absolute inset-x-0 top-3 bottom-0 -z-10 -rotate-3 rounded-card bg-service-surface" aria-hidden="true" />
          <PhotoFrame
            :image="image"
            :ratio="hasPhoto ? '4 / 5' : '1 / 1'"
            sizes="360px sm:450px lg:540px"
            class="relative -translate-y-2 shadow-[0_16px_32px_-22px_var(--color-service-accent)] lg:-translate-y-4"
            priority
          />
        </div>
        <figcaption class="mt-4 px-3 text-sm text-service-accent lg:px-5">
          {{ hasPhoto ? photographyHero.caption : 'Иллюстрация к услуге' }}
        </figcaption>
      </figure>
    </div>
  </section>
</template>
