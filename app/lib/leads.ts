import type { LeadRequest, LeadResponse } from '#shared/lead'
import type { ContactDetails, ContactResponse } from '#shared/contact-request'

type ContactSubmission = ContactDetails & { idempotencyKey: string; website: string }

export function submitLead(lead: LeadRequest) { return postInquiry('/api/leads', lead) }
export function submitContact(details: ContactSubmission) { return postInquiry('/api/contact', details) }

function postInquiry(path: '/api/leads', payload: LeadRequest): Promise<LeadResponse>
function postInquiry(path: '/api/contact', payload: ContactSubmission): Promise<ContactResponse>
async function postInquiry(path: string, payload: LeadRequest | ContactSubmission): Promise<LeadResponse | ContactResponse> {
  try {
    const response = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(30000),
    })
    const data = (await response.json().catch(() => null)) as LeadResponse | ContactResponse | null
    if (data && typeof data.ok === 'boolean') {
      if (data.ok && response.ok && typeof data.requestNumber === 'string') return data
      if (!data.ok) return data
    }
    return { ok: false, reason: response.status === 404 ? 'not-configured' : 'rejected' }
  } catch {
    return { ok: false, reason: 'network' }
  }
}
