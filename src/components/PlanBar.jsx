const parts = ['Booking', 'During construction', 'On handover']

export default function PlanBar({ plan, amounts }) {
  return (
    <dl className={`plan ${amounts ? 'has-amounts' : ''}`}>
      {plan.map((value, i) => (
        <div key={parts[i]} style={{ flexGrow: value }}>
          <dt>{parts[i]}</dt>
          <dd>{value}%{amounts && <small>{amounts[i]}</small>}</dd>
        </div>
      ))}
    </dl>
  )
}
