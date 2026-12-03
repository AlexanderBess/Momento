<script setup lang="ts">
import { photographer } from '~/config/photography'
</script>

<template>
  <section class="section-y bg-service-bg" aria-labelledby="photographer-title">
    <div class="container-page grid items-center gap-10 md:grid-cols-12 md:gap-8">
      <div v-if="photographer.photo.src" class="md:col-span-5 lg:col-span-4 lg:col-start-2">
        <ClipReveal class="mx-auto w-full max-w-[24rem] md:max-w-none">
          <PhotoFrame :image="photographer.photo" ratio="4 / 5" sizes="420px md:360px" />
        </ClipReveal>
      </div>

      <div :class="photographer.photo.src ? 'md:col-span-7 lg:col-span-6 lg:col-start-7' : 'md:col-span-9 lg:col-span-8 lg:col-start-3'">
        <SectionHeading :title="photographer.name ?? photographer.role" heading-id="photographer-title" />
        <p class="mt-6 font-display text-h3 italic">
          {{ photographer.approach }}
        </p>
        <p class="mt-5 max-w-lg text-muted">
          {{ photographer.collaboration }}
        </p>
      </div>
    </div>
  </section>
</template>
