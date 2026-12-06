import { todayIso, validateLead, type LeadResponse } from '#shared/lead'
import { deliverInquiry, readInquiry, validRequestKey } from '../utils/inquiry'
import { leadMessageBlocks, preparePhotographyLeadItems, preparePhotobookLeadItems, sanitizeLead, splitMessages } from '../utils/leadMessage'

export default defineEventHandler(async (event) => {
  const reply = (status: number, response: LeadResponse) => {
    setResponseStatus(event, status)
    return response
  }
  const input = await readInquiry(event, 'lead', 128 * 1024)
  if ('status' in input) return reply(input.status, { ok: false, reason: 'rejected' })
  const { body } = input
  if (!validRequestKey(body.idempotencyKey) || body.website) return reply(400, { ok: false, reason: 'rejected' })
  if ((body.consent as { personalData?: unknown } | null)?.personalData !== true) {
    return reply(422, { ok: false, reason: 'invalid', fields: { consent: 'Нужно согласие на обработку персональных данных' } })
  }
  const lead = sanitizeLead(body)
  if (!lead) return reply(400, { ok: false, reason: 'rejected' })
  const items = preparePhotobookLeadItems(lead.items)
  if (!items) {
    return reply(422, { ok: false, reason: 'invalid', fields: { items: 'Проверьте параметры фотокниги в подборке.' } })
  }
  const prepared = preparePhotographyLeadItems(items)
  if (!prepared) {
    return reply(422, { ok: false, reason: 'invalid', fields: { items: 'Проверьте параметры фотосъёмки в подборке.' } })
  }
  lead.items = prepared
  const yesterday = todayIso(new Date(Date.now() - 24 * 60 * 60 * 1000))
  const fields = validateLead({ ...lead, consent: lead.consent.personalData }, yesterday)
  if (Object.keys(fields).length) return reply(422, { ok: false, reason: 'invalid', fields })
  const result = await deliverInquiry(event, {
    kind: 'lead', key: lead.idempotencyKey,
    // Checkout regenerates its consent timestamp on retry. Match the actual outbound content.
    fingerprint: JSON.stringify(leadMessageBlocks(lead, '')),
    messages: number => splitMessages(leadMessageBlocks(lead, number)),
  })
  return reply(result.status, result.response)
})
