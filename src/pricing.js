export function formatUSD(cents) {
  return 'US$' + (cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)
}

export function groupPrice(perPersonCents, travelers) {
  const total = perPersonCents * travelers
  if (!Number.isSafeInteger(travelers) || travelers < 1 || !Number.isSafeInteger(total)) {
    return null
  }
  return total
}
