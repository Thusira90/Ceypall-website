import { test } from 'node:test'
import assert from 'node:assert/strict'
import { stripTrailingJunk } from './urlCleanup.ts'

test('strips a trailing bracket left by a Markdown link', () => {
  assert.equal(
    stripTrailingJunk('/blog/how-many-pallets-fit-in-a-container)'),
    '/blog/how-many-pallets-fit-in-a-container',
  )
})

test('strips encoded and stacked punctuation', () => {
  assert.equal(stripTrailingJunk('/contact%29'), '/contact')
  assert.equal(stripTrailingJunk('/products).'), '/products')
  assert.equal(stripTrailingJunk('/heat-treated-pallets",'), '/heat-treated-pallets')
  assert.equal(stripTrailingJunk('/wooden-pallets-galle]'), '/wooden-pallets-galle')
})

test('root stays root', () => {
  assert.equal(stripTrailingJunk('/)'), '/')
})

test('leaves clean paths and inner punctuation alone', () => {
  assert.equal(stripTrailingJunk('/blog/how-many-pallets-fit-in-a-container'), null)
  assert.equal(stripTrailingJunk('/'), null)
  assert.equal(stripTrailingJunk('/euro-pallet.jpg'), null)
  assert.equal(stripTrailingJunk('/a(b)c'), null)
})
