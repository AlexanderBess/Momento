<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'
import type { NavItem } from '~/types/navigation'

/**
 * Desktop header dropdown (disclosure pattern: a button that shows a list of links).
 * The category link remains independently navigable. Outside clicks, Escape,
 * focus leaving and route changes close the disclosure.
 * Arrow keys / Home / End move between links.
 */
const props = defineProps<{ item: NavItem }>()

const open = ref(false)

const root = useTemplateRef<HTMLDivElement>('root')
const trigger = useTemplateRef<HTMLButtonElement>('trigger')
const panelId = useId()

function hide({ restoreFocus = false } = {}) {
  open.value = false
  if (restoreFocus) trigger.value?.focus()
}

function links(): HTMLAnchorElement[] {
  return Array.from(root.value?.querySelectorAll<HTMLAnchorElement>('[data-nav-dropdown-link]') ?? [])
}

async function focusLink(index: number) {
  open.value = true
  await nextTick()
  const list = links()
  if (!list.length) return
  list[(index + list.length) % list.length]?.focus()
}

function onTriggerKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    focusLink(0)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    focusLink(-1)
  }
}

function onPanelKeydown(event: KeyboardEvent) {
  const list = links()
  const current = list.indexOf(document.activeElement as HTMLAnchorElement)
  const moves: Record<string, number> = {
    ArrowDown: current + 1,
    ArrowUp: current - 1,
    Home: 0,
    End: -1,
  }
  const target = moves[event.key]
  if (target === undefined) return
  event.preventDefault()
  focusLink(target)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && !event.defaultPrevented && open.value) {
    event.preventDefault()
    hide({ restoreFocus: root.value?.contains(document.activeElement) })
  }
}

// Tabbing out of the trigger + panel closes the menu.
function onFocusOut(event: FocusEvent) {
  const next = event.relatedTarget as Node | null
  if (open.value && !root.value?.contains(next)) hide()
}

function onDocumentPointerDown(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) hide()
}

watch(open, (isOpen) => {
  if (!import.meta.client) return
  if (isOpen) {
    document.addEventListener('pointerdown', onDocumentPointerDown)
    document.addEventListener('keydown', onKeydown)
  } else {
    document.removeEventListener('pointerdown', onDocumentPointerDown)
    document.removeEventListener('keydown', onKeydown)
  }
})

const route = useRoute()
watch(
  () => route.fullPath,
  () => hide(),
)

const sectionActive = computed(() => route.path === props.item.to || route.path.startsWith(`${props.item.to}/`))

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div
    ref="root"
    class="relative flex items-center"
    @focusout="onFocusOut"
  >
    <NuxtLink
      :to="item.to"
      class="inline-flex min-h-11 items-center whitespace-nowrap rounded-button py-2 ps-2 text-sm font-semibold transition-colors duration-(--motion-fast) hover:text-accent"
      :class="sectionActive ? 'text-accent' : 'text-text-secondary'"
      @click="hide()"
    >
      {{ item.label }}
    </NuxtLink>
    <button
      ref="trigger"
      type="button"
      class="inline-flex size-11 items-center justify-center rounded-button transition-colors duration-(--motion-fast) hover:bg-accent-soft hover:text-accent"
      :class="open || sectionActive ? 'text-accent' : 'text-text-secondary'"
      :aria-expanded="open"
      :aria-controls="panelId"
      :aria-label="`Разделы категории «${item.label}»`"
      @click="open = !open"
      @keydown="onTriggerKeydown"
    >
      <ChevronDown
        class="size-3.5 motion-safe:transition-transform motion-safe:duration-(--motion-fast) ease-standard"
        :class="open && 'rotate-180'"
        :stroke-width="1.75"
        aria-hidden="true"
      />
    </button>

    <Transition
      enter-active-class="transition-[opacity,translate] duration-(--motion-fast) ease-enter"
      leave-active-class="transition-[opacity,translate] duration-(--motion-fast) ease-standard"
      enter-from-class="opacity-0 -translate-y-1"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <div v-show="open" :id="panelId" :inert="!open" class="absolute top-full left-0 w-64 pt-2 motion-reduce:translate-y-0" @keydown="onPanelKeydown">
        <div class="rounded-card border border-border/70 bg-surface p-2 shadow-soft">
          <ul>
            <li v-for="child in item.children" :key="child.to">
              <NuxtLink
                :to="child.to"
                data-nav-dropdown-link
                class="group block rounded-button px-3.5 py-3 transition-colors duration-(--motion-fast) hover:bg-bg focus-visible:bg-bg aria-[current=page]:bg-bg"
                @click="hide({ restoreFocus: true })"
              >
                <span class="block text-sm font-medium text-text">{{ child.label }}</span>
                <span v-if="child.description" class="mt-0.5 block text-[0.8125rem] leading-snug text-muted">
                  {{ child.description }}
                </span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </Transition>
  </div>
</template>
