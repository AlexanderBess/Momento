type Wave = {
  draw: (elapsed: number) => void
  showStill: () => void
}

const minFrameInterval = 1000 / 30 - 0.5 // Allow for display refresh timer jitter.

export function useLivingFlow() {
  const available = ref(false)
  const paused = ref(false)
  const waves = new Map<Element, Wave>()
  const visible = new Set<Element>()
  let observer: IntersectionObserver | undefined
  let desktop: MediaQueryList | undefined
  let motion: MediaQueryList | undefined
  let frame: number | undefined
  let lastDraw: number | undefined
  let elapsed = 0

  function stop() {
    if (frame !== undefined) window.cancelAnimationFrame(frame)
    frame = undefined
    lastDraw = undefined
  }

  function canAnimate() {
    return available.value && !paused.value && !document.hidden
  }

  function draw(now: number) {
    frame = undefined
    if (!canAnimate() || !visible.size) {
      stop()
      return
    }

    if (lastDraw === undefined || now - lastDraw >= minFrameInterval) {
      elapsed += Math.min(now - (lastDraw ?? now), 80) / 1000
      lastDraw = now
      for (const element of visible) {
        const wave = waves.get(element)
        if (!wave) continue
        try {
          wave.draw(elapsed)
        }
        catch {
          wave.showStill()
          unregister(element)
        }
      }
    }
    reconcile()
  }

  function reconcile() {
    if (!canAnimate()) {
      stop()
      for (const wave of waves.values()) wave.showStill()
    }
    else if (!visible.size) {
      stop()
    }
    else if (frame === undefined) {
      frame = window.requestAnimationFrame(draw)
    }
  }

  function unregister(element: Element) {
    observer?.unobserve(element)
    waves.delete(element)
    visible.delete(element)
    syncPreferences()
  }

  function register(element: Element, wave: Wave) {
    waves.set(element, wave)
    if (observer) {
      observer.observe(element)
      syncPreferences()
    }
    return () => unregister(element)
  }

  function syncPreferences() {
    available.value = Boolean(observer && desktop?.matches && motion?.matches && waves.size)
    reconcile()
  }

  function cleanup() {
    stop()
    observer?.disconnect()
    observer = undefined
    desktop?.removeEventListener?.('change', syncPreferences)
    motion?.removeEventListener?.('change', syncPreferences)
    document.removeEventListener('visibilitychange', reconcile)
    visible.clear()
    available.value = false
    for (const wave of waves.values()) wave.showStill()
  }

  watch(paused, reconcile, { flush: 'sync' })
  onMounted(() => {
    if (typeof window.IntersectionObserver !== 'function'
      || typeof window.requestAnimationFrame !== 'function'
      || typeof window.cancelAnimationFrame !== 'function'
      || typeof window.matchMedia !== 'function') return

    try {
      desktop = window.matchMedia('(min-width: 768px)')
      motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
      desktop.addEventListener('change', syncPreferences)
      motion.addEventListener('change', syncPreferences)
      document.addEventListener('visibilitychange', reconcile)
      observer = new IntersectionObserver((entries) => {
        if (!observer) return
        for (const entry of entries) {
          if (entry.isIntersecting && waves.has(entry.target)) visible.add(entry.target)
          else visible.delete(entry.target)
        }
        reconcile()
      })
      for (const element of waves.keys()) observer.observe(element)
      syncPreferences()
    }
    catch {
      cleanup()
    }
  })
  onBeforeUnmount(cleanup)

  return { available, paused, register }
}
