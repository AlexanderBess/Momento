<script setup lang="ts">
import { NuxtLink } from '#components'
import { ArrowUpRight } from '@lucide/vue'
import { serviceCardImages } from '~/config/services'
import type { Service, ServiceTheme } from '~/types/service'

const props = defineProps<{ service: Service; theme: ServiceTheme }>()
const linked = computed(() => props.service.availability === 'available')
const image = computed(() => serviceCardImages[props.service.slug] ?? props.service.image)
const titleId = useId()
</script>

<template>
  <component
    :is="linked ? NuxtLink : 'article'"
    v-bind="linked ? { to: service.href, 'aria-labelledby': titleId } : {}"
    :data-service="theme"
    class="home-service group"
  >
    <div class="home-service__media">
      <PhotoFrame
        :image="image"
        ratio="4 / 3"
        sizes="360px sm:320px lg:270px xl:340px"
        :zoom-on-hover="linked"
        class="home-service__image"
      />
    </div>
    <h3 :id="titleId" class="home-service__title font-display">{{ service.title }}</h3>
    <p class="text-sm text-text-secondary">{{ service.summary }}</p>
    <span v-if="linked" class="home-text-link group-hover:underline" aria-hidden="true">
      Подробнее <ArrowUpRight class="size-4 shrink-0" />
    </span>
    <span v-else class="home-service__status text-sm text-muted">В разработке</span>
  </component>
</template>
