import Reveal from '../components/Reveal'
import { site } from '../data/site'

// The client's lawyer must complete and approve this page. It describes only what the site does today.
export default function Legal() {
  return (
    <div className="page wrap legal">
      <title>Legal notice and privacy | Melford Real Estate</title>
      <Reveal as="h1">Legal notice and privacy</Reveal>
      <p className="lede">Draft. The company details below are still to be supplied.</p>
      <section>
        <h2>Who runs this site</h2>
        <dl className="fees">
          <div><dt>Company</dt><dd>{site.name}</dd></div>
          <div><dt>Address</dt><dd>{site.address.join(', ')}</dd></div>
          <div><dt>Contact</dt><dd>{site.email}</dd></div>
          <div><dt>Person responsible</dt><dd>To be added</dd></div>
          <div><dt>Trade licence and broker registration</dt><dd>To be added</dd></div>
        </dl>
      </section>
      <section>
        <h2>What this site stores</h2>
        <p>The site sets no cookies and has no advertising or visitor tracking. Fonts and photographs come from the site itself. Your browser’s time zone is used to suggest a currency and show call times, and is not sent to us unless you include it in a message. Homes you save and the currency you choose are kept in your own browser, and you can clear them there at any time.</p>
      </section>
      <section>
        <h2>When you contact us</h2>
        <p>The contact form opens a message in your own email app. Nothing is sent until you send it. If you choose WhatsApp, its own privacy terms apply. To see or delete what you have sent us, write to {site.email}.</p>
      </section>
      <section>
        <h2>About the information here</h2>
        <p>Listings are samples and photographs are illustrative. Costs, legal points and tax points are general information, not advice for your situation.</p>
      </section>
    </div>
  )
}
