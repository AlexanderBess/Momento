<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { worlds } from '~/config/homeWorlds'
import type { ServiceSlug } from '~/types/service'

interface Recommendation {
  service: ServiceSlug
  label?: string
  path?: string
}

const photo: Recommendation = { service: 'photography' }
const books: Recommendation = { service: 'photobooks' }
const personalBooks: Recommendation = { service: 'photobooks', label: 'Персональные фотокниги', path: '/personal' }
const graduationBooks: Recommendation = { service: 'photobooks', label: 'Выпускные альбомы', path: '/graduation' }
const printing: Recommendation = { service: 'photo-gifts' }
const games: Recommendation = { service: 'personal-adventures' }

const occasions = [
  {
    id: 'birthday', label: 'День рождения', title: 'Больше,', accent: 'чем подарок.',
    description: 'Удивите близкого человека чем-то действительно личным. Создайте новый момент или сохраните историю, которая уже произошла.',
    alt: 'За праздничным столом семья задувает свечи на торте', recommendations: [games, photo, personalBooks],
  },
  {
    id: 'couple', label: 'Для двоих', title: 'Только', accent: 'ваша история.',
    description: 'Первое свидание, годовщина или просто желание побыть вместе. Превратите ваши чувства в особенное воспоминание.',
    alt: 'Двое в свете вечернего солнца', recommendations: [photo, games, books],
  },
  {
    id: 'family', label: 'Семья', title: 'То, что', accent: 'останется с нами.',
    description: 'Детство, семейные встречи и искренние улыбки. Сохраните близость, которую невозможно измерить временем.',
    alt: 'Тёплый семейный момент', recommendations: [photo, books, printing],
  },
  {
    id: 'graduation', label: 'Выпускной', title: 'Начало', accent: 'новой главы.',
    description: 'Первые друзья, любимые учителя и годы взросления. Создайте память о времени, которое больше не повторится.',
    alt: 'Выпускники с лентами и цветами у школы', recommendations: [graduationBooks, photo],
  },
  {
    id: 'gift', label: 'В подарок', title: 'Подарок', accent: 'с вашей историей.',
    description: 'Для человека, у которого уже всё есть. Подарите ему нечто, созданное специально для него.',
    alt: 'Подарочная коробка с фотокнигой, фотографиями и лентой', recommendations: [games, books, printing],
  },
  {
    id: 'everyday', label: 'Без повода', title: 'Просто потому,', accent: 'что жизнь прекрасна.',
    description: 'Не обязательно ждать праздника, чтобы создать новое воспоминание. Иногда самые важные моменты происходят в обычный день.',
    alt: 'Мгновение обычного дня', recommendations: [photo, printing, books],
  },
].map(({ recommendations, ...occasion }) => {
  const reused = occasion.id === 'birthday' || occasion.id === 'graduation'
  return {
    ...occasion, reused,
    image: `/images/pages/home/${reused ? 'hero' : 'occasions'}/${occasion.id}.webp`,
    width: reused ? 1535 : 1448,
    height: reused ? 1025 : 1086,
    links: recommendations.flatMap((item) => {
      const world = worlds.find(({ service }) => service.slug === item.service)
      return world?.service.availability === 'available'
        ? [{ label: item.label ?? world.service.title, to: world.service.href + (item.path ?? ''), icon: world.icon, deep: world.deep }]
        : []
    }),
  }
})

const active = shallowRef(occasions.find(({ id }) => id === 'gift')!)
const requested = shallowRef(active.value)
const pictures = computed(() => requested.value === active.value ? [active.value] : [active.value, requested.value])
const tablist = useTemplateRef('tablist')

function moveFocus(event: KeyboardEvent, index: number) {
  let next: number
  switch (event.key) {
    case 'ArrowRight':
    case 'ArrowDown': next = (index + 1) % occasions.length; break
    case 'ArrowLeft':
    case 'ArrowUp': next = (index - 1 + occasions.length) % occasions.length; break
    case 'Home': next = 0; break
    case 'End': next = occasions.length - 1; break
    default: return
  }
  event.preventDefault()
  tablist.value?.querySelectorAll('button')[next]?.focus()
  requested.value = occasions[next]!
}

async function revealPicture(id: string, event: Event) {
  // Change art, copy, recommendations and selected semantics together once the new art is ready.
  if (id !== requested.value.id || id === active.value.id) return
  if (event.type === 'load' && event.target instanceof HTMLImageElement) {
    try { await event.target.decode() }
    catch { /* The native image/alt remains available if decoding is interrupted. */ }
  }
  if (id === requested.value.id) active.value = requested.value
}
</script>

<template>
  <section id="occasions" class="occasions" aria-labelledby="occasions-title">
    <div class="home-container">
      <header class="occasions__intro">
        <h2 id="occasions-title" tabindex="-1">Для особенных <em>моментов.</em></h2>
        <p>У каждого повода есть своя история.</p>
      </header>
      <div ref="tablist" class="occasions__tabs" role="tablist" aria-label="Выберите повод">
        <button
          v-for="(occasion, index) in occasions"
          :id="`occasion-tab-${occasion.id}`"
          :key="occasion.id"
          type="button"
          role="tab"
          aria-controls="occasion-panel"
          :aria-selected="active === occasion"
          :tabindex="requested === occasion ? 0 : -1"
          @click="requested = occasion"
          @keydown="moveFocus($event, index)"
        >
          {{ occasion.label }}
        </button>
      </div>
      <div
        id="occasion-panel"
        role="tabpanel"
        :aria-labelledby="`occasion-tab-${active.id}`"
        :aria-busy="requested !== active"
        class="occasions__panel"
      >
        <TransitionGroup tag="div" name="occasion-art" class="occasions__art">
          <img
            v-for="occasion in pictures"
            :key="occasion.id"
            class="occasions__picture"
            :class="{ 'is-visible': active === occasion, 'is-group-photo': occasion.reused }"
            :src="occasion.image"
            :width="occasion.width"
            :height="occasion.height"
            :alt="active === occasion ? occasion.alt : ''"
            :aria-hidden="active !== occasion"
            :loading="requested !== active && requested === occasion ? 'eager' : 'lazy'"
            decoding="async"
            @load="revealPicture(occasion.id, $event)"
            @error="revealPicture(occasion.id, $event)"
          />
        </TransitionGroup>
        <div :key="active.id" class="occasions__copy">
          <h3>{{ active.title }} <em>{{ active.accent }}</em></h3>
          <p>{{ active.description }}</p>
          <div class="occasions__ornament" aria-hidden="true"><BrandMark /></div>
          <ul role="list" aria-label="Подходящие направления">
            <li v-for="link in active.links" :key="link.to">
              <NuxtLink :to="link.to" class="occasions__link">
                <span class="occasions__icon" :style="{ backgroundColor: link.deep }">
                  <component :is="link.icon" :size="22" :stroke-width="1.5" aria-hidden="true" />
                </span>
                <span>{{ link.label }}</span>
                <ArrowRight class="occasions__arrow" :size="19" :stroke-width="1.4" aria-hidden="true" />
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.occasions {
  padding-block: clamp(2.5rem, 4.5vw, 4rem) clamp(1.3rem, 2.8vw, 3rem);
  background: radial-gradient(ellipse at 46% 58%, color-mix(in srgb, var(--home-blush) 78%, transparent) 0%, transparent 73%);
}
.occasions__intro { text-align: center; }
.occasions h2, .occasions h3 {
  font: 400 clamp(2rem, 4.6vw, 4.25rem) / 1.06 var(--font-serif);
  letter-spacing: -.045em;
}
.occasions em { color: var(--home-lavender); }
.occasions__intro p, .occasions__copy p {
  margin-top: .75rem;
  color: var(--home-muted);
  font-size: clamp(.98rem, 1.25vw, 1.13rem);
  line-height: 1.55;
}
.occasions__tabs {
  display: flex;
  justify-content: center;
  gap: clamp(.5rem, 1vw, .95rem);
  margin: clamp(1.35rem, 2.5vw, 2.35rem) auto clamp(1.4rem, 2.65vw, 2.5rem);
}
.occasions__tabs button {
  flex: 0 1 auto;
  min-height: 44px;
  padding: .55rem clamp(.85rem, 2.25vw, 2.1rem);
  border: 1px solid #b6a69f;
  border-radius: 99rem;
  color: var(--home-ink);
  font: 500 clamp(.9rem, 1.12vw, 1.05rem) / 1.3 var(--font-serif);
  cursor: pointer;
}
.occasions__tabs button[aria-selected='true'] {
  border-color: var(--home-lavender);
  background: var(--home-lavender);
  color: #fff;
}
.occasions__tabs button:not([aria-selected='true']):hover {
  background: color-mix(in srgb, var(--home-blush) 70%, transparent);
}
.occasions__panel {
  display: grid;
  grid-template-columns: minmax(0, 1.27fr) minmax(0, 1fr);
  gap: clamp(1.5rem, 3.8vw, 4.25rem);
  align-items: center;
  min-height: 28rem;
}
.occasions__art {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  isolation: isolate;
}
.occasions__picture {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  mask-image: linear-gradient(90deg, transparent, #000 6%, #000 82%, transparent),
    linear-gradient(0deg, transparent, #000 12%, #000 90%, transparent);
  mask-composite: intersect;
}
.occasions__picture.is-group-photo {
  mask-image: linear-gradient(90deg, transparent, #000 3.5%, #000 96%, transparent),
    linear-gradient(0deg, transparent, #000 7%, #000 95%, transparent);
}
.occasions__picture.is-visible { opacity: 1; }
.occasions__copy { max-width: 30rem; }
.occasions h3 { font-size: clamp(2rem, 3.75vw, 3.55rem); }
.occasions h3 em { display: block; }
.occasions__copy p { max-width: 43ch; }
.occasions__ornament {
  display: flex;
  gap: .8rem;
  align-items: center;
  margin-block: clamp(1rem, 1.65vw, 1.5rem);
  color: var(--home-gold);
}
.occasions__ornament svg { width: 1rem; height: 1rem; }
.occasions__ornament::before, .occasions__ornament::after {
  content: '';
  width: 3.25rem;
  border-top: 1px solid currentColor;
}
.occasions__copy ul { display: grid; gap: .45rem; }
.occasions__link {
  display: flex;
  align-items: center;
  gap: 1rem;
  min-height: 48px;
  padding: .5rem .9rem .5rem .55rem;
  border-radius: .75rem;
  background: rgb(230 216 204 / 39%);
  font: 500 clamp(.98rem, 1.4vw, 1.28rem) / 1.24 var(--font-serif);
}
.occasions__link:hover { background: rgb(226 210 201 / 55%); }
.occasions__icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 2.55rem;
  height: 2.2rem;
  border-radius: .5rem;
  color: #ffefd5;
}
.occasions__arrow { flex: none; margin-left: auto; color: var(--home-lavender); }
@media (min-width: 48rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .occasions__picture { transition: opacity 375ms var(--ease-standard); }
  .occasion-art-leave-active { z-index: -1; }
  .occasions__picture.occasion-art-leave-to { opacity: 0; }
  .occasions__copy { animation: occasion-copy 280ms var(--ease-standard); }
  @keyframes occasion-copy { from { opacity: 0; transform: translateY(5px); } }
}
@media (max-width: 47.99rem) {
  .occasions__tabs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .5rem; }
  .occasions__panel { grid-template-columns: minmax(0, 1fr); gap: 1rem; min-height: 0; }
  .occasions__copy { width: 100%; max-width: none; }
  .occasions__picture {
    mask-image: linear-gradient(90deg, transparent, #000 5%, #000 93%, transparent),
      linear-gradient(0deg, transparent, #000 10%, #000 93%, transparent);
  }
  .occasions__copy p { margin-top: .6rem; }
}
</style>
