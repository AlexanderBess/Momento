<script setup lang="ts">
import { NuxtLink } from '#components'
import { ArrowRight } from '@lucide/vue'
import type { HomeWorld } from '~/config/homeWorlds'

const props = defineProps<{ world: HomeWorld }>()
const linked = computed(() => props.world.service.availability === 'available')
const titleId = useId()
</script>

<template>
  <component
    :is="linked ? NuxtLink : 'article'"
    v-bind="linked ? { to: world.service.href } : {}"
    :aria-labelledby="titleId"
    class="world-poster"
    :style="{ '--world-deep': world.deep }"
  >
    <img
      class="world-poster__image"
      :src="`/images/pages/home/worlds/${world.image}.webp`"
      alt=""
      width="1024"
      height="1536"
      loading="lazy"
      decoding="async"
    />
    <div class="world-poster__caption">
      <component :is="world.icon" class="world-poster__icon" :stroke-width="1.4" aria-hidden="true" />
      <h3 :id="titleId" class="world-poster__title">{{ world.service.title }}</h3>
      <p class="world-poster__subtitle">{{ world.subtitle }}</p>
      <span v-if="linked" class="world-poster__arrow" aria-hidden="true"><ArrowRight :size="18" :stroke-width="1.5" /></span>
      <span v-else class="world-poster__status">{{ world.service.availability === 'development' ? 'В разработке' : 'Недоступно' }}</span>
    </div>
  </component>
</template>

<style scoped>
.world-poster {
  display: grid;
  align-items: end;
  isolation: isolate;
  position: relative;
  overflow: hidden;
  height: 100%;
  aspect-ratio: 2 / 3;
  border-radius: clamp(.75rem, 1.1vw, 1.1rem);
  background: var(--world-deep);
  box-shadow: 0 .2rem .45rem rgb(67 43 40 / 9%), 0 .85rem 1.65rem -.65rem rgb(67 43 40 / 24%);
  color: #fffaf4;
  text-align: center;
}
.world-poster__image,
.world-poster::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.world-poster::before {
  content: '';
  pointer-events: none;
  z-index: 0;
  background: linear-gradient(0deg, color-mix(in srgb, var(--world-deep) 78%, #201619) 0%,
    color-mix(in srgb, var(--world-deep) 58%, transparent) 29%, transparent 64%);
}
.world-poster__caption {
  position: relative;
  padding: .85rem .65rem clamp(.9rem, 1.5vw, 1.5rem);
  display: grid;
  justify-items: center;
  gap: .32rem;
  text-shadow: 0 1px 7px #271d1eab;
}
.world-poster__icon {
  width: clamp(1.5rem, 2.2vw, 2.2rem);
  height: auto;
  color: #f4d8a1;
}
.world-poster__title {
  display: grid;
  align-content: center;
  min-height: 2.04em;
  font: 500 clamp(1.45rem, 2.1vw, 2rem) / 1.02 var(--font-serif);
  letter-spacing: -.035em;
  max-width: 12ch;
}
.world-poster__subtitle {
  max-width: 21ch;
  min-height: 2.35em;
  font: italic 400 clamp(.88rem, 1.16vw, 1.075rem) / 1.18 var(--font-serif);
}
.world-poster__arrow,
.world-poster__status {
  display: grid;
  place-items: center;
  min-height: 1.8rem;
}
.world-poster__arrow {
  aspect-ratio: 1;
  border-radius: 50%;
  border: 1px solid #f0d7ab;
  color: #ffedce;
}
.world-poster__status {
  font-size: .75rem;
  font-weight: 600;
  color: #fff2e1;
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  a.world-poster .world-poster__image { transition: transform 360ms var(--ease-standard); }
  a.world-poster:hover .world-poster__image { transform: scale(1.045); }
  a.world-poster::after {
    content: '';
    position: absolute;
    pointer-events: none;
    inset: -20% -35%;
    background: linear-gradient(108deg, transparent 42%, #ffefdd26 50%, transparent 58%);
    transform: translateX(-100%);
  }
  a.world-poster:hover::after { animation: poster-gloss 570ms ease-out; }
  @keyframes poster-gloss { to { transform: translateX(100%); } }
}
@media (max-width: 40rem) {
  .world-poster__caption { gap: .24rem; padding: .55rem .3rem .75rem; }
  .world-poster__title { font-size: clamp(1rem, 5.15vw, 1.75rem); }
  .world-poster__subtitle { display: none; }
  .world-poster__arrow, .world-poster__status { min-height: 1.5rem; }
  .world-poster__status { font-size: .69rem; }
}
</style>
