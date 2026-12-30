import { Link } from 'react-router-dom'
import { ScrollTrigger } from '../lib/gsap'
import Reveal from '../components/Reveal'

// Opening an answer moves everything below it, so scroll positions are measured again once it settles.
let timer
function settle() {
  clearTimeout(timer)
  timer = setTimeout(() => ScrollTrigger.refresh(true), 700)
}

// General guidance, checked against published sources in December 2026. Have the client's lawyer and a tax adviser confirm each answer before launch.
const questions = [
  ['Can I buy without living in Dubai?', 'Yes. People of any nationality can own property outright in the areas Dubai has designated as freehold. For an off-plan home the developer registers the purchase using your signed contract and passport copy. How you sign, on paper or online, depends on the developer.'],
  ['How is my money protected while the home is being built?', 'By law, each off-plan project has its own escrow account, and buyers’ instalments are paid into it, not to the developer directly. Before you pay, we check that the project and its account are registered with the Dubai Land Department.'],
  ['Will I pay tax on my rent?', 'The UAE does not tax private rental income, but the country you live in may. In Germany, for example, rent from Dubai is taxable. Please ask a tax adviser at home before you buy.'],
  ['What happens if the building is late?', 'Delays are common enough to plan for. Your contract sets the handover date, any extension the developer may take and what you can do after that. We go through those clauses with you before you sign.'],
  ['Can buying a home lead to residency?', 'Property worth AED 2 million or more may allow you to apply for a ten-year Golden Visa, and off-plan homes can count. The conditions changed in 2026, so we confirm the current ones for your purchase first.'],
]

export default function Questions() {
  return (
    <section className="questions section wrap">
      <div>
        <Reveal>Questions buyers ask us</Reveal>
        <p className="lede" data-rise>General information, not legal or tax advice. If yours is not here, ask us and a person will answer.</p>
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
