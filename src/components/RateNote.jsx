import { site } from '../data/site'
import { useMoney } from '../lib/money'

export default function RateNote() {
  const { unit } = useMoney()
  if (unit !== 'EUR') return null
  return <p className="small rate-note">Euro amounts are a guide, at AED {site.euro.toFixed(2)} to the euro ({site.euroDate}). Contracts are in dirhams, so the euro cost of later instalments will move with the exchange rate.</p>
}
