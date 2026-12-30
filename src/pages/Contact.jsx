import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { properties } from '../data/properties'
import { site, tel, whatsappLink } from '../data/site'
import Reveal from '../components/Reveal'

const topics = [['off-plan', 'An off-plan home'], ['buying', 'A ready home'], ['renting', 'Renting a home'], ['selling', 'Selling or a valuation']]
const topicFor = { buy: 'buying', rent: 'renting', 'off-plan': 'off-plan' }

export default function Contact() {
  const [params] = useSearchParams()
  const [opened, setOpened] = useState(false)
  const property = properties.find((p) => p.slug === params.get('property'))
  const about = params.get('about')
  const when = params.get('when')
  const planned = property?.status === 'off-plan'
  const topic = property ? topicFor[property.status] : topics.some(([id]) => id === about) ? about : 'off-plan'

  // There is no server yet, so the form hands the message to the visitor's own email app.
  function submit(e) {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    const subject = topics.find(([id]) => id === f.topic)[1]
    const body = `${f.message}\n\n${f.name}\n${f.email}${f.phone ? `\n${f.phone}` : ''}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <div className="page wrap contact">
      <title>Contact | Melford Real Estate, Dubai</title>
      <div>
        <Reveal as="h1">{property ? planned ? 'Arrange your video call' : 'Arrange your viewing' : topic === 'selling' ? 'Ask for a valuation' : 'Speak to an advisor'}</Reveal>
        <p className="lede">{property && when ? `${property.title}, ${when}. Add your details and we will confirm the time.` : 'Write a few lines, or call if that is easier.'}</p>
        <address>
          <a href={tel}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={whatsappLink('Hello Melford, I would like some advice.')} target="_blank" rel="noreferrer">WhatsApp</a>
        </address>
        <p className="small">{site.address.join(', ')}<br />{site.hours}</p>
      </div>
      <form className="form" onSubmit={submit} key={params.toString()}>
        <label htmlFor="name">Name<input id="name" name="name" autoComplete="name" required /></label>
        <label htmlFor="email">Email<input id="email" name="email" type="email" autoComplete="email" required /></label>
        <label htmlFor="phone">Phone (optional)<input id="phone" name="phone" type="tel" autoComplete="tel" /></label>
        <label htmlFor="topic">I am interested in
          <select id="topic" name="topic" defaultValue={topic}>
            {topics.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <label htmlFor="message">Message
          <textarea id="message" name="message" rows="5" required defaultValue={property ? `I would like ${planned ? 'a video call about' : 'to view'} "${property.title}" in ${property.community}${when ? ` on ${when}` : ''}.` : ''} />
        </label>
        <button className="btn" type="submit">Write the email</button>
        <p className="small" role="status">
          {opened ? `Your email app should now be open with the message ready to send. If not, write to ${site.email}.` : 'This opens your email app with the message filled in.'} <Link className="plain-link" to="/legal">Privacy</Link>
        </p>
      </form>
    </div>
  )
}
