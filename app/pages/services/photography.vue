<script setup lang="ts">
import { Pause, Play } from '@lucide/vue'
import { brand } from '~/config/brand'
import type { PhotographyBookingConfig, PhotographyChoice } from '#shared/photography'

definePageMeta({ service: 'photography' })

// Bespoke page for the photography service — takes precedence over services/[slug].vue.
const title = 'Фотосессии в Новосибирске — студия, улица и школьная съёмка'
const description =
  'Фотосессии в студии и на улице, индивидуальные проекты и школьные съёмки. Выберите фотосессию или обсудите свою идею с MOMENTO.'

const canonical = `${useRequestURL().origin}/services/photography`

useSeoMeta({
  title,
  description,
  ogTitle: `${title} — ${brand.name}`,
  ogDescription: description,
  ogType: 'website',
  ogLocale: 'ru_RU',
  ogUrl: canonical,
})

useHead({ link: [{ rel: 'canonical', href: canonical }] })

const order = usePhotographyOrder()
const { ready } = useCart()
const open = ref(false)
const flow = useLivingFlow()
const { available, paused } = flow
const warmMemories = {
  colors: ['#d6aa86', '#fff1db', '#cda989'],
  still: 'warm',
} as const

const booking = computed({
  get: () => order.selection.value.mode ? order.selection.value : null,
  set: (value: PhotographyBookingConfig | null) => {
    if (value) order.change(value)
  },
})

function book(choice: PhotographyChoice) {
  order.syncFromSelection()
  order.choose(choice)
  open.value = true
}

onMounted(() => watch(ready, value => value && order.syncFromSelection(), { immediate: true }))
onBeforeUnmount(order.reset)
</script>

<template>
  <div class="photography-page">
    <PhotographyHero />
    <div class="ph-flow-start">
      <LivingCanvasWave class="ph-wave ph-wave--stories" :variant="0" :flow="flow" :palette="warmMemories" :intensity=".64" :amplitude="36" />
      <button
        v-if="available" type="button" class="ph-flow-control"
        :title="paused ? 'Включить анимацию' : 'Приостановить анимацию'"
        :aria-label="paused ? 'Включить анимацию' : 'Приостановить анимацию'"
        @click="paused = !paused"
      >
        <Play v-if="paused" aria-hidden="true" />
        <Pause v-else aria-hidden="true" />
      </button>
    </div>
    <PhotographyFormats @book="book" />
    <LivingCanvasWave class="ph-wave ph-wave--behind" :variant="2" :flow="flow" :palette="warmMemories" :intensity=".58" :amplitude="32" />
    <PhotographerIntroduction />
    <PhotographyProcess />
    <PhotographyBeyond />
    <PhotographyFaq />
    <LivingCanvasWave class="ph-wave ph-wave--invitation" :variant="3" :flow="flow" :intensity=".49" :amplitude="30" />
    <PhotographyCta />
    <PhotographyBookingModal v-if="booking" v-model:open="open" :model-value="booking" :order="order" @update:model-value="booking = $event" />
  </div>
</template>

<style src="~/assets/css/photography.css"></style>
