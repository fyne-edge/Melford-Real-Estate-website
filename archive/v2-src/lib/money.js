import { useSyncExternalStore } from 'react'

const KEY = 'melford-currency'
const AED_PER_USD = 3.6725 // the dirham is pegged to the dollar at this rate
const listeners = new Set()
let currency = 'AED'
try {
  if (localStorage.getItem(KEY) === 'USD') currency = 'USD'
} catch {
  // Storage can be blocked; AED is the default either way.
}

const subscribe = (fn) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function setCurrency(next) {
  currency = next
  try {
    localStorage.setItem(KEY, next)
  } catch {
    // The choice still applies until the tab closes.
  }
  listeners.forEach((fn) => fn())
}

function format(aed, unit) {
  if (unit === 'AED') return `AED ${Math.round(aed).toLocaleString('en-US')}`
  const usd = aed / AED_PER_USD
  const step = usd >= 1e6 ? 1000 : usd >= 1e4 ? 100 : 10
  return `USD ${(Math.round(usd / step) * step).toLocaleString('en-US')}`
}

export function useMoney() {
  const unit = useSyncExternalStore(subscribe, () => currency)
  const money = (aed) => format(aed, unit)
  const priceLabel = (p) =>
    p.status === 'rent' ? `${money(p.price)} a year` : p.status === 'off-plan' ? `From ${money(p.price)}` : money(p.price)
  return { unit, money, priceLabel }
}
