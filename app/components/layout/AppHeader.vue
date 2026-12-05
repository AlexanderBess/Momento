<script setup lang="ts">
import { Menu, ShoppingBag } from '@lucide/vue'
import { aboutLink, cartLink } from '~/config/navigation'

defineProps<{ scrolled: boolean; home: boolean }>()
const { count: cartCount } = useCart()
const { drawerOpen, openDrawer } = useSelection()
const { openContact } = useContactPanel()
const cartLabel = computed(() => cartCount.value ? `${cartLink.label}, позиций: ${cartCount.value}` : `${cartLink.label}, пусто`)
const menuOpen = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { menuOpen.value = false })

// Closing the native menu first restores its trigger as the return target of the next dialog.
async function fromMenu(action: () => void) {
  menuOpen.value = false
  await nextTick()
  action()
}
</script>

<template>
  <header class="site-header" :class="{ 'site-header--surface': scrolled || !home }">
    <div class="site-header__bar">
      <AppLogo />
      <nav aria-label="Основная навигация" class="site-header__nav">
        <NavDropdown />
        <NuxtLink :to="aboutLink.to">{{ aboutLink.label }}</NuxtLink>
        <button type="button" aria-haspopup="dialog" @click="openContact()">
          Контакты
        </button>
      </nav>
      <div class="flex items-center gap-1">
        <button
          type="button" class="site-header__cart" :aria-label="cartLabel"
          aria-haspopup="dialog" :aria-expanded="drawerOpen" @click="openDrawer"
        >
          <ShoppingBag class="size-5 lg:hidden" :stroke-width="1.6" aria-hidden="true" />
          <span class="hidden lg:inline">{{ cartLink.label }}</span>
          <span class="site-header__count" aria-hidden="true">{{ cartCount }}</span>
        </button>
        <button
          type="button"
          class="grid size-11 place-items-center rounded-full lg:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-navigation"
          aria-haspopup="dialog"
          aria-label="Открыть меню"
          @click="menuOpen = true"
        >
          <Menu class="size-6" :stroke-width="1.5" aria-hidden="true" />
        </button>
      </div>
    </div>
    <MobileNavigation
      id="mobile-navigation" :open="menuOpen"
      @close="menuOpen = false" @contact="fromMenu(openContact)" @request="fromMenu(openDrawer)"
    />
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  height: var(--header-height);
  flex-shrink: 0;
  color: var(--signature-ink);
}

.site-header__bar {
  position: relative;
  isolation: isolate;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  max-width: calc(var(--container-content) + 2 * var(--gutter));
  margin: auto;
  padding-inline: var(--gutter);
  height: 100%;
}

.site-header__bar::before {
  content: '';
  position: absolute;
  inset: .3rem max(.4rem, calc(var(--gutter) * .35));
  z-index: -1;
  pointer-events: none;

  background: rgb(246 243 237 / 76%);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  border: 1px solid rgb(225 216 208 / 50%);
  border-radius: 1.15rem;
  box-shadow: 0 2px 12px rgb(53 38 55 / 4%);

  transition:
    background-color var(--motion-normal),
    border-color var(--motion-normal),
    box-shadow var(--motion-normal);
}

.site-header--surface .site-header__bar::before {
  background: var(--signature-ivory);
  border-color: #e1d8d0;
  box-shadow: 0 5px 24px -12px #35263752;
}
.site-header__nav { display: none; }
.site-header__cart {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  gap: .65rem;
  border-radius: 3rem;
  font-size: .9rem;
  font-weight: 650;
}
.site-header__count {
  display: grid; place-items: center; min-width: 1.05rem; height: 1.05rem;
  padding-inline: .18rem; border-radius: 2rem; font-size: .64rem; line-height: 1; font-variant-numeric: tabular-nums;
  position: absolute; top: 0; right: 0; color: white; background: var(--signature-lavender);
}
@media (min-width: 1024px) {
  .site-header__nav {
    display: flex; align-items: center; gap: clamp(.75rem, 2vw, 2.6rem);
    margin-left: auto; margin-right: clamp(1rem, 2vw, 2rem);
  }
  .site-header__nav > :is(a,button) {
    display: inline-flex; align-items: center; min-height: 44px;
    font-size: .95rem; font-weight: 600;
  }
  .site-header__nav > :is(a,button):hover { color: var(--signature-lavender); }
  .site-header__cart { padding: .4rem .7rem .4rem 1.35rem; color: white; background: var(--signature-lavender); }
  .site-header__cart:hover { background: var(--color-accent-hover); }
  .site-header__count { position: static; background: #ffffff26; color: white; min-width: 1.75rem; height: 1.75rem; font-size: .83rem; }
}
</style>
