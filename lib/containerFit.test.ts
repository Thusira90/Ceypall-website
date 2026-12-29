// Run with: npm test  (Node 22.6+ strips the TypeScript types natively)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CONTAINERS, PALLETS, palletsPerLayer, stackLayers, LOADING_CLEARANCE_MM } from './containerFit.ts'

// Expected single-layer counts with 50 mm loading clearance. Every figure
// quoted in site copy must match this table.
const EXPECTED: Record<string, number[]> = {
  //                 1200x1000, 1200x800, 1219x1016, 1100x1100
  "20' Standard": [9, 11, 9, 10],
  "40' Standard": [20, 23, 20, 20],
  "40' High Cube": [20, 23, 20, 20],
}

test('clearance is 50 mm', () => {
  assert.equal(LOADING_CLEARANCE_MM, 50)
})

for (const c of CONTAINERS) {
  PALLETS.slice(0, 4).forEach((p, i) => {
    test(`${c.label} / ${p.label}`, () => {
      assert.equal(palletsPerLayer(c, p.lengthMm, p.widthMm).count, EXPECTED[c.label][i])
    })
  })
}

test('custom zero size returns 0', () => {
  assert.equal(palletsPerLayer(CONTAINERS[0], 0, 0).count, 0)
})

test('stacking uses usable height', () => {
  // 2393 - 50 = 2343; 150 + 1000 = 1150 → 2 layers
  assert.equal(stackLayers(CONTAINERS[0], 1150, true), 2)
  assert.equal(stackLayers(CONTAINERS[0], 1150, false), 1)
})
