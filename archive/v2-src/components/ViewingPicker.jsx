import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { whatsappLink } from '../data/site'

const times = ['Morning', 'Afternoon', 'Evening']

// The next six days the office is open. It is closed on Sundays.
function openDays() {
  const days = []
  const day = new Date()
  while (days.length < 6) {
    day.setDate(day.getDate() + 1)
    if (day.getDay() !== 0) days.push(new Date(day))
  }
  return days
}

const part = (date, options) => date.toLocaleDateString('en-GB', options)

export default function ViewingPicker({ property: p }) {
  const navigate = useNavigate()
  const planned = p.status === 'off-plan'
  const [days] = useState(openDays)
  const [day, setDay] = useState(0)
  const [time, setTime] = useState('Morning')

  function submit(e) {
    e.preventDefault()
    const when = `${part(days[day], { weekday: 'long', day: 'numeric', month: 'long' })}, ${time.toLowerCase()}`
    navigate(`/contact?${new URLSearchParams({ property: p.slug, when })}`)
  }

  return (
    <form className="enquire" onSubmit={submit}>
      <h2>{planned ? 'Talk it through' : 'See it in person'}</h2>
      <p>{planned ? 'We will go over the plans, the payment dates and the developer’s record with you.' : 'Pick a day that suits you. We will confirm the exact time.'}</p>
      <fieldset className="pick pick-days">
        <legend>Day</legend>
        {days.map((d, i) => (
          <label key={d.toDateString()}>
            <input type="radio" name="day" checked={day === i} onChange={() => setDay(i)} />
            <span><small>{part(d, { weekday: 'short' })}</small>{part(d, { day: 'numeric' })}<small>{part(d, { month: 'short' })}</small></span>
          </label>
        ))}
      </fieldset>
      <fieldset className="pick">
        <legend>Time</legend>
        {times.map((t) => (
          <label key={t}>
            <input type="radio" name="time" checked={time === t} onChange={() => setTime(t)} />
            <span>{t}</span>
          </label>
        ))}
      </fieldset>
      <button className="btn" type="submit">{planned ? 'Request a briefing' : 'Request this viewing'}</button>
      <a className="btn btn-line" href={whatsappLink(`Hello Melford, I am interested in "${p.title}" in ${p.community}.`)} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
    </form>
  )
}
