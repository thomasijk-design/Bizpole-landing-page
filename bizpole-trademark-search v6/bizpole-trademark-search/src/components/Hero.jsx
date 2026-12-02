import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Guilloche, Seal, IconShield, IconChat, IconClock } from './Graphics.jsx'
import WhatsAppDemo from './WhatsAppDemo.jsx'

const NAMES = ['Zestora', 'Petjoy', 'Kaveri Foods', 'Nimbus Labs', 'Urban Roti']
const TRY = ['Petjoy', 'Zestora', 'Kaveri Foods']
const H1 = ['Check', 'your', 'Trademark', 'for', 'free']

export default function Hero({ onSearch, busy, initial }) {
  const root = useRef(null)
  const [q, setQ] = useState(initial || '')
  const [ph, setPh] = useState('Your brand name')
  const [err, setErr] = useState('')
  const [count, setCount] = useState(0)

  // One orchestrated entrance: headline words rise, slip lands, seal spins in.
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.live', { y: 16, opacity: 0, duration: 0.6 })
        .from('.h1 .wi', { yPercent: 115, duration: 0.85, stagger: 0.07 }, '-=0.3')
        .from('.sub', { y: 18, opacity: 0, duration: 0.6 }, '-=0.4')
        .from('.slip-wrap', { y: 60, opacity: 0, duration: 0.9 }, '-=0.5')
        .from('.seal', { scale: 0, rotate: -120, duration: 0.9, ease: 'back.out(1.6)' }, '-=0.5')
        .from('.tries, .trust', { y: 14, opacity: 0, duration: 0.5, stagger: 0.1 }, '-=0.4')
      const o = { v: 0 }
      gsap.to(o, { v: 397, duration: 1.8, delay: 0.4, ease: 'power2.out', onUpdate: () => setCount(Math.round(o.v)) })
    }, root)
    return () => ctx.revert()
  }, [])

  // typed placeholder while the field is empty
  const empty = q === ''
  useEffect(() => {
    if (!empty || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let ni = 0, k = 0, dir = 1, t
    const tick = () => {
      const w = NAMES[ni]
      k += dir
      setPh(w.slice(0, k) || ' ')
      if (dir === 1 && k === w.length) { dir = -1; t = setTimeout(tick, 1500); return }
      if (dir === -1 && k === 0) { dir = 1; ni = (ni + 1) % NAMES.length }
      t = setTimeout(tick, dir === 1 ? 95 : 45)
    }
    t = setTimeout(tick, 900)
    return () => clearTimeout(t)
  }, [empty])

  const go = (name) => {
    const v = (name ?? q).trim()
    if (v.length < 2) {
      setErr('Type your brand name to check it.')
      document.getElementById('brand-input')?.focus()
      return
    }
    setErr('')
    document.activeElement?.blur?.()
    onSearch(v)
  }

  return (
    <section className="hero" ref={root}>
      <div className="grain" aria-hidden />
      <div className="glow g1" aria-hidden />
      <div className="glow g2" aria-hidden />
      <Guilloche className="rosette" />
      <div className="wrap hero-in">
        <div className="hero-copy">
          <span className="live"><span className="dot" /> <b>{count}</b> brand names checked so far</span>
          <h1 className="h1" aria-label="Check your Trademark for free">
            {H1.map((w, i) => (
              <span className="w" key={i} aria-hidden><span className="wi">{w}</span></span>
            ))}
          </h1>
          <p className="sub">See if your brand name is already registered in India. It takes 10 seconds, and the full report comes to your WhatsApp, free.</p>
        </div>

        <div className="hero-right">
        <div className="slip-wrap">
          <Seal className="seal" />
          <form className="slip" onSubmit={(e) => { e.preventDefault(); go() }} noValidate>
            <div className="slip-up">
              <p className="slip-t">Brand name check</p>
              <label htmlFor="brand-input">Your brand name</label>
              <input
                id="brand-input"
                value={q}
                onChange={(e) => { setQ(e.target.value); setErr('') }}
                placeholder={ph}
                autoComplete="off"
                autoCapitalize="words"
                enterKeyHint="search"
              />
              {err && <p className="err" role="alert">{err}</p>}
            </div>
            <div className="slip-low">
              <button className="cta" disabled={busy}>{busy ? <span className="spin" aria-label="Checking" /> : 'Check my name'}</button>
              <p className="slip-note">Free · About 10 seconds · No sign-up</p>
            </div>
          </form>
        </div>

          <WhatsAppDemo />
        </div>

        <div className="tries">
          <span>No name yet? Try</span>
          {TRY.map((n) => (
            <button key={n} type="button" onClick={() => { setQ(n); go(n) }}>{n}</button>
          ))}
        </div>

        <ul className="trust">
          <li><IconShield /> Indian Trademark Registry data</li>
          <li><IconChat /> Report on WhatsApp</li>
          <li><IconClock /> Expert reply in 2 hours</li>
        </ul>
      </div>
    </section>
  )
}
