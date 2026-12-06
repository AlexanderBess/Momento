<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { findService } from '~/config/services'

const photobooks = findService('photobooks')
const printing = findService('photo-gifts')
</script>

<template>
  <section class="ph-container ph-section ph-beyond" aria-labelledby="photography-beyond-title">
    <p class="ph-eyebrow">За пределами кадра <BrandMark aria-hidden="true" /></p>
    <div class="ph-beyond__heading">
      <h2 id="photography-beyond-title">Придайте воспоминаниям <em>форму.</em></h2>
      <p>Некоторые фотографии заслуживают большего, чем место в памяти телефона.</p>
    </div>
    <div class="ph-beyond__collection">
      <article class="ph-beyond__book">
        <figure class="ph-beyond__art">
          <img class="ph-beyond__open-book" src="/images/photobooks/hero/open-book.webp" alt="Раскрытая фотокнига" width="1178" height="473" loading="lazy" decoding="async">
          <figcaption>Пример оформления</figcaption>
        </figure>
        <h3>История в книге.</h3>
        <p>Соберите любимые кадры в персональную фотокнигу.</p>
        <NuxtLink v-if="photobooks?.availability === 'available'" :to="photobooks.href" class="ph-text-link">Смотреть фотокниги <ArrowUpRight :size="16" aria-hidden="true" /></NuxtLink>
      </article>
      <article class="ph-beyond__print">
        <figure class="ph-beyond__art">
          <img src="/images/shared/services/printing.webp" alt="Фотокалендарь, открытки и отпечатки" width="1448" height="1086" loading="lazy" decoding="async">
          <figcaption>Пример оформления</figcaption>
        </figure>
        <h3>Моменты рядом.</h3>
        <p>Фотопечать для дома и подарков с любимыми кадрами.</p>
        <NuxtLink v-if="printing?.availability === 'available'" :to="printing.href" class="ph-text-link">Смотреть фотопечать <ArrowUpRight :size="16" aria-hidden="true" /></NuxtLink>
        <p v-else class="ph-beyond__soon">Фотопечать готовится к запуску</p>
      </article>
    </div>
  </section>
</template>
