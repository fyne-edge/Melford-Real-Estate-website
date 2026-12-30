import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)
gsap.defaults({ ease: 'power3.out', duration: 1 })

export const MOTION = '(prefers-reduced-motion: no-preference)'

// With a mouse, Lenis already smooths the page, so animations follow it exactly.
// Touch scrolling is native, so there the animation does the smoothing.
export const SCRUB = window.matchMedia('(pointer: coarse)').matches ? 0.7 : true

export { gsap, ScrollTrigger, SplitText, useGSAP }
