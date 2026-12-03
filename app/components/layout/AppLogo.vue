<script setup lang="ts">
import { brand } from '~/config/brand'
</script>

<template>
  <NuxtLink
    to="/"
    class="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xs text-text transition-opacity duration-(--motion-fast) hover:opacity-75"
    :aria-label="`${brand.name} — на главную`"
  >
    <BrandMark class="size-5 shrink-0 text-accent" />
    <span class="flex flex-col gap-0.5">
      <span class="text-[1.125rem] leading-none font-bold tracking-[0.26em]">{{ brand.name }}</span>
      <span class="text-[0.5625rem] leading-none font-bold tracking-[0.2em] text-accent">ПОДАРКИ И ВПЕЧАТЛЕНИЯ</span>
    </span>
  </NuxtLink>
</template>
