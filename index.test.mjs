import test from 'node:test'
import assert from 'node:assert/strict'
import { balance, toCSV } from './index.mjs'
const entry = (units, label = 'Test') => ({units, label})
test('large integers cancel exactly', () => {
  assert.equal(balance([entry(10n ** 25n), entry(1n), entry(-(10n ** 25n))]), 1n)
  assert.equal(balance([]), 0n)
})
test('rejects floating point', () => assert.throws(() => balance([entry(0.1)])))
test('quotes and negative fractions', () => {
  assert.equal(toCSV([entry(-3n, 'a,"b"')]), 'label,amount\r\n"a,""b""",-0.03\r\n')
})
test('formula prefix after whitespace', () => {
  assert.ok(toCSV([entry(0n, ' =1')]).includes("' =1"))
})
