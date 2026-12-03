<script setup lang="ts">
import { ArrowUpRight, CakeSlice, GraduationCap, Heart, PartyPopper, UsersRound } from '@lucide/vue'
import { findService } from '~/config/services'
import type { ServiceSlug } from '~/types/service'

interface Recommendation {
  service: ServiceSlug
  label?: string
  path?: string
}

const photo: Recommendation = { service: 'photography' }
const eventPhoto: Recommendation = { service: 'photography', label: 'Съёмка праздника', path: '#formats' }
const book: Recommendation = { service: 'photobooks', label: 'Персональная фотокнига', path: '/personal' }
const gift: Recommendation = { service: 'photo-gifts' }
const game: Recommendation = { service: 'personal-adventures' }

const occasions = [
  { id: 'birthday', label: 'День рождения', icon: CakeSlice, recommendations: [photo, book, game] },
  { id: 'anniversary', label: 'Юбилей', icon: PartyPopper, recommendations: [eventPhoto, book, gift] },
  {
    id: 'graduation',
    label: 'Выпускной',
    icon: GraduationCap,
    recommendations: [{ service: 'photobooks', label: 'Выпускные альбомы', path: '/graduation' }, eventPhoto],
  },
  { id: 'family', label: 'Семья', icon: UsersRound, recommendations: [photo, book, gift] },
  { id: 'wedding', label: 'Свадьба', icon: Heart, recommendations: [eventPhoto, book] },
] satisfies { id: string; label: string; icon: typeof CakeSlice; recommendations: Recommendation[] }[]

const availableOccasions = occasions.map(({ recommendations, ...occasion }) => ({
  ...occasion,
  recommendations: recommendations.flatMap((item) => {
    const service = findService(item.service)
    return service?.availability === 'available'
      ? [{ label: item.label ?? service.title, to: service.href + (item.path ?? '') }]
      : []
  }),
})).filter((occasion) => occasion.recommendations.length)
const selectedOccasion = ref(availableOccasions[0])
</script>

<template>
  <section v-if="selectedOccasion" class="home-occasions container-page" aria-labelledby="occasions-title">
    <h2 id="occasions-title" class="font-display text-h2">По какому поводу выбираете подарок?</h2>
    <div class="home-occasions__choices" role="group" aria-label="Выберите повод">
      <button
        v-for="occasion in availableOccasions"
        :key="occasion.id"
        type="button"
        class="home-occasion"
        :aria-pressed="selectedOccasion.id === occasion.id"
        aria-controls="occasion-recommendations"
        @click="selectedOccasion = occasion"
      >
        <component :is="occasion.icon" class="size-7 shrink-0" :stroke-width="1.5" aria-hidden="true" />
        {{ occasion.label }}
      </button>
    </div>
    <div id="occasion-recommendations" class="home-occasions__recommendations" aria-live="polite">
      <p class="text-sm text-text-secondary">Подойдёт для этого повода</p>
      <ul role="list">
        <li v-for="item in selectedOccasion.recommendations" :key="item.to">
          <NuxtLink :to="item.to" class="home-text-link">
            {{ item.label }} <ArrowUpRight class="size-4 shrink-0" aria-hidden="true" />
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>
