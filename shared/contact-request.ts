import { LIMITS, phoneDigits, type LeadFailureReason } from './lead'

export const CONTACT_METHODS = ['telegram', 'vk', 'max', 'phone'] as const
export type ContactMethod = typeof CONTACT_METHODS[number]
export const METHOD_LABELS: Record<ContactMethod, string> = {
  telegram: 'Telegram', vk: 'ВКонтакте', max: 'MAX', phone: 'Телефон',
}

export interface ContactDetails {
  name?: string
  contactMethod: ContactMethod
  contactValue: string
  comment?: string
  sourcePage: string
  consent: { personalData: boolean; version: string }
}

export type ContactErrors = Partial<Record<'name' | 'contactMethod' | 'contactValue' | 'comment' | 'consent', string>>
export type ContactResponse =
  | { ok: true; requestNumber: string }
  | { ok: false; reason: LeadFailureReason | 'rate-limited'; fields?: ContactErrors }

/** Only route names can leave the site. Strip queries, fragments and unknown or user-specific paths. */
export function internalSource(value: unknown): string {
  if (typeof value !== 'string') return '/'
  const path = value.split(/[?#]/, 1)[0]?.replace(/\/$/, '')
  return path && /^\/(?:about|checkout|contacts|faq|portfolio|privacy|services\/(?:photography|photobooks(?:\/(?:personal|graduation))?|personal-games|personal-adventures|photo-gifts|booth|photozones))$/.test(path) ? path : '/'
}

function normalizePhone(value: string): string | null {
  if (!/^\+?[\d ()-]+$/.test(value)) return null
  const digits = phoneDigits(value)
  if (digits.length < 10 || digits.length > 15) return null
  if (!value.startsWith('+') && /^8\d{10}$/.test(digits)) return '+7' + digits.slice(1)
  return value.startsWith('+') ? '+' + digits : digits
}

function contactFor(method: ContactMethod | undefined, value: string): string | null {
  if (!value || value.length > LIMITS.text) return null
  if (method === 'vk') {
    return /^https:\/\/(?:www\.|m\.)?vk\.com\/[a-z\d_][a-z\d_.]{1,63}\/?$/i.test(value) ? value : null
  }
  if (method === 'telegram' && /^@[a-z][a-z\d_]{4,31}$/i.test(value)) return value
  return normalizePhone(value)
}

const CONTACT_HINTS: Record<ContactMethod, string> = {
  telegram: 'Укажите @username в Telegram или номер телефона.',
  vk: 'Укажите ссылку на профиль в формате https://vk.com/имя.',
  max: 'Укажите номер телефона в MAX (от 10 до 15 цифр).',
  phone: 'Укажите номер телефона (от 10 до 15 цифр).',
}

/** Validate the original types before constructing the notification or acknowledging consent. */
export function validateContact(body: Record<string, unknown>, expectedVersion: string):
  { ok: true; details: ContactDetails } | { ok: false; fields: ContactErrors } {
  const fields: ContactErrors = {}
  const method = CONTACT_METHODS.find(value => value === body.contactMethod)
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const comment = typeof body.comment === 'string' ? body.comment.trim() : ''
  const contact = contactFor(method, typeof body.contactValue === 'string' ? body.contactValue.trim() : '')
  const consent = body.consent as Partial<ContactDetails['consent']> | null
  if (body.name !== undefined && (typeof body.name !== 'string' || name.length > LIMITS.name || /[\r\n]/.test(name))) {
    fields.name = 'Укажите имя в одну строку, до 80 символов.'
  }
  if (body.comment !== undefined && (typeof body.comment !== 'string' || comment.length > LIMITS.long)) {
    fields.comment = 'Сократите сообщение до 1500 символов.'
  }
  if (!method) fields.contactMethod = 'Выберите способ связи.'
  if (!contact && method) fields.contactValue = CONTACT_HINTS[method]
  if (consent?.personalData !== true) fields.consent = 'Нужно согласие на обработку персональных данных.'
  else if (consent.version !== expectedVersion) fields.consent = 'Обновите страницу и подтвердите актуальную версию согласия.'
  if (!method || !contact || Object.keys(fields).length) return { ok: false, fields }
  return { ok: true, details: {
    name, comment, contactMethod: method, contactValue: contact, sourcePage: internalSource(body.sourcePage),
    consent: { personalData: true, version: expectedVersion },
  } }
}
