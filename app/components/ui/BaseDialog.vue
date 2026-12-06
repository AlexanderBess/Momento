<script setup lang="ts">
import { X } from '@lucide/vue'

/**
 * Modal dialog on top of the native <dialog>: focus trap, Esc, inert background and top layer
 * come from the browser. Bottom sheet on phones, centred card (radius 20px) from `sm` up.
 * Closes on Esc, on the close button and on a click on the backdrop.
 */
const props = withDefaults(
  defineProps<{
    title: string
    /** Visually hide the title (it still labels the dialog). */
    hideTitle?: boolean
    size?: 'sm' | 'md' | 'lg'
    editorial?: boolean
    /**
     * Esc / ✕ / backdrop do not close the dialog but emit `close-request` — the owner decides
     * (e.g. an editor with unsaved changes asks first).
     */
    guarded?: boolean
  }>(),
  { hideTitle: false, size: 'md', guarded: false },
)

const emit = defineEmits<{ 'close-request': [] }>()

const open = defineModel<boolean>('open', { required: true })
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const uid = useId()

/** Whether the native dialog is actually shown — drives the shared scroll lock. */
const shown = ref(false)
useScrollLock(shown)
let returnFocus: HTMLElement | null = null

function show(el: HTMLDialogElement) {
  if (props.editorial && document.activeElement instanceof HTMLElement) returnFocus = document.activeElement
  el.showModal()
  shown.value = true
}

function restoreFocus() {
  const target = returnFocus
  returnFocus = null
  if (target?.isConnected && !document.querySelector('dialog[open]')) target.focus({ preventScroll: true })
}

watch(shown, (value, _, onCleanup) => {
  if (!value || !props.editorial || !window.visualViewport || !dialog.value) return
  const viewport = window.visualViewport
  const el = dialog.value
  const resize = () => el.style.setProperty('--dialog-viewport-height', `${viewport.height}px`)
  resize()
  viewport.addEventListener('resize', resize)
  onCleanup(() => {
    viewport.removeEventListener('resize', resize)
    el.style.removeProperty('--dialog-viewport-height')
  })
})

watch(
  open,
  (value) => {
    const el = dialog.value
    if (!el) return
    if (value && !el.open) {
      show(el)
    } else if (!value && el.open) {
      el.close()
      // Release the scroll lock now — the `close` event is asynchronous and not guaranteed.
      shown.value = false
      restoreFocus()
    }
  },
  { flush: 'post' },
)

onMounted(() => {
  if (open.value && dialog.value) show(dialog.value)
})

function onClose() {
  // The `close` event is dispatched asynchronously. If the dialog was reopened in the meantime
  // (close → open again quickly), this event is stale and must not close the new session.
  if (dialog.value?.open) return
  shown.value = false
  open.value = false
  restoreFocus()
}

function requestClose() {
  if (props.guarded) emit('close-request')
  else open.value = false
}

function onCancel(event: Event) {
  event.preventDefault()
  requestClose()
}

/* Backdrop click: the click target is the <dialog> itself only outside its content box. */
function onClick(event: MouseEvent) {
  if (event.target === dialog.value) requestClose()
}

defineExpose({ el: dialog })
</script>

<template>
  <dialog
    ref="dialog"
    class="base-dialog"
    :class="[`size-${props.size}`, { 'base-dialog--editorial': editorial }]"
    :aria-labelledby="`${uid}-title`"
    @cancel="onCancel"
    @close="onClose"
    @click="onClick"
  >
    <div class="dialog-layout flex max-h-[inherit] flex-col">
      <header class="flex shrink-0 items-start justify-between gap-4 px-5 pt-5 pb-3 sm:px-7 sm:pt-6">
        <h2 :id="`${uid}-title`" :class="hideTitle ? 'sr-only' : 'font-display text-[1.75rem] leading-tight'">
          <slot name="title">{{ title }}</slot>
        </h2>
        <button
          type="button"
          :autofocus="editorial || undefined"
          class="-mt-1 -mr-2 ml-auto inline-flex size-11 shrink-0 items-center justify-center rounded-full text-text transition-colors hover:bg-text/6"
          aria-label="Закрыть"
          @click="requestClose"
        >
          <X class="size-5" :stroke-width="1.75" aria-hidden="true" />
        </button>
      </header>
      <div v-if="editorial && $slots.aside" class="dialog-aside"><slot name="aside" /></div>
      <div class="dialog-body min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 sm:px-7 sm:pb-7">
        <slot />
      </div>
      <footer v-if="$slots.footer" class="shrink-0 border-t border-border px-5 py-4 sm:px-7">
        <slot name="footer" />
      </footer>
    </div>
  </dialog>
</template>

<style scoped>
.base-dialog {
  margin: auto auto 0;
  width: 100%;
  max-width: 100%;
  max-height: 92svh;
  border-radius: var(--radius-modal) var(--radius-modal) 0 0;
  background-color: var(--color-bg);
  color: var(--color-text);
  box-shadow: 0 24px 60px -20px rgb(41 39 36 / 0.45);
  overflow: hidden;
  padding: 0;
}

@media (min-width: 640px) {
  .base-dialog {
    margin: auto;
    width: calc(100% - 2.5rem);
    max-height: min(88svh, 52rem);
    border-radius: var(--radius-modal);
  }

  .base-dialog.size-sm {
    max-width: 28rem;
  }

  .base-dialog.size-md {
    max-width: 40rem;
  }

  .base-dialog.size-lg {
    max-width: 58rem;
  }
}

.base-dialog::backdrop {
  background-color: rgb(41 39 36 / 0.45);
}

@media (prefers-reduced-motion: no-preference) {
  .base-dialog[open] {
    animation: dialog-in 420ms var(--ease-enter);
  }

  .base-dialog[open]::backdrop {
    animation: backdrop-in 300ms var(--ease-standard);
  }
}

@keyframes dialog-in {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}

@keyframes backdrop-in {
  from {
    opacity: 0;
  }
}

.base-dialog--editorial { background: #f6efe5; }
.base-dialog--editorial .dialog-aside { position: relative; min-height: 0; overflow: hidden; }
.base-dialog--editorial .dialog-body { padding-top: .25rem; padding-bottom: 1rem; }
.base-dialog--editorial footer { padding-bottom: max(.75rem, env(safe-area-inset-bottom)); }

@media (max-width: 767px) {
  .base-dialog--editorial .dialog-aside {
    flex: 0 0 clamp(0px, calc((var(--dialog-viewport-height, 100dvh) - 28rem) * .36), 8rem);
  }
  .base-dialog--editorial .dialog-body { padding-top: .75rem; }
}

@media (max-width: 639px) {
  .base-dialog.base-dialog--editorial {
    margin: 0 auto auto;
    height: min(100dvh, var(--dialog-viewport-height, 100dvh));
    max-height: 100dvh;
    border-radius: 0;
  }
  .base-dialog--editorial .dialog-layout { height: 100%; }
  .base-dialog--editorial header { padding-top: max(1rem, env(safe-area-inset-top)); }
}

@media (max-width: 767px) and (max-height: 600px) {
  .base-dialog--editorial .dialog-aside { display: none; }
}

@media (min-width: 768px) {
  .base-dialog.base-dialog--editorial { height: min(85dvh, var(--dialog-viewport-height, 85dvh), 39rem); max-height: none; }
  .base-dialog--editorial .dialog-layout {
    display: grid;
    height: 100%;
    grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr);
    grid-template-rows: auto minmax(0, 1fr) auto;
  }
  .base-dialog--editorial :is(header, .dialog-body, footer) { grid-column: 2; }
  .base-dialog--editorial header { grid-row: 1; }
  .base-dialog--editorial .dialog-body { grid-row: 2; }
  .base-dialog--editorial footer { grid-row: 3; }
  .base-dialog--editorial .dialog-aside { grid-column: 1; grid-row: 1 / -1; }
}

@media (prefers-reduced-motion: no-preference) {
  .base-dialog--editorial[open] { animation-duration: 220ms; }
  .base-dialog--editorial[open]::backdrop { animation-duration: 200ms; }
}
</style>
