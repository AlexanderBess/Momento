import { Buffer } from 'node:buffer'
import { createHash } from 'node:crypto'
import type { H3Event } from 'h3'
import type { LeadResponse } from '#shared/lead'

export const validRequestKey = (key: unknown): key is string =>
  typeof key === 'string' && /^[A-Za-z0-9_-]{8,80}$/.test(key)

const attempts = new Map<string, { until: number; count: number }>()
const RATE_WINDOW = 10 * 60 * 1000
const MAX_ENTRIES = 8192

/** Use the socket peer. A trusted reverse proxy can apply a more granular upstream policy. */
function allowAttempt(event: H3Event, kind: string) {
  const now = Date.now()
  const key = kind + ':' + (getRequestIP(event) ?? 'unknown')
  let entry = attempts.get(key)
  if (!entry || entry.until <= now) {
    for (const [ip, value] of attempts) if (value.until <= now) attempts.delete(ip)
    if (attempts.size >= MAX_ENTRIES) return false
    entry = { until: now + RATE_WINDOW, count: 0 }
    attempts.set(key, entry)
  }
  return ++entry.count <= 30
}

/** Bound retained bytes even for chunked requests without a declared Content-Length. */
export async function readInquiry(event: H3Event, kind: 'contact' | 'lead', limit: number):
Promise<{ body: Record<string, unknown> } | { status: number }> {
  if (!allowAttempt(event, kind)) {
    setHeader(event, 'Retry-After', RATE_WINDOW / 1000)
    return { status: 429 }
  }
  if (Number(getHeader(event, 'content-length') ?? 0) > limit) return { status: 413 }
  if (getHeader(event, 'content-type')?.split(';')[0]?.trim().toLowerCase() !== 'application/json') return { status: 415 }
  const reader = getRequestWebStream(event)?.getReader()
  if (!reader) return { status: 400 }
  try {
    const chunks: Buffer[] = []
    let size = 0
    while (true) {
      const chunk = await reader.read()
      if (chunk.done) break
      size += chunk.value.byteLength
      if (size <= limit) chunks.push(Buffer.from(chunk.value))
    }
    if (size > limit) return { status: 413 }
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
    if (!body || typeof body !== 'object' || Array.isArray(body)) return { status: 400 }
    return { body }
  } catch {
    return { status: 400 }
  } finally {
    reader.releaseLock()
  }
}

type Delivery = { status: number; response: LeadResponse }
const failed = (status: number, reason: 'delivery-failed' | 'not-configured' | 'rejected'): Delivery =>
  ({ status, response: { ok: false, reason } })

// No message contents, contacts or credentials in the cache. Entries expire after 24 h in this process.
const deliveries = new Map<string, { digest: string; until: number; result: Promise<Delivery> }>()

function requestNumber(now = new Date()) {
  const pad = (n: number) => String(n).padStart(2, '0')
  const date = `${String(now.getFullYear()).slice(2)}${pad(now.getMonth() + 1)}${pad(now.getDate())}`
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const suffix = [...crypto.getRandomValues(new Uint8Array(4))].map(b => alphabet[b % alphabet.length]).join('')
  return `MO-${date}-${suffix}`
}

export async function deliverInquiry(event: H3Event, options: {
  kind: 'contact' | 'lead'
  key: string
  fingerprint: string
  messages: (reference: string) => string[]
}): Promise<Delivery> {
  const now = Date.now()
  const key = options.kind + ':' + options.key
  for (const [k, value] of deliveries) if (value.until <= now) deliveries.delete(k)
  const digest = createHash('sha256').update(options.fingerprint).digest('hex')
  const known = deliveries.get(key)
  if (known) return known.digest === digest ? known.result : failed(409, 'rejected')
  const { telegramBotToken, telegramChatId, telegramApiBase } = useRuntimeConfig(event)
  if (!telegramBotToken || !telegramChatId) return failed(503, 'not-configured')
  if (deliveries.size >= MAX_ENTRIES) return failed(503, 'delivery-failed')

  async function send(): Promise<Delivery> {
    const reference = requestNumber()
    try {
      for (const text of options.messages(reference)) {
        const response = await fetch(`${telegramApiBase}/bot${telegramBotToken}/sendMessage`, {
          method: 'POST', redirect: 'error',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: telegramChatId, text, disable_web_page_preview: true,
            ...(options.kind === 'lead' ? { parse_mode: 'HTML' } : {}),
          }),
          signal: AbortSignal.timeout(10000),
        })
        if (!response.ok || (await response.json()).ok !== true) return failed(502, 'delivery-failed')
      }
      return { status: 200, response: { ok: true, requestNumber: reference } }
    } catch {
      return failed(502, 'delivery-failed')
    }
  }
  const result = send()
  deliveries.set(key, { digest, until: now + 24 * 60 * 60 * 1000, result })
  const outcome = await result
  if (!outcome.response.ok) deliveries.delete(key)
  return outcome
}
