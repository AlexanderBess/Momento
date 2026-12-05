<script setup lang="ts">
import { brand } from '~/config/brand'

defineProps<{ footer?: boolean }>()
</script>

<template>
  <NuxtLink
    to="/"
    class="signature-logo"
    :class="{ 'signature-logo--footer': footer }"
    :aria-label="`${brand.name} — на главную`"
  >
    <span class="signature-monogram" aria-hidden="true">
      <svg viewBox="0 0 56 52" fill="none" focusable="false">
        <path d="M12 10H3v37h10m27 0h10V19" stroke="currentColor" stroke-width="1.9" />
        <text x="26.5" y="36" text-anchor="middle" fill="currentColor" font-size="32" font-family="var(--font-serif)">M</text>
      </svg>
      <BrandMark class="signature-monogram__star" />
    </span>
    <span class="signature-logo__type">
      <span class="signature-logo__word">{{ brand.name }}</span>
      <span class="signature-logo__line">{{ brand.positioning }}</span>
    </span>
  </NuxtLink>
</template>

<style scoped>
.signature-logo {
  display: inline-flex;
  flex: none;
  align-items: center;
  min-height: 44px;
  gap: .65rem;
  color: inherit;
}

.signature-monogram {
  position: relative;
  width: 2.25rem;
}

.signature-monogram__star {
  position: absolute;
  right: 0;
  top: 0;
  width: 24%;
  color: var(--signature-lavender);
}

.signature-logo__type { display: grid; gap: .35rem; }

.signature-logo__word {
  font: 500 clamp(1.02rem, 1.75vw, 1.55rem)/1 var(--font-serif);
  letter-spacing: .3em;
}

.signature-logo__line {
  font-size: clamp(.46rem, .59vw, .61rem);
  line-height: 1.3;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: .14em;
}

.signature-logo--footer .signature-monogram__star { color: var(--signature-gold); }

@media (min-width: 640px) {
  .signature-monogram { width: clamp(2.5rem, 3.6vw, 3.25rem); }
}

@media (max-width: 639px) {
  .signature-logo:not(.signature-logo--footer) .signature-logo__line { display: none; }
}
</style>
