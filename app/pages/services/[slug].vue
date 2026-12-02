<script setup lang="ts">
import { findPublicService } from '~/config/services'

// Development placeholders use this route until they get their own pages.
definePageMeta({
  validate: (route) => findPublicService(String(route.params.slug))?.availability === 'development',
})

const route = useRoute()
const service = computed(() => findPublicService(String(route.params.slug))!)
</script>

<template>
  <PageStub :title="service.title" :description="service.summary" eyebrow="Услуга · страница в разработке">
    <template #actions>
      <BaseButton to="/#services" variant="ghost">Все услуги</BaseButton>
    </template>
  </PageStub>
</template>
