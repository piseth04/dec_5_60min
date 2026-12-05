import assert from 'node:assert/strict'
import test from 'node:test'
import { formatUSD, groupPrice } from '../src/pricing.js'

test('group price uses whole travelers and retains cents', () => {
  assert.equal(formatUSD(groupPrice(2050, 3)), 'US$61.50')
  assert.equal(formatUSD(groupPrice(800, 1)), 'US$8')
  for (const count of ['', 0, -1, 1.5, Infinity, Number.MAX_SAFE_INTEGER]) {
    assert.equal(groupPrice(800, count), null)
  }
})
