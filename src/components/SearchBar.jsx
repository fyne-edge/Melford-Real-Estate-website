import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { communities, statuses, types } from '../data/properties'

export default function SearchBar() {
  const navigate = useNavigate()
  const [status, setStatus] = useState('off-plan')

  function submit(e) {
    e.preventDefault()
    const params = new URLSearchParams({ status })
    for (const [key, value] of new FormData(e.currentTarget)) if (value && key !== 'status') params.set(key, value)
    navigate(`/properties?${params}`)
  }

  return (
    <form className="search" onSubmit={submit} aria-label="Find a property">
      <fieldset className="tabs">
        <legend className="sr">Kind of home</legend>
        {statuses.map((s) => (
          <label key={s.id}>
            <input type="radio" name="status" value={s.id} checked={status === s.id} onChange={() => setStatus(s.id)} />
            <span>{s.label}</span>
          </label>
        ))}
      </fieldset>
      <label className="field">
        <span className="sr">Community</span>
        <select name="community" defaultValue="">
          <option value="">Any community</option>
          {communities.map((c) => <option key={c.name}>{c.name}</option>)}
        </select>
      </label>
      <label className="field">
        <span className="sr">Property type</span>
        <select name="type" defaultValue="">
          <option value="">Any type</option>
          {types.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <button className="btn" type="submit">Search homes</button>
    </form>
  )
}
