import { useSyncExternalStore } from 'react'
import { site } from '../data/site'

const KEY = 'melford-currency'
const AED_PER_USD = 3.6725 // the dirham is pegged to the dollar at this rate
const listeners = new Set()
export const currencies = ['EUR', 'AED', 'USD']
// First visit: euros in Europe, dirhams in the Gulf, dollars elsewhere. Read from the browser's clock, nothing is sent anywhere.
const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? ''
let currency = /^Asia\/(Dubai|Muscat|Riyadh|Qatar|Bahrain|Kuwait)$/.test(zone) ? 'AED' : zone.startsWith('Europe/') ? 'EUR' : 'USD'
try {
  const kept = localStorage.getItem(KEY)
  if (currencies.includes(kept)) currency = kept
} catch {
  // Storage can be blocked; the guess above still applies.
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

export function format(aed, unit) {
  if (unit === 'AED') return `AED ${Math.round(aed).toLocaleString('en-US')}`
  const value = aed / (unit === 'EUR' ? site.euro : AED_PER_USD)
  const step = value >= 1e6 ? 1000 : value >= 1e4 ? 100 : 10
  return `${unit === 'EUR' ? '€' : 'USD '}${(Math.round(value / step) * step).toLocaleString('en-US')}`
}

export function useMoney() {
  const unit = useSyncExternalStore(subscribe, () => currency)
  const money = (aed) => format(aed, unit)
  const priceLabel = (p) =>
    p.status === 'rent' ? `${money(p.price)} a year` : p.status === 'off-plan' ? `From ${money(p.price)}` : money(p.price)
  return { unit, money, priceLabel }
}
