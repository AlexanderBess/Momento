<script setup lang="ts">
import type { useLivingFlow } from '~/composables/useLivingFlow'

const palettes = [
  { colors: ['#c7acd7', '#f4e5f3', '#fdf2df'], flip: 1 },
  { colors: ['#bca1d0', '#e9d3ed', '#fff3df'], flip: -1 },
  { colors: ['#e6c3a1', '#fff3dd', '#ddc1d4'], flip: 1 },
  { colors: ['#bc9ed1', '#ead9f1', '#fff5e7'], flip: -1 },
] as const

const props = withDefaults(defineProps<{
  variant: 0 | 1 | 2 | 3
  flow: ReturnType<typeof useLivingFlow>
  intensity?: number
  amplitude?: number
  period?: number
  palette?: {
    colors: readonly [string, string, string]
    still: 'warm' | 'lavender'
  }
}>(), { intensity: 0.84, amplitude: 55, period: 28, palette: undefined })

const still = computed(() => {
  const warm = props.palette ? props.palette.still === 'warm' : props.variant === 2
  return warm ? '/images/shared/art/warm-light-wave.webp' : '/images/shared/art/lavender-veil.webp'
})
const id = `living-wave-${useId()}`
const decoration = useTemplateRef('decoration')
const artwork = useTemplateRef('artwork')
const featherOpacity = [.22, .19, .17, .13, .1, .09, .065]
const layers = computed(() => {
  const { colors } = props.palette ?? palettes[props.variant]
  return colors.map((color, index) => ({
    id: `${id}-${index}`,
    color,
    light: colors[(index + 1) % colors.length],
  }))
})

type Point = [x: number, y: number]
const xs = Array.from({ length: 9 }, (_, index) => -70 + index * 167.5)

// Catmull–Rom interpolation, expressed as SVG cubic Bézier segments.
function curve(points: Point[], move = true) {
  const [first] = points
  if (!first) return ''
  let path = `${move ? 'M' : 'L'}${first[0].toFixed(1)} ${first[1].toFixed(1)}`
  for (const [k, current] of points.entries()) {
    const next = points[k + 1]
    if (!next) break
    const [x0, y0] = points[k - 1] ?? current
    const [x1, y1] = current
    const [x2, y2] = next
    const [x3, y3] = points[k + 2] ?? next
    path += `C${(x1 + (x2 - x0) / 6).toFixed(1)} ${(y1 + (y2 - y0) / 6).toFixed(1)} ${(x2 - (x3 - x1) / 6).toFixed(1)} ${(y2 - (y3 - y1) / 6).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
  }
  return path
}

let unregister: (() => void) | undefined
onMounted(() => {
  const element = decoration.value
  const svg = artwork.value
  if (!element || !svg) return

  const groups = Array.from(svg.querySelectorAll('g'), group => group.querySelectorAll('path'))
  const gold = svg.querySelector('[data-gold]')
  const star = svg.querySelector('[data-star]')
  if (!gold || !star || groups.length !== layers.value.length
    || groups.some(paths => paths.length !== featherOpacity.length + 2)) return

  unregister = props.flow.register(element, {
    draw(elapsed) {
      const { variant, amplitude, period } = props
      const phase = .7 + (elapsed % period) / period * 2 * Math.PI
      const a = amplitude * .7
      const mirror = palettes[variant].flip

      for (const [j, paths] of groups.entries()) {
        const p = phase + j * .79 + variant * .97
        // Across a feather, the prototype's y displacement is linear in t.
        const profile = xs.map((x) => {
          const u = x / 1200
          const base = 145 + (j - 1.5) * 24 + mirror * 38 * (u - .5)
          const y = base + Math.sin(u * 5.9 + p) * a + Math.sin(u * 10.1 - 2 * p + j * .35) * a * .28
          const thickness = 52 + 18 * Math.cos(u * 5.2 - p + j * .66) + 13 * Math.sin(u * 8 + 2 * p)
          return { x, y: y - .44 * thickness, slope: thickness + Math.sin(u * 4.5 + p + j) * a * .45 }
        })
        const points = (t: number) => profile.map(({ x, y, slope }): Point => [x, y + t * slope])

        featherOpacity.forEach((_, k) => {
          const inset = k * .063
          paths.item(k).setAttribute('d', curve(points(inset)) + curve(points(1 - inset * .86).reverse(), false) + 'Z')
        })
        paths.item(featherOpacity.length).setAttribute('d', curve(points(.06)))
        paths.item(featherOpacity.length + 1).setAttribute('d', curve(points(.63)))

        if (j === 0) {
          const goldPoints = points(-.15)
          const starPoint = goldPoints[variant % 2 === 0 ? 6 : 2]
          gold.setAttribute('d', curve(goldPoints))
          if (starPoint) star.setAttribute('transform', `translate(${starPoint[0]} ${starPoint[1]})`)
        }
      }
      if (!element.hasAttribute('data-animated')) element.setAttribute('data-animated', '')
    },
    showStill: () => element.removeAttribute('data-animated'),
  })
})
onBeforeUnmount(() => unregister?.())
</script>

<template>
  <div class="living-wave" :data-variant="variant" aria-hidden="true" :style="{ '--wave-intensity': intensity }">
    <div ref="decoration" class="living-wave__decoration">
      <img
        class="living-wave__still"
        :src="still"
        width="1536" height="1024" alt="" loading="lazy" decoding="async"
      >
      <svg ref="artwork" class="living-wave__artwork" viewBox="0 0 1200 340" preserveAspectRatio="none">
        <defs>
          <template v-for="layer in layers" :key="layer.id">
            <linearGradient :id="layer.id" x1="0%" y1="0%" x2="100%" y2="18%">
              <stop offset="0" :stop-color="layer.color" stop-opacity=".035" />
              <stop offset=".16" :stop-color="layer.color" stop-opacity=".42" />
              <stop offset=".45" :stop-color="layer.light" stop-opacity=".68" />
              <stop offset=".69" :stop-color="layer.color" stop-opacity=".51" />
              <stop offset=".88" :stop-color="layer.light" stop-opacity=".37" />
              <stop offset="1" :stop-color="layer.color" stop-opacity=".035" />
            </linearGradient>
            <linearGradient :id="`${layer.id}-line`" x1="0%" y1="0%" x2="100%" y2="18%">
              <stop offset="0" stop-color="#fff9ef" stop-opacity="0" />
              <stop offset=".18" stop-color="#fff9ef" stop-opacity=".55" />
              <stop offset=".52" stop-color="#fffdf8" stop-opacity=".94" />
              <stop offset=".83" :stop-color="layer.light" stop-opacity=".4" />
              <stop offset="1" :stop-color="layer.light" stop-opacity="0" />
            </linearGradient>
          </template>
          <linearGradient :id="`${id}-gold`" x1="0%" y1="0%" x2="100%" y2="18%">
            <stop offset="0" stop-color="#c7a36a" stop-opacity="0" />
            <stop offset=".19" stop-color="#c7a36a" stop-opacity=".65" />
            <stop offset=".55" stop-color="#d8b77d" stop-opacity=".4" />
            <stop offset=".88" stop-color="#c7a36a" stop-opacity=".75" />
            <stop offset="1" stop-color="#c7a36a" stop-opacity="0" />
          </linearGradient>
        </defs>
        <g v-for="layer in layers" :key="layer.id">
          <path v-for="opacity in featherOpacity" :key="opacity" :fill="`url(#${layer.id})`" :opacity="opacity" />
          <path fill="none" :stroke="`url(#${layer.id}-line)`" stroke-width="1.4" opacity=".63" />
          <path fill="none" :stroke="`url(#${layer.id}-line)`" stroke-width=".75" opacity=".52" />
        </g>
        <path data-gold fill="none" :stroke="`url(#${id}-gold)`" stroke-width="1.05" opacity=".77" />
        <path data-star d="M0 -8L1.7 -1.7L8 0L1.7 1.7L0 8L-1.7 1.7L-8 0L-1.7 -1.7Z" fill="#c7a36a" opacity=".78" />
      </svg>
    </div>
  </div>
</template>

<style scoped>
.living-wave {
  position: relative;
  z-index: -1;
  pointer-events: none;
}
.living-wave__decoration {
  position: absolute;
  inset: var(--wave-top, -6rem) 0 auto;
  height: var(--wave-height, 20rem);
  overflow: hidden;
  opacity: var(--wave-intensity);
  mask-image: linear-gradient(180deg, transparent, #000 19% 73%, transparent);
}
.living-wave[data-variant='0'] { --wave-top: -4.75rem; --wave-height: 15rem; }
.living-wave[data-variant='2'] { --wave-top: -5.5rem; --wave-height: 19rem; }
.living-wave[data-variant='3'] { --wave-top: -5rem; --wave-height: 22rem; }
.living-wave__artwork, .living-wave__still {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.living-wave__artwork { display: none; }
.living-wave__still {
  object-fit: cover;
  transform: scaleX(var(--wave-flip, 1));
  mask-image: linear-gradient(90deg, transparent, #000 14% 86%, transparent);
}
.living-wave:is([data-variant='1'], [data-variant='2']) { --wave-flip: -1; }

@media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
  .living-wave__decoration[data-animated] .living-wave__artwork { display: block; }
  .living-wave__decoration[data-animated] .living-wave__still { display: none; }
}
@media (max-width: 767px) {
  .living-wave__decoration { opacity: calc(var(--wave-intensity) * .85); }
  .living-wave[data-variant='0'] { --wave-top: -3rem; --wave-height: 10rem; }
  .living-wave[data-variant='1'] { --wave-top: -3.75rem; --wave-height: 13rem; }
  .living-wave[data-variant='2'] { --wave-top: -3.5rem; --wave-height: 12rem; }
  .living-wave[data-variant='3'] { --wave-top: -3rem; --wave-height: 13rem; }
}
</style>
