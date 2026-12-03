<script setup lang="ts">
import { Camera, MapPin, MessageCircle, Send } from '@lucide/vue'
import type { Component } from 'vue'
import { brand, type SocialNetwork } from '~/config/brand'
import { footerNavigation, legalLinks } from '~/config/navigation'

const { contacts, socials, legal } = brand
const year = new Date().getFullYear()

const phoneHref = contacts.phone ? `tel:${contacts.phone.replace(/[^\d+]/g, '')}` : null
const hasContacts = Boolean(contacts.phone || contacts.email || contacts.city || contacts.workingHours)
const socialIcons: Partial<Record<SocialNetwork, Component>> = {
  telegram: Send,
  instagram: Camera,
  whatsapp: MessageCircle,
}
const legalLine = [legal.companyName, legal.inn && `ИНН ${legal.inn}`, legal.ogrn && `ОГРН ${legal.ogrn}`]
  .filter(Boolean)
  .join(' · ')
</script>

<template>
  <footer class="border-t border-border bg-surface">
    <div class="editorial-grid container-page gap-y-8 py-10 md:py-12">
      <div class="col-span-4 flex flex-col gap-3 lg:col-span-6">
        <AppLogo class="self-start" />
        <p class="font-display text-xl text-text">{{ brand.tagline }}</p>
        <p class="flex items-center gap-2 text-sm text-muted">
          <MapPin class="size-4 shrink-0 text-accent" :stroke-width="1.75" aria-hidden="true" />
          {{ brand.region }}
        </p>

        <address v-if="hasContacts" class="mt-2 flex flex-col gap-1.5 text-sm not-italic">
          <a v-if="contacts.phone && phoneHref" :href="phoneHref" class="inline-flex min-h-11 w-fit items-center font-semibold hover:text-accent">{{ contacts.phone }}</a>
          <a v-if="contacts.email" :href="`mailto:${contacts.email}`" class="w-fit hover:text-accent">{{ contacts.email }}</a>
          <span v-if="contacts.city" class="text-muted">{{ contacts.city }}</span>
          <span v-if="contacts.workingHours" class="text-muted">{{ contacts.workingHours }}</span>
        </address>

        <ul v-if="socials.length" class="grid max-w-sm grid-cols-2 gap-x-3 gap-y-1 text-sm">
          <li v-for="social in socials" :key="social.network">
            <component
              :is="social.url ? 'a' : 'span'"
              v-bind="social.url ? { href: social.url, target: '_blank', rel: 'noopener noreferrer' } : {}"
              class="inline-flex min-h-11 items-center gap-2 rounded-button"
              :class="social.url && 'hover:text-accent'"
            >
              <span class="inline-flex size-8 shrink-0 items-center justify-center rounded-button border border-border text-accent" aria-hidden="true">
                <component :is="socialIcons[social.network]" v-if="socialIcons[social.network]" class="size-4" :stroke-width="1.75" />
                <span v-else class="text-[0.625rem] font-bold">{{ social.network.toUpperCase() }}</span>
              </span>
              <span class="flex min-w-0 flex-col">
                <span class="font-semibold">{{ social.label }}</span>
                <span class="text-xs text-muted">{{ social.handle }}</span>
              </span>
            </component>
          </li>
        </ul>
      </div>

      <nav v-for="group in footerNavigation" :key="group.title" :aria-label="group.title" class="col-span-2 lg:col-span-3">
        <h2 class="text-sm font-semibold">{{ group.title }}</h2>
        <ul class="mt-1 flex flex-col">
          <li v-for="link in group.links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="inline-flex min-h-11 items-center text-sm text-text-secondary transition-colors duration-(--motion-fast) hover:text-accent"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>

    <div class="container-page flex flex-col justify-between border-t border-border/70 py-3 text-xs text-muted md:flex-row md:items-center">
      <p>© {{ year }} {{ brand.name }}<template v-if="legalLine"> · {{ legalLine }}</template></p>
      <ul class="flex flex-wrap gap-x-6 gap-y-2">
        <li v-for="link in legalLinks" :key="link.to">
          <NuxtLink :to="link.to" class="inline-flex min-h-11 items-center underline-offset-4 hover:text-text hover:underline">
            {{ link.label }}
          </NuxtLink>
        </li>
      </ul>
    </div>
  </footer>
</template>
