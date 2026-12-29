// Carries a container-calculator result into the quote form (via URL query)
// and into a prefilled WhatsApp message.
//
// Only numbers travel in the URL. The form rebuilds the message text from
// the known container list, so a crafted link can't inject arbitrary text
// into the enquiry.

import { CONTAINERS } from './containerFit.ts'

export const CALCULATOR_SOURCE = 'container-calculator'
export const WHATSAPP_NUMBER = '94714711417'

export interface CalculatorQuote {
  containerIdx: number
  palletL: number
  palletW: number
  /** Pallets per container (all layers). */
  total: number
  layers: number
}

export function describeQuote(q: CalculatorQuote): string {
  const container = CONTAINERS[q.containerIdx]
  const layerText = q.layers === 1 ? '1 layer' : `${q.layers} layers`
  return `${q.palletL} x ${q.palletW} mm pallets for a ${container.label} container: ${q.total} pallets per container (${layerText}), from the container calculator.`
}

export function buildQuoteQuery(q: CalculatorQuote): string {
  const params = new URLSearchParams({
    source: CALCULATOR_SOURCE,
    c: String(q.containerIdx),
    pl: String(q.palletL),
    pw: String(q.palletW),
    n: String(q.total),
    layers: String(q.layers),
  })
  return params.toString()
}

function intIn(value: string | null, min: number, max: number): number | null {
  if (value === null || !/^\d+$/.test(value)) return null
  const n = Number(value)
  return n >= min && n <= max ? n : null
}

/** Returns null unless every parameter is present and within sane bounds. */
export function parseQuoteQuery(search: string): CalculatorQuote | null {
  const params = new URLSearchParams(search)
  if (params.get('source') !== CALCULATOR_SOURCE) return null
  const containerIdx = intIn(params.get('c'), 0, CONTAINERS.length - 1)
  const palletL = intIn(params.get('pl'), 100, 5000)
  const palletW = intIn(params.get('pw'), 100, 5000)
  const total = intIn(params.get('n'), 1, 1000)
  const layers = intIn(params.get('layers'), 1, 20)
  if (containerIdx === null || palletL === null || palletW === null || total === null || layers === null) {
    return null
  }
  return { containerIdx, palletL, palletW, total, layers }
}

/** Maps a pallet count onto the quote form's quantity bands. */
export function quantityBandFor(count: number): '1-50' | '51-100' | '101-500' | '501-1000' | '1000+' {
  if (count <= 50) return '1-50'
  if (count <= 100) return '51-100'
  if (count <= 500) return '101-500'
  if (count <= 1000) return '501-1000'
  return '1000+'
}

export function buildWhatsAppUrl(q: CalculatorQuote): string {
  const text = `Hi CeyPall, I need a quote for ${describeQuote(q)}`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}
