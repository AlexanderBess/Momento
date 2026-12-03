<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { photographyDirections } from '~/lib/selection'

const { selectDirection } = usePhotographyOrder()

const locations = [
  { id: 'studio', title: 'В студии', description: 'Интерьер или нейтральный фон. Условия аренды обсуждаем при выборе студии.' },
  { id: 'outdoor', title: 'На улице', description: 'Городская прогулка или съёмка на природе. Место подбираем под вашу идею.' },
]
const projects = [
  { id: 'custom-projects', title: 'Индивидуальные проекты', description: 'Обсудим задачу, концепцию и место съёмки.', to: '#custom-request' },
  { id: 'school', title: 'Школьная съёмка', description: 'Портреты, общие фотографии класса и кадры для выпускного альбома.', to: '#school-example' },
]

const examplesImage = {
  src: '/images/pages/home/sections/momento-memories.webp',
  alt: 'Коллаж из семейных фотографий, портрета пары и кадров с праздника',
  width: 1536,
  height: 1024,
}

const schoolImage = {
  src: '/images/pages/home/sections/graduation-memories.webp',
  alt: 'Развороты выпускных альбомов с портретами и общим снимком класса',
  width: 1536,
  height: 1024,
}
</script>

<template>
  <section id="formats" class="section-y bg-surface" aria-labelledby="formats-title">
    <div class="container-page">
      <SectionHeading title="Форматы съёмки" heading-id="formats-title" />
      <div class="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-6">
        <div class="flex flex-col">
          <h3 class="mb-4 text-sm font-semibold text-service-accent">Место съёмки</h3>
          <ul class="grid flex-1 gap-3 sm:grid-cols-2">
            <li v-for="format in locations" :id="format.id" :key="format.id">
              <NuxtLink
                to="#pricing"
                class="group flex h-full flex-col gap-3 rounded-card border border-border bg-service-bg p-5 motion-safe:transition-colors hover:border-service-accent"
              >
                <h4 class="font-display text-h3">{{ format.title }}</h4>
                <p class="text-sm text-muted">{{ format.description }}</p>
                <span class="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-accent group-hover:underline">
                  Смотреть тарифы <ArrowRight class="size-4" aria-hidden="true" />
                </span>
              </NuxtLink>
            </li>
          </ul>
        </div>
        <div class="flex flex-col">
          <h3 class="mb-4 text-sm font-semibold text-service-accent">Проекты</h3>
          <ul class="grid flex-1 gap-3 sm:grid-cols-2">
            <li v-for="format in projects" :id="format.id" :key="format.id">
              <NuxtLink
                :to="format.to"
                class="group flex h-full flex-col gap-3 rounded-card border border-border bg-service-bg p-5 motion-safe:transition-colors hover:border-service-accent"
              >
                <h4 class="font-display text-h3">{{ format.title }}</h4>
                <p class="text-sm text-muted">{{ format.description }}</p>
                <span class="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-accent group-hover:underline">
                  {{ format.id === 'school' ? 'Подробнее о съёмке' : 'Условия и заявка' }}
                  <ArrowRight class="size-4" aria-hidden="true" />
                </span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section id="examples" class="section-y bg-service-bg" aria-labelledby="examples-title">
    <div class="container-page">
      <SectionHeading title="Виды съёмки и примеры" heading-id="examples-title" />
      <div class="mt-8 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <figure class="lg:col-span-7">
          <PhotoFrame :image="examplesImage" sizes="360px sm:710px lg:760px" />
          <figcaption class="mt-3 text-sm text-service-accent">Иллюстрация · семейная съёмка, история пары и праздник</figcaption>
        </figure>

        <div class="lg:col-span-5">
          <h3 class="font-display text-h3">Что снимаем</h3>
          <ul class="mt-4 divide-y divide-service-accent/25 border-y border-service-accent/25">
            <li v-for="direction in photographyDirections" :key="direction.id">
              <NuxtLink
                to="#pricing"
                class="group flex min-h-11 items-center justify-between gap-4 py-3 text-sm font-semibold text-accent hover:underline"
                @click="selectDirection(direction.id)"
              >
                {{ direction.title }}
                <ArrowRight class="size-4 shrink-0" aria-hidden="true" />
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <article id="school-example" class="mt-12 grid items-center gap-8 border-t border-service-accent/25 pt-10 lg:grid-cols-12 lg:gap-12" aria-labelledby="school-example-title">
        <div class="lg:col-span-5">
          <h3 id="school-example-title" class="font-display text-h3">Фотографии для класса</h3>
          <p class="mt-3 max-w-sm text-muted">
            При обсуждении школьной съёмки укажите класс, число участников и нужны ли кадры для выпускного альбома.
          </p>
          <BaseButton to="#custom-request" variant="text" class="mt-3">Обсудить школьную съёмку</BaseButton>
        </div>
        <figure class="lg:col-span-7">
          <PhotoFrame :image="schoolImage" sizes="360px sm:710px lg:760px" class="bg-service-surface p-3 sm:p-5" />
          <figcaption class="mt-3 text-sm text-service-accent">Иллюстрация · школьные портреты и общие кадры в альбоме</figcaption>
        </figure>
      </article>
    </div>
  </section>
</template>
