import { Link } from 'react-router-dom'
import { ScrollTrigger } from '../lib/gsap'
import Reveal from '../components/Reveal'

// Opening an answer moves everything below it, so scroll positions are measured again once it settles.
let timer
function settle() {
  clearTimeout(timer)
  timer = setTimeout(() => ScrollTrigger.refresh(true), 700)
}

// General guidance. Have the client's team confirm each answer before launch.
const questions = [
  ['Can foreigners buy property in Dubai?', 'Yes. People of any nationality can own property outright in the areas Dubai has designated as freehold, which include Palm Jumeirah, Dubai Marina, Downtown and Dubai Hills Estate. You do not need to live in the UAE.'],
  ['What will I pay on top of the price?', 'For a completed home, usually a 4% transfer fee to the Dubai Land Department, a 2% agency fee plus VAT, and trustee and title deed charges. The calculator above adds them up for you.'],
  ['Is there a yearly property tax?', 'There is no annual property tax on a home you own. You do pay a yearly service charge for the building or community, and it varies widely, so we always check it first.'],
  ['How is my money protected when I buy off-plan?', 'Developers must hold buyers’ payments in a regulated escrow account tied to the project. We check that the project and its account are registered before you pay anything.'],
  ['Can buying a home lead to residency?', 'Owning property worth AED 2 million or more may allow you to apply for a ten-year Golden Visa. Conditions apply, and we can introduce you to a specialist.'],
]

export default function Questions() {
  return (
    <section className="questions section wrap">
      <div>
        <Reveal>Buying in Dubai, plainly explained</Reveal>
        <p className="lede" data-rise>Something else on your mind? Ask us and a person will answer.</p>
        <Link className="btn btn-line" to="/contact">Ask a question</Link>
      </div>
      <div>
        {questions.map(([q, a], i) => (
          <details key={q} name="faq" open={i === 0} onToggle={settle} data-rise><summary>{q}</summary><p>{a}</p></details>
        ))}
      </div>
    </section>
  )
}
