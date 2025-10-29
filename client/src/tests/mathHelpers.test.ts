import { addReducer, expBackoffMs } from '@/lib/mathHelpers'

test('addReducer sums selected values', () => {
  const updates = [{ n: 1 }, { n: 2 }, { n: 3 }]
  expect(addReducer(updates, x => x.n)).toBe(6)
})

test('expBackoffMs grows with attempts (bounded)', () => {
  const a0 = expBackoffMs(0, 1000, 5000, false)
  const a3 = expBackoffMs(3, 1000, 5000, false)
  expect(a0).toBe(1000)
  expect(a3).toBe(8000 > 5000 ? 5000 : 8000) // capped at max
})
