import { useRef } from 'react'
import { gsap, SplitText, useGSAP, MOTION } from '../lib/gsap'

/* A heading whose lines rise into place when it enters the screen. */
export default function Reveal({ as: Tag = 'h2', children, className, delay = 0 }) {
  const ref = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      const split = SplitText.create(ref.current, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'line',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.1,
            stagger: 0.09,
            delay,
            ease: 'power4.out',
            scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
          }),
      })
      return () => split.revert()
    })
  }, [])
  return <Tag ref={ref} className={className}>{children}</Tag>
}
