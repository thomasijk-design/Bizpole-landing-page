// Tracking hooks. Fires Meta Pixel (if the base pixel is installed) and pushes to dataLayer (GTM).
// Standard events: Search, Lead. Custom: ModalOpened, ModalAbandoned, LeadError.
const STANDARD = new Set(['Search', 'Lead', 'ViewContent'])

export function track(event, params = {}) {
  try {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event: `tm_${event}`, ...params })
    if (typeof window.fbq === 'function') {
      window.fbq(STANDARD.has(event) ? 'track' : 'trackCustom', event, params)
    }
    if (import.meta.env.DEV) console.debug('[track]', event, params)
  } catch {
    /* tracking must never break the page */
  }
}

// Carry ad params (utm_*, fbclid, etc.) through to the lead payload.
export function adParams() {
  const out = {}
  try {
    new URLSearchParams(window.location.search).forEach((v, k) => {
      if (/^(utm_|fbclid|gclid|ad|adset|campaign)/i.test(k)) out[k] = v
    })
  } catch {}
  return out
}

export function initialBrand() {
  try {
    return new URLSearchParams(window.location.search).get('brand') || ''
  } catch {
    return ''
  }
}

// Submit lead. Set VITE_LEAD_ENDPOINT to a real URL; without it, this resolves after a short delay (prototype).
export async function submitLead(payload) {
  const url = import.meta.env.VITE_LEAD_ENDPOINT
  if (!url) {
    await new Promise((r) => setTimeout(r, 900))
    if (import.meta.env.DEV) console.debug('[lead:mock]', payload)
    return { ok: true }
  }
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Lead submit failed')
  return { ok: true }
}
