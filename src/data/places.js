import { formatUSD } from '../pricing.js'

export const places = [
  {
    id: 'palm-loom',
    category: 'Craft',
    name: 'Palm Loom Workshop',
    activity: 'Try weaving with a local artisan',
    totalTime: '3 hours',
    priceCents: 1200,
    pickup: 'Riverside Demo Pavilion',
    outboundDirections: 'Board the demo tuk-tuk at the pavilion for the 20-minute ride to the workshop.',
    returnDirections: 'Meet the same tuk-tuk outside the workshop at 14:30 for the ride back to the pavilion.',
  },
  {
    id: 'lotus-pond',
    category: 'Nature',
    name: 'Lotus Pond Walk',
    activity: 'Walk a short nature trail and watch birds',
    totalTime: '2 hours',
    priceCents: 800,
    pickup: 'Demo Welcome Kiosk',
    outboundDirections: 'Take the demo shuttle to the pond gate.',
    returnDirections: 'Meet the same shuttle at the pond gate at 11:30 for the ride back to the kiosk.',
  },
  {
    id: 'breakfast-garden',
    category: 'Food',
    name: 'Village Breakfast Garden',
    activity: 'Try a Khmer breakfast and see a cooking demonstration',
    totalTime: '4 hours',
    priceCents: 1500,
    pickup: 'Old Market Demo Corner',
    outboundDirections: 'Take the demo shuttle from the corner to the garden gate.',
    returnDirections: 'Meet the demo shuttle at the garden gate at 11:00 for the ride back to the corner.',
  },
].map(place => ({ ...place, totalCost: formatUSD(place.priceCents) }))
