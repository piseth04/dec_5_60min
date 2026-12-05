import { groupPrice } from './pricing.js'

// Cambodia observes UTC+07:00 year-round. The form uses local minutes.
export function cambodiaMinute(timestamp = Date.now()) {
  return new Date(timestamp + 7 * 3600000).toISOString().slice(0, 16)
}

export function createBooking(places, travelers, start, now = Date.now()) {
  const timestamp = Date.parse(start + ':00+07:00')
  if (!Number.isFinite(timestamp) || cambodiaMinute(timestamp) !== start || start < cambodiaMinute(now)) {
    throw new Error('Choose the current time or a later start in Cambodia.')
  }
  const totalCents = groupPrice(places.reduce((sum, p) => sum + p.priceCents, 0), travelers)
  if (!places.length || totalCents === null) throw new Error('Select an outing and a valid traveler count.')
  return { outings: places.map(p => p.name), travelers, totalCents, start }
}
