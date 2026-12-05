<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'

const open = ref(false)
const root = useTemplateRef<HTMLDivElement>('root')
const trigger = useTemplateRef<HTMLButtonElement>('trigger')
const panelId = useId()
const route = useRoute()

function hide(restoreFocus = false) {
  open.value = false
  if (restoreFocus) trigger.value?.focus()
}

async function navigate(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) {
    event.preventDefault()
    hide(true)
    return
  }

  const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End']
  if (!keys.includes(event.key) || (!open.value && ['Home', 'End'].includes(event.key))) return
  event.preventDefault()
  open.value = true
  await nextTick()
  const links = Array.from(root.value?.querySelectorAll('a') ?? [])
  const current = links.indexOf(document.activeElement as HTMLAnchorElement)
  const last = links.length - 1
  let next = current + 1
  if (event.key === 'ArrowUp') next = current <= 0 ? last : current - 1
  if (event.key === 'Home') next = 0
  if (event.key === 'End') next = last
  links[next > last ? 0 : next]?.focus()
}

function onOutside(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) hide(root.value?.contains(document.activeElement))
}

function onFocusOut(event: FocusEvent) {
  if (!root.value?.contains(event.relatedTarget as Node | null)) hide()
}

watch(open, (value, _, onCleanup) => {
  if (!value) return
  const mobile = window.matchMedia('(max-width: 1023px)')
  const onBreakpoint = () => { if (mobile.matches) hide() }
  document.addEventListener('pointerdown', onOutside)
  mobile.addEventListener('change', onBreakpoint)
  onCleanup(() => {
    document.removeEventListener('pointerdown', onOutside)
    mobile.removeEventListener('change', onBreakpoint)
  })
})
watch(() => route.fullPath, () => hide())
</script>

<template>
  <div ref="root" class="relative" @focusout="onFocusOut" @keydown="navigate">
    <button
      ref="trigger"
      type="button"
      class="service-disclosure"
      :aria-expanded="open"
      :aria-controls="panelId"
      @click="open = !open"
    >
      Услуги
      <ChevronDown aria-hidden="true" class="size-4" :class="{ 'rotate-180': open }" />
    </button>
    <Transition name="floating-panel">
      <div v-show="open" :id="panelId" class="service-popover" :inert="!open">
        <ServiceMenuTiles @select="hide()" />
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.service-disclosure {
  display: inline-flex; align-items: center; gap: .55rem; min-height: 44px;
  padding-inline: .85rem; border-radius: 2rem; font-size: .95rem; font-weight: 600;
}
.service-disclosure:is(:hover,[aria-expanded='true']) { background: #e8dfeb; }
.service-popover {
  position: absolute;
  inset-block-start: calc(100% + .45rem);
  width: min(42rem, 80vw);
  left: 50%;
  translate: -50%;
  max-height: calc(100dvh - var(--header-height) - 1.5rem);
  overflow-y: auto;
  overscroll-behavior: contain;
  border: 1px solid #d9cfd6;
  background: var(--signature-ivory);
  border-radius: 1.15rem;
  padding: .6rem;
  box-shadow: 0 14px 34px -14px #35263752;
}

@media (prefers-reduced-motion: no-preference) {
  .floating-panel-enter-active, .floating-panel-leave-active {
    transition: opacity var(--motion-normal), transform var(--motion-normal) var(--ease-enter);
  }
  .floating-panel-enter-from, .floating-panel-leave-to { opacity: 0; transform: translateY(-4px); }
}
</style>
