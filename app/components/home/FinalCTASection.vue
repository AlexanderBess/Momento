<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'

const { openContact } = useContactPanel()
</script>

<template>
  <section class="home-inquiry" aria-labelledby="cta-title">
    <img
      v-for="side in ['left', 'right']" :key="side"
      class="home-inquiry__ribbon" :class="`home-inquiry__ribbon--${side}`"
      src="/images/shared/decor/signature-ribbon.webp"
      width="1024" height="1536" alt="" aria-hidden="true" loading="lazy" decoding="async"
    >
    <div class="home-inquiry__copy home-container" data-editorial-reveal>
      <span class="home-ornament" aria-hidden="true"><BrandMark /></span>
      <h2 id="cta-title">У каждой истории <em>есть начало.</em></h2>
      <p>Расскажите нам о своей идее, а мы поможем превратить её в особенный момент.</p>
      <button type="button" class="home-action" aria-haspopup="dialog" @click="openContact()">
        Обсудить идею <ArrowRight aria-hidden="true" />
      </button>
    </div>
  </section>
</template>
