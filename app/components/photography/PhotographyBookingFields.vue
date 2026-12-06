<script setup lang="ts">
import { Minus, Plus } from '@lucide/vue'
import { LIMITS } from '#shared/lead'
import {
  choosePhotography, photographyHours, photographyLocations, photographyProjects,
  PHOTOGRAPHY_MAX_HOURS, PHOTOGRAPHY_MIN_HOURS,
  type PhotographyBookingConfig, type PhotographyLocation,
} from '#shared/photography'
import { availablePhotographyExtras, photographyDirections, type PhotographyExtraId, type PhotographyFormatId } from '#shared/photographyCatalog'

defineProps<{ editable?: boolean }>()
const model = defineModel<PhotographyBookingConfig>({ required: true })
const uid = useId()
const extras = availablePhotographyExtras.filter(extra => extra.id !== 'extra-hour')

function setDirection(event: Event) {
  const direction = (event.target as HTMLSelectElement).value as PhotographyFormatId
  model.value = choosePhotography(model.value, { mode: 'hourly', direction })
}

function step(delta: number) {
  const current = model.value
  if (current.mode !== 'hourly') return
  model.value = { ...current, durationHours: Math.min(PHOTOGRAPHY_MAX_HOURS, Math.max(PHOTOGRAPHY_MIN_HOURS, current.durationHours + delta)) }
}

function setLocation(location: PhotographyLocation) {
  const current = model.value
  model.value = { ...current, location, locationDetails: location === 'other' ? current.locationDetails : '' }
}

function toggleExtra(id: PhotographyExtraId) {
  const current = model.value
  const extras = current.extras.includes(id) ? current.extras.filter(extra => extra !== id) : [...current.extras, id]
  model.value = { ...current, extras }
}
</script>

<template>
  <div class="grid gap-4 text-sm">
    <div v-if="editable && model.mode === 'hourly'">
      <label :for="`${uid}-direction`" class="mb-1.5 block font-semibold">Направление</label>
      <select :id="`${uid}-direction`" class="field-input" :value="model.direction" @change="setDirection">
        <option v-for="direction in photographyDirections" :key="direction.id" :value="direction.id">{{ direction.title }}</option>
      </select>
    </div>
    <div v-if="editable && model.mode === 'project'" class="font-semibold">{{ photographyProjects[model.projectKind] }}</div>
    <div v-if="model.mode === 'hourly'" class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <div>
        <p :id="`${uid}-hours`" class="font-semibold">Продолжительность</p>
        <p class="text-xs text-muted">От 1 до 8 часов</p>
      </div>
      <div class="flex items-center rounded-full border border-border" role="group" :aria-labelledby="`${uid}-hours`">
        <button type="button" class="hour-button" aria-label="Уменьшить продолжительность" :disabled="model.durationHours <= PHOTOGRAPHY_MIN_HOURS" @click="step(-1)">
          <Minus :size="16" aria-hidden="true" />
        </button>
        <output class="min-w-16 text-center tabular-nums" aria-live="polite">{{ photographyHours(model.durationHours) }}</output>
        <button type="button" class="hour-button" aria-label="Увеличить продолжительность" :disabled="model.durationHours >= PHOTOGRAPHY_MAX_HOURS" @click="step(1)">
          <Plus :size="16" aria-hidden="true" />
        </button>
      </div>
    </div>
    <fieldset>
      <legend class="font-semibold">Локация</legend>
      <div class="mt-1.5 flex flex-wrap gap-1.5">
        <label v-for="(label, location) in photographyLocations" :key="location" class="location-chip" :class="{ 'is-selected': model.location === location }">
          <input type="radio" class="sr-only" :name="`${uid}-location`" :checked="model.location === location" @change="setLocation(location)">
          {{ label }}
        </label>
      </div>
      <p v-if="model.location === 'studio'" class="mt-2 text-xs text-muted">Условия аренды студии обсудим отдельно.</p>
      <label v-if="model.location === 'other'" class="mt-2 block">
        <span class="mb-1 block">Подробности о месте <span class="text-muted">(необязательно)</span></span>
        <input class="field-input" :maxlength="LIMITS.text" :value="model.locationDetails" @input="model = { ...model, locationDetails: ($event.target as HTMLInputElement).value }">
      </label>
    </fieldset>
    <fieldset>
      <legend class="font-semibold">Дополнительно</legend>
      <div class="flex flex-wrap gap-x-4">
        <label v-for="extra in extras" :key="extra.id" class="inline-flex min-h-11 cursor-pointer items-center gap-2">
          <input type="checkbox" class="size-4 accent-[#89634e]" :checked="model.extras.includes(extra.id)" @change="toggleExtra(extra.id)">
          {{ extra.title }}
        </label>
      </div>
    </fieldset>
    <label>
      <span class="mb-1 block font-semibold">Пожелания <span class="font-normal text-muted">(необязательно)</span></span>
      <textarea class="field-input min-h-16 resize-y" rows="2" :maxlength="LIMITS.long" placeholder="Расскажите о вашей идее…" :value="model.notes" @input="model = { ...model, notes: ($event.target as HTMLTextAreaElement).value }" />
    </label>
  </div>
</template>

<style scoped>
.hour-button {
  display: grid;
  min-width: 44px;
  min-height: 44px;
  place-items: center;
  border-radius: 50%;
  cursor: pointer;
}
.hour-button:disabled { opacity: .4; cursor: default; }
.location-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding-inline: .85rem;
  border: 1px solid var(--color-border);
  border-radius: 100vw;
  cursor: pointer;
}
.location-chip.is-selected { background: #89634e; border-color: #89634e; color: white; }
.location-chip:has(:focus-visible) { outline: 2px solid var(--color-focus, #72549a); outline-offset: 2px; }
</style>
