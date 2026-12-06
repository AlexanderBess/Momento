<script setup lang="ts">
import { photographySteps } from '~/config/photography'
</script>

<template>
  <section class="ph-container ph-section ph-process" aria-labelledby="photography-process-title">
    <p class="ph-eyebrow">Ваша фотоистория <BrandMark aria-hidden="true" /></p>
    <h2 id="photography-process-title">От идеи <em>до воспоминаний.</em></h2>
    <ol v-reveal="{ distance: 8 }" class="ph-process__steps">
      <li v-for="(step, index) in photographySteps" :key="step.title">
        <span class="ph-process__node" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
        <div>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </div>
      </li>
    </ol>
    <p class="ph-process__note">Количество фотографий, сроки готовности и условия аренды студии согласуем заранее.</p>
  </section>
</template>
