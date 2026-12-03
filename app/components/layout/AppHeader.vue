<script setup lang="ts">
import { Menu, ShoppingBag } from '@lucide/vue'
import { cartLink, mainNavigation } from '~/config/navigation'

/**
 * `scrolled` is driven by a sentinel at the top of the page (see layouts/default.vue)
 * instead of a scroll listener — no work on every scroll frame.
 */
defineProps<{ scrolled: boolean }>()

// The number of saved positions is available after client hydration.
const { count: cartCount } = useCart()
const { drawerOpen, openDrawer } = useSelection()
const cartLabel = computed(() => (cartCount.value ? `${cartLink.label}, позиций: ${cartCount.value}` : `${cartLink.label}, пусто`))

const menuOpen = ref(false)
const menuButton = useTemplateRef<HTMLButtonElement>('menuButton')

function closeMenu({ restoreFocus = true } = {}) {
  menuOpen.value = false
  if (restoreFocus) {
    nextTick(() => {
      if (!menuOpen.value && !drawerOpen.value) menuButton.value?.focus()
    })
  }
}

const route = useRoute()
watch(
  () => route.fullPath,
  () => closeMenu({ restoreFocus: false }),
)
</script>

<template>
  <header
    class="site-header sticky z-40 h-(--header-height) rounded-card border border-border bg-surface transition-shadow duration-(--motion-fast) ease-standard"
    :class="scrolled ? 'shadow-raised' : 'shadow-soft'"
  >
    <div class="flex h-full items-center justify-between gap-1 px-2 sm:gap-3 sm:px-[clamp(0.875rem,2.5vw,2rem)]">
      <AppLogo />

      <nav aria-label="Основная навигация" class="hidden lg:block">
        <ul class="flex items-center gap-1 xl:gap-3">
          <li v-for="item in mainNavigation" :key="item.to">
            <NavDropdown v-if="item.children?.length" :item="item" />
            <NuxtLink
              v-else
              :to="item.to"
              class="inline-flex min-h-11 items-center whitespace-nowrap rounded-button px-2 text-sm font-semibold text-text-secondary transition-colors duration-(--motion-fast) hover:text-accent aria-[current=page]:text-accent"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex shrink-0 items-center gap-1 lg:gap-3">
        <button
          type="button"
          :aria-label="cartLabel"
          aria-haspopup="dialog"
          :aria-expanded="drawerOpen"
          class="relative inline-flex h-(--button-height) min-w-11 items-center justify-center gap-2 rounded-button px-2.5 text-text transition-colors duration-(--motion-button) hover:bg-text/5 lg:bg-accent lg:px-4 lg:text-on-accent lg:hover:bg-accent-hover"
          @click="openDrawer"
        >
          <ShoppingBag class="size-5 shrink-0" :stroke-width="1.5" aria-hidden="true" />
          <span class="hidden whitespace-nowrap text-sm font-semibold lg:inline">{{ cartLink.label }}</span>
          <span class="absolute top-1 right-0 flex w-5 justify-center lg:static" aria-hidden="true">
            <Transition name="cart-badge">
              <span
                v-if="cartCount"
                :key="cartCount"
                class="inline-flex h-[1.125rem] min-w-[1.125rem] items-center justify-center rounded-full bg-accent px-1 text-[0.6875rem] leading-none font-bold text-on-accent tabular-nums lg:bg-on-accent lg:text-accent"
              >
                {{ cartCount }}
              </span>
            </Transition>
          </span>
        </button>

        <button
          ref="menuButton"
          type="button"
          class="inline-flex size-11 items-center justify-center rounded-button text-text transition-colors duration-(--motion-fast) hover:bg-text/5 lg:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-navigation"
          aria-label="Открыть меню"
          @click="menuOpen = !menuOpen && !drawerOpen"
        >
          <Menu class="size-6" :stroke-width="1.5" aria-hidden="true" />
        </button>
      </div>
    </div>

    <MobileNavigation id="mobile-navigation" :open="menuOpen" @close="closeMenu()" />
  </header>
</template>

<style scoped>
.site-header {
  top: 0.75rem;
  margin: 0.75rem max(0.75rem, calc((100% - var(--container-content)) / 2)) 0;
}

/* The counter pops in when it appears or changes. */
.cart-badge-enter-active {
  transition:
    transform var(--motion-normal) var(--ease-enter),
    opacity var(--motion-normal) var(--ease-standard);
}

.cart-badge-enter-from {
  opacity: 0;
  transform: scale(0.9);
}

@media (prefers-reduced-motion: reduce) {
  .cart-badge-enter-from {
    opacity: 1;
    transform: none;
  }
}
</style>
