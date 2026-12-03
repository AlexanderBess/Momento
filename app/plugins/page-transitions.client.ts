import type { TransitionPreset } from '~/types/service'

/**
 * Page transitions — the single place that decides how a route change looks.
 *
 * Mechanics: Nuxt's built-in View Transitions integration (`experimental.viewTransition` in
 * nuxt.config) wraps every page-changing navigation — header, dropdown, in-page links, Back /
 * Forward — in `document.startViewTransition()` and holds the snapshot until the new page has
 * rendered (page:finish). It already skips:
 *   - navigations that keep the same page (hash / query changes, cart and modal state);
 *   - the initial load and hydration;
 *   - `prefers-reduced-motion: reduce` (the page simply switches);
 *   - browser swipe-back gestures that animate on their own (Safari);
 *   - browsers without the API (instant switch, nothing breaks).
 *
 * The destination's service metadata is kept for the non-blocking progress indicator.
 */
export default defineNuxtPlugin(() => {
  const router = useRouter()
  const target = usePageTransitionTarget()

  router.beforeEach((to) => {
    const preset: TransitionPreset = to.meta.service ?? 'neutral'
    target.value = preset
  })
})
