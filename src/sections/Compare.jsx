import Reveal from '../components/Reveal'

// Checked against published sources in December 2026. Have the client's lawyer confirm before launch.
const rows = [
  ['Signing', 'A notary reads and certifies the contract (Notar).', 'You sign the developer’s sales contract. No notary checks it for you, so read it with someone who knows it.'],
  ['Proof of ownership', 'An entry in the land register (Grundbuch).', 'An entry in the Dubai Land Department’s off-plan register (Oqood), then a title deed at completion.'],
  ['Your instalments', 'Paid as building stages are reached (MaBV).', 'Paid into the project’s escrow account on the dates or stages in your contract.'],
  ['Cost of buying', '3.5% to 6.5% transfer tax (Grunderwerbsteuer), plus notary and register fees.', '4% registration fee, plus small developer and title deed charges.'],
  ['Tax on rent', 'Taxed at your personal rate.', 'Not taxed in the UAE for private owners. Still taxed in Germany if you live there.'],
]

export default function Compare() {
  return (
    <section className="compare section wrap">
      <div className="head">
        <Reveal>What changes when you buy in Dubai</Reveal>
        <p data-rise>Next to a new-build purchase at home, so you know which habits to keep and which to leave.</p>
      </div>
      <table data-rise>
        <thead><tr><td /><th scope="col">In Germany</th><th scope="col">In Dubai, off-plan</th></tr></thead>
        <tbody>
          {rows.map(([name, de, ae]) => <tr key={name}><th scope="row">{name}</th><td data-label="In Germany">{de}</td><td data-label="In Dubai">{ae}</td></tr>)}
        </tbody>
      </table>
    </section>
  )
}
