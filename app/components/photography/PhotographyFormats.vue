<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from '@lucide/vue'
import { PHOTOGRAPHY_QUOTE, type PhotographyChoice } from '#shared/photography'
import { photographyGraduation, photographyStories } from '~/config/photography'

const emit = defineEmits<{ book: [choice: PhotographyChoice] }>()
</script>

<template>
  <section id="formats" class="ph-container ph-section ph-formats" tabindex="-1" aria-labelledby="formats-title">
    <div class="ph-section-intro">
      <p class="ph-eyebrow">Фотосессии MOMENTO <BrandMark aria-hidden="true" /></p>
      <h2 id="formats-title">У каждой истории <em>свой характер.</em></h2>
      <p>От камерных портретов до больших событий. Выберите съёмку, которая близка вам.</p>
    </div>
    <div id="examples" tabindex="-1">
      <ul id="pricing" class="ph-gallery" tabindex="-1">
        <li v-for="story in photographyStories" :key="story.id" :class="`ph-story--${story.id}`">
          <button type="button" class="ph-story" aria-haspopup="dialog" @click="emit('book', { mode: 'hourly', direction: story.id })">
            <span class="ph-story__frame">
              <NuxtImg
                :src="story.image.src ?? undefined" :alt="story.image.alt" :width="story.image.width" :height="story.image.height"
                :style="{ objectPosition: story.position }" sizes="330px md:420px lg:720px" loading="lazy" decoding="async"
              />
              <span v-if="story.label" class="ph-image-label">{{ story.label }}</span>
            </span>
            <span class="ph-story__caption">
              <span>
                <span class="ph-story__title">{{ story.title }}</span>
                <span class="ph-story__rate">{{ story.hourlyRate === null ? PHOTOGRAPHY_QUOTE : `${formatRub(story.hourlyRate)} / час` }}</span>
              </span>
              <span class="ph-story__arrow"><ArrowRight :size="17" aria-hidden="true" /></span>
            </span>
          </button>
        </li>
      </ul>
    </div>
    <article id="school-example" class="ph-graduation" tabindex="-1" aria-labelledby="school-example-title">
      <figure class="ph-graduation__art">
        <img
          :src="photographyGraduation.image.src ?? undefined" :alt="photographyGraduation.image.alt"
          :width="photographyGraduation.image.width" :height="photographyGraduation.image.height"
          loading="lazy" decoding="async"
        >
        <figcaption>{{ photographyGraduation.label }}</figcaption>
      </figure>
      <div>
        <p class="ph-eyebrow">Школьные и выпускные съёмки <BrandMark aria-hidden="true" /></p>
        <h3 id="school-example-title">Истории <em>взросления.</em></h3>
        <p>Съёмка класса, выпускного дня и встреч с друзьями. Стоимость рассчитаем индивидуально.</p>
        <button class="ph-button" type="button" aria-haspopup="dialog" @click="emit('book', { mode: 'project', projectKind: 'graduation' })">Обсудить съёмку <ArrowRight :size="17" aria-hidden="true" /></button>
        <NuxtLink to="/services/photobooks/graduation" class="ph-text-link">Выпускные альбомы <ArrowUpRight :size="16" aria-hidden="true" /></NuxtLink>
      </div>
    </article>
    <div id="custom-request" class="ph-custom" tabindex="-1">
      <button type="button" class="ph-text-link" aria-haspopup="dialog" @click="emit('book', { mode: 'project', projectKind: 'custom' })">Обсудить свой проект <ArrowUpRight :size="16" aria-hidden="true" /></button>
    </div>
  </section>
</template>
