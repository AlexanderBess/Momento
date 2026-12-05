import { METHOD_LABELS, validateContact, type ContactResponse } from '#shared/contact-request'
import { deliverInquiry, readInquiry, validRequestKey } from '../utils/inquiry'

export default defineEventHandler(async (event) => {
  const reply = (status: number, response: ContactResponse) => {
    setResponseStatus(event, status)
    return response
  }
  const input = await readInquiry(event, 'contact', 16 * 1024)
  if ('status' in input) return reply(input.status, { ok: false, reason: input.status === 429 ? 'rate-limited' : 'rejected' })
  const { body } = input
  if (!validRequestKey(body.idempotencyKey) || body.website) return reply(400, { ok: false, reason: 'rejected' })
  const version = String(useRuntimeConfig(event).public.contactConsentVersion).trim()
  const parsed = validateContact(body, version)
  if (!parsed.ok) return reply(422, { ok: false, reason: 'invalid', fields: parsed.fields })
  if (!version) return reply(503, { ok: false, reason: 'not-configured' })
  const { details } = parsed
  const result = await deliverInquiry(event, {
    kind: 'contact', key: body.idempotencyKey, fingerprint: JSON.stringify(details),
    messages: reference => [[
      `Обсуждение идеи · ${reference}`,
      details.name && `Имя: ${details.name}`,
      `${METHOD_LABELS[details.contactMethod]}: ${details.contactValue}`,
      details.comment && `Комментарий: ${details.comment}`,
      `Страница: ${details.sourcePage}`,
      `Согласие: ${version} · ${new Date().toISOString()}`,
    ].filter(Boolean).join('\n')],
  })
  return reply(result.status, result.response)
})
