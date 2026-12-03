<script setup lang="ts">
import HomeHeroSection from '~/components/home/HeroSection.vue'
import { brand } from '~/config/brand'

useSeoMeta({
  description: brand.description,
  ogTitle: `${brand.name} — ${brand.tagline}`,
  ogDescription: brand.description,
  ogType: 'website',
  ogLocale: 'ru_RU',
})
</script>

<template>
  <div class="home-page">
    <HomeHeroSection />
    <ServicesSection />
    <OccasionsSection />
    <PersonalGamesSection />
    <div class="home-stories container-page">
      <GraduationSection />
      <ApproachSection />
    </div>
    <FinalCTASection />
  </div>
</template>

<style src="~/assets/css/home.css"></style>
