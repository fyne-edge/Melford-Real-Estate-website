import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { gsap, ScrollTrigger, useGSAP, MOTION } from './lib/gsap'
import { useRise } from './lib/motion'
import { usePageScroll, useSmoothScroll } from './lib/smoothScroll'
import Header from './components/Header'
import Footer from './components/Footer'
import Chat from './components/Chat'
import Home from './pages/Home'
import Properties from './pages/Properties'
import Property from './pages/Property'
import About from './pages/About'
import Contact from './pages/Contact'
import Abroad from './pages/Abroad'
import Germany from './pages/Germany'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

export default function App() {
  const { pathname } = useLocation()
  const main = useRef(null)
  const firstPage = useRef(true)
  useSmoothScroll()

  useRise(main, pathname)
  usePageScroll()

  // Pages dissolve into each other. Opacity only: a transform here would break the pinned hero.
  useGSAP(() => {
    if (firstPage.current) {
      firstPage.current = false
      return
    }
    gsap.matchMedia().add(MOTION, () => {
      gsap.fromTo(main.current, { opacity: 0 }, { opacity: 1, duration: 0.9, ease: 'power2.out', clearProps: 'opacity' })
    })
  }, { dependencies: [pathname], revertOnUpdate: true })

  // Text reflows once the web fonts arrive, so trigger positions need measuring again.
  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" key={pathname} ref={main}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/properties/:slug" element={<Property />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/buying-from-abroad" element={<Abroad />} />
          <Route path="/buying-from-germany" element={<Germany />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Chat />
    </>
  )
}
