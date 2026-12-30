const month = (date) => date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
const addMonths = (date, n) => new Date(date.getFullYear(), date.getMonth() + n, 1)

// An example of how a plan such as [10, 50, 40] falls over time: the construction share is split into
// equal parts about six months apart. Real contracts set their own dates or building stages.
export function schedule({ price, plan, handover }, today = new Date()) {
  const [, quarter, year] = handover.match(/Q(\d) (\d{4})/).map(Number)
  const months = Math.max(6, (year - today.getFullYear()) * 12 + (quarter * 3 - 1 - today.getMonth()))
  const parts = Math.min(5, Math.max(2, Math.round(months / 6) - 1))
  const [booking, building, keys] = plan
  const rows = [
    { label: 'Booking and contract', when: 'On signing', share: booking },
    { label: 'Land Department registration, 4%', when: 'On signing', fee: price * 0.04 },
    ...Array.from({ length: parts }, (_, i) => ({
      label: `Construction, ${i + 1} of ${parts}`,
      when: month(addMonths(today, Math.round((months * (i + 1)) / (parts + 1)))),
      share: building / parts,
    })),
    { label: 'Handover of keys', when: month(addMonths(today, months)), share: keys },
  ]
  let paid = 0
  return rows.map((r) => ({ ...r, amount: r.fee ?? (price * r.share) / 100, paid: (paid += r.share ?? 0) }))
}
