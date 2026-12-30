const parts = ['Booking', 'During construction', 'On handover']

export default function PlanBar({ plan }) {
  return (
    <dl className="plan">
      {plan.map((value, i) => (
        <div key={parts[i]} style={{ flexGrow: value }}>
          <dt>{parts[i]}</dt>
          <dd>{value}%</dd>
        </div>
      ))}
    </dl>
  )
}
