import test from 'node:test'
import assert from 'node:assert/strict'
import { cambodiaMinute, createBooking } from '../src/booking.js'
import { places } from '../src/data/places.js'

const now = Date.parse('2026-12-05T17:30:45Z')
test('booking uses Cambodia time and snapshots the selected plan and group price', () => {
  assert.equal(cambodiaMinute(now), '2026-12-06T00:30')
  const booking = createBooking(places.slice(0, 2), 3, '2026-12-06T01:00', now)
  assert.deepEqual(booking.outings, ['Palm Loom Workshop', 'Lotus Pond Walk'])
  assert.equal(booking.totalCents, 6000)
  assert.equal(booking.travelers, 3)
  assert.equal(booking.start, '2026-12-06T01:00')
  for (const start of ['', '2026-12-06T00:29', '2027-02-30T08:00']) {
    assert.throws(() => createBooking(places, 1, start, now))
  }
  assert.throws(() => createBooking([], 1, '2026-12-07T08:00', now))
  assert.throws(() => createBooking(places, 0, '2026-12-07T08:00', now))
})
