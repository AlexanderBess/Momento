<script setup lang="ts">
import { ChevronDown, X } from '@lucide/vue'
import { brand } from '~/config/brand'
import { cartLink, mainNavigation } from '~/config/navigation'

/**
 * Mobile menu built on the native <dialog> element:
 * showModal() gives a focus trap, inert background, Esc to close and the top layer for free.
 */
const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()

const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const shown = ref(false)
useScrollLock(shown)

// Which section (by its `to`) has its sub-list expanded; one at a time, reset on every close.
const expanded = ref<string | null>(null)
const toggle = (to: string) => {
  expanded.value = expanded.value === to ? null : to
}
const sectionId = (to: string) => `mobile-nav${to.replace(/\W+/g, '-')}`

watch(
  () => props.open,
  (open) => {
    const el = dialog.value
    if (!el) return
    if (open && !el.open) {
      el.showModal()
      shown.value = true
    } else if (!open) {
      if (el.open) el.close()
      shown.value = false
      expanded.value = null
    }
  },
)

function onClose() {
  if (dialog.value?.open) return
  shown.value = false
  expanded.value = null
  if (props.open) emit('close')
}

// The dialog is hidden from lg up (CSS). If the viewport crosses that breakpoint while the
// menu is open (tablet rotation, window resize), close it — otherwise the page would stay inert.
let desktopQuery: MediaQueryList | null = null
const onBreakpoint = (event: MediaQueryListEvent) => {
  if (event.matches && props.open) emit('close')
}

onMounted(() => {
  desktopQuery = window.matchMedia('(min-width: 1024px)')
  desktopQuery.addEventListener('change', onBreakpoint)
})

onBeforeUnmount(() => {
  desktopQuery?.removeEventListener('change', onBreakpoint)
})
</script>

<template>
  <dialog
    ref="dialog"
    class="mobile-nav m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-text lg:hidden"
    aria-label="Меню"
    @cancel.prevent="emit('close')"
    @close="onClose"
  >
    <div class="container-page flex h-(--header-height) items-center justify-between">
      <AppLogo @click="emit('close')" />
      <button
        type="button"
        autofocus
        class="-mr-2 inline-flex size-11 items-center justify-center rounded-button transition-colors duration-(--motion-fast) hover:bg-text/5"
        aria-label="Закрыть меню"
        @click="emit('close')"
      >
        <X class="size-6" :stroke-width="1.5" aria-hidden="true" />
      </button>
    </div>

    <nav aria-label="Основная навигация" class="container-page flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain pt-6 pb-8">
      <ul class="flex flex-col">
        <li v-for="item in mainNavigation" :key="item.to" class="border-b border-border/70">
          <div class="flex items-center">
            <NuxtLink
              :to="item.to"
              class="flex min-h-14 min-w-0 flex-1 items-center py-2 text-base font-semibold aria-[current=page]:text-accent"
              @click="emit('close')"
            >
              {{ item.label }}
            </NuxtLink>
            <button
              v-if="item.children?.length"
              type="button"
              class="inline-flex size-11 shrink-0 items-center justify-center rounded-button text-accent hover:bg-accent-soft"
              :aria-label="`Разделы категории «${item.label}»`"
              :aria-expanded="expanded === item.to"
              :aria-controls="sectionId(item.to)"
              @click="toggle(item.to)"
            >
              <ChevronDown
                class="size-5 motion-safe:transition-transform motion-safe:duration-(--motion-fast) ease-standard"
                :class="expanded === item.to && 'rotate-180'"
                aria-hidden="true"
              />
            </button>
          </div>
          <Transition
            enter-active-class="motion-safe:transition-[opacity,translate] motion-safe:duration-(--motion-fast) ease-standard"
            enter-from-class="motion-safe:opacity-0 motion-safe:-translate-y-1"
          >
            <ul v-if="item.children?.length" v-show="expanded === item.to" :id="sectionId(item.to)" class="pb-2 ps-3">
              <li v-for="child in item.children" :key="child.to">
                <NuxtLink
                  :to="child.to"
                  class="flex min-h-11 items-center rounded-button px-2 text-sm text-text-secondary hover:bg-accent-soft hover:text-accent aria-[current=page]:text-accent"
                  @click="emit('close')"
                >
                  {{ child.label }}
                </NuxtLink>
              </li>
            </ul>
          </Transition>
        </li>
      </ul>

      <div class="mt-auto pt-10">
        <BaseButton :to="cartLink.to" size="lg" block @click="emit('close')">{{ cartLink.label }}</BaseButton>
        <p class="mt-4 text-center text-sm text-muted">{{ brand.region }}</p>
      </div>
    </nav>
  </dialog>
</template>

<style scoped>
.mobile-nav[open] {
  display: flex;
  flex-direction: column;
}

.mobile-nav::backdrop {
  background: transparent;
}

@media (prefers-reduced-motion: no-preference) {
  .mobile-nav {
    transition:
      opacity var(--motion-fast) var(--ease-standard),
      transform var(--motion-fast) var(--ease-enter),
      overlay var(--motion-fast) allow-discrete,
      display var(--motion-fast) allow-discrete;
    opacity: 0;
    transform: translateY(-8px);
  }

  .mobile-nav[open] {
    opacity: 1;
    transform: none;
  }

  @starting-style {
    .mobile-nav[open] {
      opacity: 0;
      transform: translateY(-8px);
    }
  }
}
</style>
