import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenisRef = null
export const scrollControl = {
  stop: () => lenisRef?.stop(),
  start: () => lenisRef?.start(),
  to: (target, opts = {}) =>
    lenisRef ? lenisRef.scrollTo(target, { offset: -80, duration: 1.2, ...opts }) : document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' }),
}

// Lenis drives the scroll; GSAP's ticker drives Lenis; ScrollTrigger listens to Lenis.
export default function useSmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    lenisRef = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef = null
    }
  }, [])
}
