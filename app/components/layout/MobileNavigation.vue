<script setup lang="ts">
import { ShoppingBag, X } from '@lucide/vue'
import { aboutLink, cartLink } from '~/config/navigation'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: []; contact: []; request: [] }>()
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const shown = ref(false)
useScrollLock(shown)

watch(() => props.open, (open) => {
  const el = dialog.value
  if (!el) return
  if (open && !el.open) el.showModal()
  else if (!open && el.open) el.close()
  shown.value = open
})

function onClose() {
  if (dialog.value?.open) return
  shown.value = false
  if (props.open) emit('close')
}

let desktop: MediaQueryList | undefined
const closeOnDesktop = () => { if (desktop?.matches && props.open) emit('close') }
onMounted(() => {
  desktop = window.matchMedia('(min-width: 1024px)')
  desktop.addEventListener('change', closeOnDesktop)
})
onBeforeUnmount(() => desktop?.removeEventListener('change', closeOnDesktop))
</script>

<template>
  <dialog
    ref="dialog" class="mobile-nav" aria-label="Меню"
    @cancel.prevent="emit('close')" @close="onClose" @click.self="emit('close')"
  >
    <div class="mobile-nav__inner">
      <div class="flex min-h-(--header-height) items-center justify-between">
        <AppLogo @click="emit('close')" />
        <button type="button" autofocus class="grid size-11 place-items-center rounded-full" aria-label="Закрыть меню" @click="emit('close')">
          <X class="size-6" :stroke-width="1.5" aria-hidden="true" />
        </button>
      </div>
      <nav aria-label="Основная навигация">
        <ServiceMenuTiles @select="emit('close')" />
        <div class="mobile-nav__links">
          <NuxtLink :to="aboutLink.to" @click="emit('close')">{{ aboutLink.label }}</NuxtLink>
          <button type="button" aria-haspopup="dialog" @click="emit('contact')">Контакты</button>
          <button type="button" aria-haspopup="dialog" @click="emit('request')">
            <ShoppingBag class="size-4" aria-hidden="true" /> {{ cartLink.label }}
          </button>
        </div>
      </nav>
    </div>
  </dialog>
</template>

<style scoped>
.mobile-nav {
  width: 100%; max-width: none; max-height: 100dvh; margin: 0;
  padding: 0; color: var(--signature-ink); background: var(--signature-ivory);
  border-radius: 0 0 1.25rem 1.25rem; overflow-y: auto; overscroll-behavior: contain;
}
.mobile-nav::backdrop { background: rgb(48 39 44 / 34%); }
.mobile-nav__inner { padding: 0 var(--gutter) max(1rem, env(safe-area-inset-bottom)); }
.mobile-nav__links {
  display: flex; align-items: start; flex-direction: column; padding-top: .6rem;
  margin-top: .8rem; border-top: 1px solid #d9ced6;
}
.mobile-nav__links > * { display: inline-flex; align-items: center; gap: .5rem; min-height: 44px; font-weight: 600; }
@media (prefers-reduced-motion: no-preference) {
  @starting-style { .mobile-nav[open] { opacity: 0; transform: translateY(-6px); } }
  .mobile-nav[open] { transition: opacity var(--motion-normal), transform var(--motion-normal) var(--ease-enter); }
}
</style>
