<script setup lang="ts">
import { ArrowRight, CircleCheck } from '@lucide/vue'
import { CONTACT_METHODS, METHOD_LABELS, validateContact, type ContactErrors, type ContactMethod } from '#shared/contact-request'
import { LIMITS } from '#shared/lead'
import { brand } from '~/config/brand'
import { createId } from '~/lib/ids'
import { submitContact } from '~/lib/leads'

const labels: Record<ContactMethod, [string, string]> = {
  telegram: ['Ваш Telegram', '@username или номер телефона'],
  vk: ['Ссылка на ваш профиль', 'https://vk.com/…'],
  max: ['Телефон в MAX', '+7 …'],
  phone: ['Ваш телефон', '+7 …'],
}
const fallback = brand.socials.find(link => link.network === 'telegram')?.url
const { contactOpen } = useContactPanel()
const route = useRoute()
const config = useRuntimeConfig()
const uid = useId()
const form = useTemplateRef<HTMLFormElement>('form')
const success = useTemplateRef<HTMLButtonElement>('success')
const name = ref('')
const method = ref<ContactMethod>('telegram')
const emptyContacts = () => ({ telegram: '', vk: '', max: '', phone: '' })
const contacts = ref(emptyContacts())
const comment = ref('')
const consent = ref(false)
const website = ref('')
const sending = ref(false)
const received = ref(false)
const attempted = ref(false)
const failure = ref('')
const serverErrors = ref<ContactErrors>({})
const details = computed(() => ({
  name: name.value, contactMethod: method.value, contactValue: contacts.value[method.value], comment: comment.value,
  sourcePage: route.path, consent: { personalData: consent.value, version: config.public.contactConsentVersion },
}))
const validated = computed(() => validateContact(details.value, config.public.contactConsentVersion))
const errors = computed<ContactErrors>(() => ({
  ...(!validated.value.ok && attempted.value ? validated.value.fields : {}), ...serverErrors.value,
}))
let retry: { fingerprint: string; key: string } | undefined

watch(details, () => {
  failure.value = ''
  serverErrors.value = {}
})
watch(() => route.path, () => { contactOpen.value = false })
watch(contactOpen, (open) => {
  if (!open && received.value) received.value = false
})

async function focusError() {
  await nextTick()
  form.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
}

async function send() {
  if (sending.value || received.value) return
  attempted.value = true
  failure.value = ''
  serverErrors.value = {}
  if (!validated.value.ok) return focusError()
  const payload = validated.value.details
  const fingerprint = JSON.stringify(payload)
  if (retry?.fingerprint !== fingerprint) retry = { key: createId('idea'), fingerprint }
  sending.value = true
  const response = await submitContact({ ...payload, idempotencyKey: retry.key, website: website.value })
  sending.value = false
  if (!response.ok) {
    if (response.fields) {
      serverErrors.value = response.fields
      await focusError()
    } else if (response.reason === 'rate-limited') {
      failure.value = 'Слишком много попыток. Попробуйте позже.'
    } else if (response.reason === 'not-configured') {
      failure.value = 'Приём сообщений через форму временно недоступен.'
    } else {
      failure.value = 'Не удалось подтвердить доставку. Попробуйте отправить сообщение ещё раз.'
    }
    return
  }
  received.value = true
  retry = undefined
  name.value = comment.value = website.value = ''
  method.value = 'telegram'
  contacts.value = emptyContacts()
  consent.value = attempted.value = false
  await nextTick()
  if (contactOpen.value) success.value?.focus()
}
</script>

<template>
  <BaseDialog
    v-model:open="contactOpen"
    class="contact-panel"
    :class="{ 'contact-panel--received': received }"
    :title="received ? 'У каждой истории есть начало.' : 'Давайте обсудим вашу идею.'"
  >
    <template #title>
      <span aria-hidden="true" class="contact-mark">MOMENTO</span>
      <span v-if="!received" class="contact-title">Давайте обсудим <em>вашу идею.</em></span>
      <span v-else class="sr-only">У каждой истории есть начало.</span>
    </template>
    <div v-if="received" class="contact-receipt" role="status">
      <CircleCheck aria-hidden="true" :size="46" :stroke-width="1.25" />
      <p class="contact-title" aria-hidden="true">У каждой истории <em>есть начало.</em></p>
      <p>Спасибо за обращение! Мы свяжемся с вами выбранным способом.</p>
      <button ref="success" type="button" class="contact-submit" @click="contactOpen = false">Продолжить знакомство</button>
    </div>
    <form v-else ref="form" novalidate :aria-busy="sending" @submit.prevent="send">
      <p class="contact-intro">Оставьте свои контакты, и мы свяжемся с вами удобным способом.</p>
      <fieldset class="contact-fields" :disabled="sending">
        <div>
          <label :for="`${uid}-name`">Как к вам обращаться? <span>(необязательно)</span></label>
          <input
:id="`${uid}-name`" v-model="name" class="contact-input" autocomplete="given-name" placeholder="Ваше имя"
                 :maxlength="LIMITS.name" :aria-invalid="!!errors.name" :aria-describedby="errors.name ? `${uid}-name-error` : undefined">
          <p v-if="errors.name" :id="`${uid}-name-error`" class="contact-error">{{ errors.name }}</p>
        </div>
        <fieldset>
          <legend>Как вам удобнее общаться?</legend>
          <div class="contact-methods">
            <label v-for="channel in CONTACT_METHODS" :key="channel" :class="{ selected: method === channel }">
              <input v-model="method" :name="`${uid}-method`" type="radio" :value="channel" required>
              {{ METHOD_LABELS[channel] }}
            </label>
          </div>
        </fieldset>
        <div>
          <label :for="`${uid}-contact`">{{ labels[method][0] }} *</label>
          <input
:id="`${uid}-contact`" :key="method" v-model="contacts[method]" class="contact-input"
                 :type="method === 'max' || method === 'phone' ? 'tel' : method === 'vk' ? 'url' : 'text'"
                 :autocomplete="method === 'phone' || method === 'max' ? 'tel' : 'off'" autocapitalize="off"
                 :placeholder="labels[method][1]" :maxlength="LIMITS.text" required
                 :aria-invalid="!!errors.contactValue" :aria-describedby="errors.contactValue ? `${uid}-contact-error` : undefined">
          <p v-if="errors.contactValue" :id="`${uid}-contact-error`" class="contact-error">{{ errors.contactValue }}</p>
        </div>
        <div>
          <label :for="`${uid}-comment`">Расскажите о своей идее <span>(необязательно)</span></label>
          <textarea
:id="`${uid}-comment`" v-model="comment" class="contact-input" rows="3" :maxlength="LIMITS.long"
                    placeholder="Например, хочу подготовить необычный подарок…" :aria-invalid="!!errors.comment"
                    :aria-describedby="errors.comment ? `${uid}-comment-error` : undefined" />
          <p v-if="errors.comment" :id="`${uid}-comment-error`" class="contact-error">{{ errors.comment }}</p>
        </div>
        <div class="sr-only" aria-hidden="true" inert>
          <label :for="`${uid}-website`">Сайт</label>
          <input :id="`${uid}-website`" v-model="website" type="text" autocomplete="off" tabindex="-1">
        </div>
        <div>
          <label class="contact-consent">
            <input
v-model="consent" type="checkbox" required :aria-invalid="!!errors.consent"
                   :aria-describedby="errors.consent ? `${uid}-consent-error` : undefined">
            <span>Согласен(на) на обработку персональных данных в соответствии с
              <NuxtLink to="/privacy" target="_blank" rel="noopener">политикой</NuxtLink>.</span>
          </label>
          <p v-if="errors.consent" :id="`${uid}-consent-error`" class="contact-error">{{ errors.consent }}</p>
        </div>
        <p v-if="failure" class="contact-error" role="alert">{{ failure }}
          <a v-if="fallback" :href="fallback" target="_blank" rel="noopener">Написать в Telegram</a>
        </p>
        <button class="contact-submit" type="submit" :disabled="sending">
          {{ sending ? 'Отправляем…' : 'Отправить сообщение' }} <ArrowRight aria-hidden="true" :size="17" />
        </button>
      </fieldset>
      <span class="sr-only" role="status">{{ sending ? 'Отправляем сообщение' : attempted && Object.keys(errors).length ? 'Проверьте отмеченные поля' : '' }}</span>
    </form>
  </BaseDialog>
</template>

<style scoped>
.base-dialog.contact-panel {
  --panel-accent: var(--da-lavender, #72549a);
  width: min(100%, 32.5rem);
  max-height: 94dvh;
  background: #f6f3ed;
  color: #30272c;
  padding-bottom: env(safe-area-inset-bottom);
  border: 1px solid #d9c8e3;
  border-radius: 1.4rem 1.4rem 0 0;
}
.contact-panel::backdrop { background: rgb(45 34 43 / 52%); }
.contact-panel :deep(header) { align-items: flex-start; }
.contact-mark { display: block; margin-bottom: .4rem; color: var(--panel-accent); font: 700 .65rem/1.4 var(--font-sans); letter-spacing: .24em; }
.contact-title { display: block; font: 500 clamp(1.95rem, 4vw, 2.45rem)/1.04 var(--font-serif); letter-spacing: -.045em; }
.contact-title em { display: block; color: var(--panel-accent); }
.contact-intro { margin: 0 0 1.15rem; color: #62545c; font-size: 1rem; }
.contact-fields { display: grid; gap: .8rem; }
.contact-fields, .contact-fields fieldset { min-width: 0; }
.contact-fields label, .contact-fields legend { font-size: .875rem; }
.contact-fields label > span:not(:only-child) { color: #62545c; }
.contact-input { display: block; width: 100%; padding: .65rem .8rem; min-height: 44px; border: 1px solid #af9cae; border-radius: .65rem; background: #fffbf6; font-size: 1rem; }
textarea.contact-input { resize: vertical; }
.contact-input[aria-invalid='true'] { border-color: var(--color-error); }
.contact-methods { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .45rem; margin-top: .45rem; }
.contact-methods label { display: flex; align-items: center; gap: .55rem; min-height: 48px; padding: .65rem; border: 1px solid #af9cae; border-radius: .65rem; cursor: pointer; }
.contact-methods .selected { border-color: var(--panel-accent); background: #e9e0ed; }
.contact-methods input, .contact-consent input { accent-color: var(--panel-accent); flex: none; }
.contact-consent { display: flex; align-items: flex-start; gap: .65rem; cursor: pointer; }
.contact-consent input { width: 1.1rem; height: 1.1rem; margin-top: .16rem; }
.contact-panel a { text-decoration: underline; text-underline-offset: .17em; }
.contact-submit { display: flex; align-items: center; justify-content: center; gap: .55rem; width: 100%; min-height: 48px; padding: .75rem 1rem; border-radius: 2rem; background: var(--panel-accent); color: white; font-weight: 650; cursor: pointer; }
.contact-submit:disabled { cursor: wait; }
.contact-error { color: var(--color-error); font-size: .85rem; margin-top: .25rem; }
.contact-receipt { display: grid; justify-items: center; gap: 1.35rem; text-align: center; padding-block: .5rem 1.5rem; }
.contact-receipt svg { color: var(--color-photobooks-deep); }
.contact-panel--received { background: radial-gradient(ellipse at 100% 100%, #ebdfed, transparent 55%), #f6f3ed; }
.contact-panel--received .contact-mark { margin-top: .45rem; }
@media (min-width: 640px) {
  .base-dialog.contact-panel { max-width: 32.5rem; max-height: min(94dvh, 55rem); border-radius: 1.4rem; }
}
@media (prefers-reduced-motion: no-preference) {
  .contact-panel[open], .contact-panel[open]::backdrop { animation-duration: 210ms; }
}
</style>
