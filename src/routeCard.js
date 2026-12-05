export const demoLabel = 'Demo only · Fictional places, prices, and directions'

export function formatRouteCard(place) {
  return [
    place.name,
    demoLabel,
    place.activity,
    `Whole trip: ${place.totalTime}\nTotal per person: ${place.totalCost}`,
    `Pickup: ${place.pickup}`,
    `Getting there: ${place.outboundDirections}`,
    `Getting back: ${place.returnDirections}`,
  ].join('\n\n')
}
