<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { NuxtLink } from '#components'
import { worlds } from '~/config/homeWorlds'
import { categoryLinks } from '~/config/navigation'

const emit = defineEmits<{ select: [] }>()
const route = useRoute()
const currentLinks = computed(() => {
  const current = worlds.find(({ service }) => service.availability === 'available'
    && (route.path === service.href || route.path.startsWith(`${service.href}/`)))
  return current ? categoryLinks[current.service.slug] : undefined
})
</script>

<template>
  <ul class="service-tiles">
    <li v-for="{ service, icon, deep, soft } in worlds" :key="service.slug">
      <component
        :is="service.availability === 'available' ? NuxtLink : 'div'"
        v-bind="service.availability === 'available' ? { to: service.href, onClick: () => emit('select') } : {}"
        class="service-tile"
        :style="{ '--tile-ink': deep, '--tile-bg': soft }"
      >
        <span class="service-tile__icon"><component :is="icon" aria-hidden="true" :stroke-width="1.5" /></span>
        <span class="service-tile__text">
          <strong>{{ service.title }}</strong>
          <span>{{ service.summary }}</span>
          <small v-if="service.availability !== 'available'">В разработке</small>
        </span>
        <ArrowRight v-if="service.availability === 'available'" class="service-tile__arrow" aria-hidden="true" />
      </component>
    </li>
  </ul>
  <ul v-if="currentLinks?.length" aria-label="Разделы услуги" class="service-subnav">
    <li v-for="link in currentLinks" :key="link.to">
      <NuxtLink :to="link.to" @click="emit('select')">{{ link.label }}</NuxtLink>
    </li>
  </ul>
</template>

<style scoped>
.service-tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .25rem .75rem; }

.service-tile {
  display: grid;
  grid-template-columns: 2.8rem 1fr auto;
  align-items: center;
  gap: .7rem;
  height: 100%;
  padding: .75rem .5rem;
  border-radius: .75rem;
}

a.service-tile:is(:hover, :focus-visible) { background: var(--tile-bg); }
.service-tile__text { display: grid; gap: .22rem; }
.service-tile__text strong { font-size: .9rem; line-height: 1.25; font-weight: 650; }
.service-tile__text span { font-size: .75rem; line-height: 1.4; color: var(--signature-muted); }
.service-tile__text small { color: var(--tile-ink); font-size: .69rem; font-weight: 650; }
.service-tile__icon {
  display: grid;
  place-items: center;
  border-radius: .55rem;
  background: var(--tile-ink);
  color: var(--tile-bg);
  width: 2.8rem;
  height: 2.8rem;
}

.service-tile__icon svg { width: 1.5rem; }
.service-tile__arrow { width: 1rem; color: var(--tile-ink); }
.service-subnav {
  display: flex;
  flex-wrap: wrap;
  gap: 0 1.25rem;
  border-top: 1px solid #d9ced6;
  margin-top: .65rem;
  padding: .3rem .5rem 0;
}
.service-subnav a { display: inline-flex; align-items: center; min-height: 44px; font-size: .825rem; text-decoration: underline; }

@media (max-width: 639px) {
  .service-tiles { gap: .6rem; }
  .service-tile {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: .6rem;
    padding: .8rem;
    background: var(--tile-bg);
  }
  .service-tile__icon { width: 2.4rem; height: 2.4rem; }
  .service-tile__arrow { position: absolute; right: .8rem; top: 1.25rem; }
}
</style>
