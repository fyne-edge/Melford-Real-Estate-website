import { useSyncExternalStore } from 'react'

const KEY = 'melford-saved'
const listeners = new Set()
let saved = read()

function read() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export const useSaved = () => useSyncExternalStore(subscribe, () => saved)

export function toggleSaved(slug) {
  saved = saved.includes(slug) ? saved.filter((s) => s !== slug) : [...saved, slug]
  try {
    localStorage.setItem(KEY, JSON.stringify(saved))
  } catch {
    // Private browsing: the list still works until the tab closes.
  }
  listeners.forEach((fn) => fn())
}
