import { useMoney } from '../lib/money'
import { schedule } from '../lib/schedule'

/* The line under each payment shows how much of the price has been paid by then. */
export default function Schedule({ property }) {
  const { money } = useMoney()
  return (
    <>
      <ol className="schedule">
        {schedule(property).map((r) => (
          <li key={r.label} style={{ '--paid': `${r.paid}%` }}>
            <span className="schedule-when">{r.when}</span>
            <span>{r.label}</span>
            <strong>{money(r.amount)}</strong>
            <small>{Math.round(r.paid)}% paid</small>
          </li>
        ))}
        <li className="schedule-total"><span className="schedule-when">In total</span><span>Price and registration</span><strong>{money(property.price * 1.04)}</strong></li>
      </ol>
      <p className="small">An example. The contract sets the real dates. Allow for small developer and title deed charges on top.</p>
    </>
  )
}
