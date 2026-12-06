<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'

const { openContact } = useContactPanel()
</script>

<template>
  <section id="photography-cta" class="ph-container ph-section ph-invitation" aria-labelledby="photography-invitation-title">
    <BrandMark class="ph-invitation__mark" aria-hidden="true" />
    <h2 id="photography-invitation-title">Давайте сохраним то, <em>что важно.</em></h2>
    <p>Расскажите о вашей идее. Вместе обсудим формат, место и настроение съёмки.</p>
    <button type="button" class="ph-button" aria-haspopup="dialog" @click="openContact()">Обсудить фотосессию <ArrowRight :size="17" aria-hidden="true" /></button>
  </section>
</template>
