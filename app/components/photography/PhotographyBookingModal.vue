<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { describePhotography, PHOTOGRAPHY_QUOTE, type PhotographyBookingConfig } from '#shared/photography'
import { photographyGraduation, photographyHero, photographyStories } from '~/config/photography'

const open = defineModel<boolean>('open', { required: true })
const model = defineModel<PhotographyBookingConfig>({ required: true })
const props = defineProps<{ order: ReturnType<typeof usePhotographyOrder> }>()
const pending = ref(false)

const photo = computed(() => {
  const config = model.value
  if (config.mode === 'project') {
    return config.projectKind === 'graduation' ? photographyGraduation : { ...photographyHero.portrait, label: undefined }
  }
  return photographyStories.find(story => story.id === config.direction) ?? { ...photographyHero.portrait, label: undefined }
})
const position = computed(() => describePhotography(model.value))

function close() {
  if (!pending.value) open.value = false
}

async function finish(checkout: boolean) {
  if (pending.value) return
  pending.value = true
  try {
    if (checkout) {
      await props.order.submitWith(async () => {
        open.value = false
        await nextTick()
      })
    } else if (await props.order.addToSelection() !== 'cancelled') {
      open.value = false
    }
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <BaseDialog v-model:open="open" title="Ваша история." editorial size="lg" guarded @close-request="close">
    <template #title>
      <span class="ph-modal-title">
        <span class="ph-eyebrow">MOMENTO</span>
        {{ model.mode === 'project' ? position.subtitle : 'Ваша история.' }}
      </span>
    </template>
    <template #aside>
      <div v-if="open" class="ph-modal-photo" :class="{ 'ph-modal-photo--family': model.direction === 'family' }">
        <PhotographyFrame :image="photo.image" :position="`var(--ph-preview-position, ${photo.position ?? 'center'})`" ratio="fill" sizes="420px" eager />
        <span v-if="photo.label" class="ph-image-label">{{ photo.label }}</span>
        <span class="ph-modal-photo__title">{{ position.subtitle }}</span>
      </div>
    </template>
    <p class="mb-3 text-sm text-muted">{{ model.mode === 'project' ? 'Расскажите о проекте. Продолжительность и стоимость обсудим вместе.' : 'Настройте фотосессию под себя.' }}</p>
    <fieldset :disabled="pending">
      <legend class="sr-only">Параметры съёмки</legend>
      <PhotographyBookingFields v-model="model" />
    </fieldset>
    <template #footer>
      <div class="ph-modal-summary" aria-live="polite">
        <p>{{ position.subtitle }}</p>
        <p>{{ position.details.join(' · ') }}</p>
        <strong>{{ position.price === null ? PHOTOGRAPHY_QUOTE : `${formatRub(position.price)}${position.pricePartial ? ' + стоимость опций по запросу' : ''}` }}</strong>
      </div>
      <div class="ph-modal-actions">
        <button class="ph-button" type="button" :aria-disabled="pending" @click="finish(true)">К оформлению заявки <ArrowRight :size="16" aria-hidden="true" /></button>
        <button class="ph-button ph-button--outline" type="button" :aria-disabled="pending" @click="finish(false)">Добавить в мою подборку</button>
      </div>
    </template>
  </BaseDialog>
</template>
