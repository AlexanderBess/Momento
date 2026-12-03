<script setup lang="ts">
import { publicServices } from '~/config/services'

// Development placeholders use this route until they get their own pages.
definePageMeta({
  validate: (route) => publicServices.some((service) =>
    service.availability === 'development' && service.href === `/services/${route.params.slug}`,
  ),
})

const route = useRoute()
const service = computed(() => publicServices.find((service) => service.href === `/services/${route.params.slug}`)!)
</script>

<template>
  <PageStub :title="service.title" :description="service.summary" eyebrow="Услуга · страница в разработке">
    <template #actions>
      <BaseButton to="/#services" variant="ghost">Все услуги</BaseButton>
    </template>
  </PageStub>
</template>
