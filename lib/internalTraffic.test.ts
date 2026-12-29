import { test, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { syncInternalFlagFromUrl, isInternalDevice, INTERNAL_STORAGE_KEY } from './internalTraffic.ts'

const store = new Map<string, string>()
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  },
})

beforeEach(() => store.clear())

test('?internal=on marks the device, ?internal=off clears it', () => {
  assert.equal(isInternalDevice(), false)
  syncInternalFlagFromUrl('?internal=on')
  assert.equal(store.get(INTERNAL_STORAGE_KEY), '1')
  assert.equal(isInternalDevice(), true)
  syncInternalFlagFromUrl('?utm_source=x')
  assert.equal(isInternalDevice(), true, 'unrelated params leave the flag alone')
  syncInternalFlagFromUrl('?internal=off')
  assert.equal(isInternalDevice(), false)
})

test('other values do nothing', () => {
  syncInternalFlagFromUrl('?internal=yes')
  assert.equal(isInternalDevice(), false)
})
