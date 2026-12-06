<script setup lang="ts">
import { photographyFaq } from '~/config/photography'
</script>

<template>
  <section class="ph-container ph-section ph-faq" aria-labelledby="photography-faq-title">
    <div>
      <p class="ph-eyebrow">Перед нашей встречей <BrandMark aria-hidden="true" /></p>
      <h2 id="photography-faq-title">О том, что <em>важно знать.</em></h2>
      <p>Чтобы перед нашей встречей оставалось больше приятного предвкушения и меньше вопросов.</p>
    </div>
    <FaqAccordion :items="photographyFaq" exclusive />
  </section>
</template>
