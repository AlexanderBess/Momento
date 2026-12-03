<script setup lang="ts">
import { NuxtLink } from '#components'
import { ArrowRight } from '@lucide/vue'

type Variant = 'primary' | 'secondary' | 'ghost' | 'text'
type Size = 'md' | 'lg'

const props = withDefaults(
  defineProps<{
    /** Internal route or external URL — renders a link. Without it, a <button>. */
    to?: string
    variant?: Variant
    size?: Size
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    /** Stretch to full width (useful on mobile). */
    block?: boolean
  }>(),
  { to: undefined, variant: 'primary', size: 'md', type: 'button', disabled: false, block: false },
)

const variantClass: Record<Variant, string> = {
  primary: 'bg-accent text-on-accent hover:bg-accent-hover active:bg-accent-active',
  secondary: 'bg-transparent text-accent ring-1 ring-inset ring-accent hover:bg-accent-soft',
  ghost: 'bg-transparent text-text hover:bg-text/5',
  text: 'text-accent underline-offset-4 hover:text-accent-hover hover:underline',
}

const sizeClass: Record<Size, string> = {
  md: 'min-h-(--button-height) px-6 text-sm',
  lg: 'min-h-(--button-height) px-8 text-[0.9375rem]',
}

const classes = computed(() => [
  'group/button inline-flex shrink-0 select-none items-center justify-center gap-2 rounded-button font-semibold tracking-[0.01em]',
  'transition-[background-color,color,translate,scale] duration-(--motion-button) ease-standard',
  // Microinteraction: 1px lift on hover (pointer devices only), gentle press on tap/click.
  'motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50',
  variantClass[props.variant],
  props.variant === 'text' ? 'min-h-11 text-sm' : sizeClass[props.size],
  props.block && 'w-full',
])
</script>

<template>
  <NuxtLink v-if="to && !disabled" :to="to" :class="classes">
    <slot />
    <span
      v-if="$slots.icon || variant === 'text'"
      class="inline-flex motion-safe:transition-transform motion-safe:duration-(--motion-fast) ease-standard motion-safe:group-hover/button:translate-x-1"
      aria-hidden="true"
    >
      <slot name="icon"><ArrowRight class="size-4" /></slot>
    </span>
  </NuxtLink>
  <button v-else :type="type" :disabled="disabled" :class="classes">
    <slot />
    <span
      v-if="$slots.icon || variant === 'text'"
      class="inline-flex motion-safe:transition-transform motion-safe:duration-(--motion-fast) ease-standard motion-safe:group-hover/button:translate-x-1"
      aria-hidden="true"
    >
      <slot name="icon"><ArrowRight class="size-4" /></slot>
    </span>
  </button>
</template>
