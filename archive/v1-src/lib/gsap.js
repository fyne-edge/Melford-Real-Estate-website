import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)
gsap.defaults({ ease: 'power3.out', duration: 1 })

export const MOTION = '(prefers-reduced-motion: no-preference)'
export const DESKTOP_MOTION = `(min-width: 900px) and ${MOTION}`

export { gsap, ScrollTrigger, SplitText, useGSAP }
