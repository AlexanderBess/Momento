<script setup lang="ts">
import { photographer } from '~/config/photography'
</script>

<template>
  <section class="ph-container ph-section ph-behind" aria-labelledby="photographer-title">
    <div class="ph-behind__heading">
      <p class="ph-eyebrow">За кадром <BrandMark aria-hidden="true" /></p>
      <h2 id="photographer-title">По ту сторону <em>кадра.</em></h2>
    </div>
    <PhotographyFrame class="ph-behind__portrait" :image="photographer.photo" :position="photographer.position" ratio="fill" sizes="390px md:480px lg:600px" />
    <div v-reveal="{ distance: 8 }" class="ph-behind__copy">
      <p>Я {{ photographer.name }}, фотограф MOMENTO. {{ photographer.approach }}</p>
      <p>{{ photographer.collaboration }}</p>
      <p class="ph-signature">— {{ photographer.name }}, MOMENTO</p>
    </div>
  </section>
</template>
