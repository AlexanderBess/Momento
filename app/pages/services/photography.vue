<script setup lang="ts">
import { brand } from '~/config/brand'

definePageMeta({ service: 'photography' })

// Bespoke page for the photography service — takes precedence over services/[slug].vue.
const title = 'Фотосессии в Новосибирске — студия, улица и школьная съёмка'
const description =
  'Фотосессии в студии и на улице, индивидуальные проекты и школьные съёмки. Выберите тариф или обсудите свою идею с MOMENTO.'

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

// Choices live only while the visitor is on this page; they start from the position already in
// «Моя подборка», so sending the request again never asks to replace it with an empty one.
const { reset, syncFromSelection } = usePhotographyOrder()
const { ready } = useCart()
onMounted(() => watch(ready, (value) => value && syncFromSelection(), { immediate: true }))
onBeforeUnmount(reset)
</script>

<template>
  <div>
    <PhotographyHero />
    <PhotographyFormats />
    <PhotographyPricing />
    <PhotographyExtras />
    <PhotographyProcess />
    <PhotographerIntroduction />
    <PhotographyFaq />
    <PhotographyCta />
    <PhotographyStickyCta />
  </div>
</template>
