import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { whatsappLink } from '../data/site'

const times = ['Morning', 'Afternoon', 'Evening']
const calls = [12, 15, 18] // hours in Dubai, which is UTC+4 all year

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
const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? ''
const city = zone.includes('/') ? zone.split('/').pop().replaceAll('_', ' ') : ''
// The visitor's own time. Many countries change their clocks and Dubai does not, so it depends on the day chosen.
const localTime = (day, hour) =>
  new Date(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), hour - 4)).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })

export default function ViewingPicker({ property: p }) {
  const navigate = useNavigate()
  const planned = p.status === 'off-plan'
  const [days] = useState(openDays)
  const [day, setDay] = useState(0)
  const [slot, setSlot] = useState(0)
  const slots = planned ? calls.map((h) => ({ label: localTime(days[day], h), note: localTime(days[day], h) === `${h}:00` ? '' : `${h}:00 Dubai` })) : times.map((label) => ({ label }))

  function submit(e) {
    e.preventDefault()
    const date = part(days[day], { weekday: 'long', day: 'numeric', month: 'long' })
    const when = planned ? `${date} at ${calls[slot]}:00 Dubai time${slots[slot].note && ` (${slots[slot].label}${city ? ` in ${city}` : ' my time'})`}` : `${date}, ${times[slot].toLowerCase()}`
    navigate(`/contact?${new URLSearchParams({ property: p.slug, when })}`)
  }

  return (
    <form className="enquire" onSubmit={submit}>
      <h2>{planned ? 'Talk it through by video' : 'See it in person'}</h2>
      <p>{planned ? 'We will go over the plans, the payment dates and the contract with you.' : 'Pick a day that suits you. If you are not in Dubai, ask for a video viewing.'}</p>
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
        <legend>{planned ? `Your time${city && ` (${city})`}` : 'Time'}</legend>
        {slots.map((s, i) => (
          <label key={i}>
            <input type="radio" name="time" checked={slot === i} onChange={() => setSlot(i)} />
            <span>{s.label}{s.note && <small>{s.note}</small>}</span>
          </label>
        ))}
      </fieldset>
      <button className="btn" type="submit">{planned ? 'Request a video call' : 'Request this viewing'}</button>
      <a className="btn btn-line" href={whatsappLink(`Hello Melford, I am interested in "${p.title}" in ${p.community}.`)} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
    </form>
  )
}
