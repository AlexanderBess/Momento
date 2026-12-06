<script setup lang="ts">
import { ArrowRight, MapPin } from '@lucide/vue'
import { photographyHero } from '~/config/photography'
</script>

<template>
  <section id="photography-hero" class="ph-container ph-hero" aria-labelledby="photography-title">
    <p class="ph-eyebrow ph-hero__eyebrow">Фотосессии MOMENTO <BrandMark aria-hidden="true" /></p>
    <div class="ph-hero__collage">
      <figure class="ph-hero__family">
        <PhotographyFrame :image="photographyHero.family.image" :position="photographyHero.family.position" ratio="fill" sizes="330px md:420px lg:540px" priority />
        <figcaption class="ph-image-label">{{ photographyHero.family.label }}</figcaption>
      </figure>
      <PhotographyFrame class="ph-hero__couple" :image="photographyHero.couple.image" :position="photographyHero.couple.position" ratio="fill" sizes="180px md:220px lg:310px" eager />
      <PhotographyFrame class="ph-hero__portrait" :image="photographyHero.portrait.image" :position="photographyHero.portrait.position" ratio="fill" sizes="145px md:190px lg:246px" eager />
    </div>
    <div class="ph-hero__copy">
      <h1 id="photography-title">Истории, <em>которые остаются.</em></h1>
      <p>Живые эмоции, близкие люди и моменты, к которым хочется возвращаться.</p>
      <p class="ph-location"><MapPin :size="17" aria-hidden="true" /> Новосибирск и Бердск</p>
      <a href="#formats" class="ph-button">Выбрать фотосессию <ArrowRight :size="17" aria-hidden="true" /></a>
    </div>
  </section>
</template>
