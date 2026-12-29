import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  buildQuoteQuery,
  parseQuoteQuery,
  describeQuote,
  quantityBandFor,
  buildWhatsAppUrl,
} from './calculatorQuote.ts'

const q = { containerIdx: 0, palletL: 1200, palletW: 1000, total: 9, layers: 1 }

test('query round-trips', () => {
  assert.deepEqual(parseQuoteQuery('?' + buildQuoteQuery(q)), q)
})

test('message is built from known values only', () => {
  assert.equal(
    describeQuote(q),
    "1200 x 1000 mm pallets for a 20' Standard container: 9 pallets per container (1 layer), from the container calculator.",
  )
})

test('rejects missing source, bad numbers and out-of-range values', () => {
  assert.equal(parseQuoteQuery('c=0&pl=1200&pw=1000&n=9&layers=1'), null)
  assert.equal(parseQuoteQuery('source=container-calculator&c=9&pl=1200&pw=1000&n=9&layers=1'), null)
  assert.equal(parseQuoteQuery('source=container-calculator&c=0&pl=12<b>&pw=1000&n=9&layers=1'), null)
  assert.equal(parseQuoteQuery('source=container-calculator&c=0&pl=1200&pw=1000&n=0&layers=1'), null)
})

test('quantity bands', () => {
  assert.equal(quantityBandFor(9), '1-50')
  assert.equal(quantityBandFor(46), '1-50')
  assert.equal(quantityBandFor(60), '51-100')
  assert.equal(quantityBandFor(1200), '1000+')
})

test('WhatsApp link is encoded and goes to the CeyPall number', () => {
  const url = buildWhatsAppUrl({ ...q, containerIdx: 2, total: 40, layers: 2 })
  assert.ok(url.startsWith('https://wa.me/94714711417?text='))
  const text = decodeURIComponent(url.split('text=')[1])
  assert.match(text, /40' High Cube container: 40 pallets per container \(2 layers\)/)
})
