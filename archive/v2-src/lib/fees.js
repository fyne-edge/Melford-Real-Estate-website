// Usual charges on a completed home bought in cash. Check against current Dubai Land Department rates before launch.
export const fees = (price) => [
  { label: 'Dubai Land Department transfer fee, 4%', value: price * 0.04 },
  { label: 'Agency fee, 2% plus VAT', value: price * 0.02 * 1.05 },
  { label: 'Trustee office and title deed', value: 4200 + 580 },
]

export const totalToBuy = (price) => fees(price).reduce((sum, f) => sum + f.value, price)
