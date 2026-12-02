import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import logo from '../assets/bizpole-logo.png'
import { ArtRejected, ArtNotice, ArtRebrand, IconSearch, IconShield, IconChat, Guilloche } from './Graphics.jsx'

gsap.registerPlugin(ScrollTrigger)

export function Header() {
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <span className="logo-chip"><img src={logo} alt="Bizpole" height="26" /></span>
        <a className="hdr-call" href="tel:+919539995533">Call us</a>
      </div>
    </header>
  )
}

const PAIN = [
  [ArtRejected, 'After you’ve paid', 'A name too close to an existing mark can be objected. The filing fee is already gone.'],
  [ArtNotice, 'After you’ve launched', 'An older brand can send a legal notice once you have customers and reviews.'],
  [ArtRebrand, 'After you’ve printed', 'Packaging, signage, website, handles. A forced rename means redoing all of it.'],
]
const STEPS = [
  [IconSearch, 'Type your brand name', 'No sign-up, no payment. We search the registry as you submit.'],
  [IconShield, 'See your risk straight away', 'A clear verdict, the match count and the closest marks.'],
  [IconChat, 'Get the full report on WhatsApp', 'An expert reviews it and tells you what to do next.'],
]
const STATS = [[25000, '+', 'businesses served'], [8, '+', 'in-house lawyers'], [12, '+', 'offices across India'], [2019, '', 'in business since']]
const TESTI = [
  ['Santhosh Kumar', 'Mega Engineering & Infrastructures International Pvt Ltd', 'They provided clear guidance, handled all the documentation efficiently, and ensured a smooth and hassle-free registration experience.'],
  ['Srinivas', 'Josh Electronics', 'The entire process was handled professionally, with timely updates and excellent support.'],
  ['Kishore', 'Vishmuka Techworks Pvt Ltd', 'The team was professional, responsive, and guided me at every stage, making the entire process smooth and hassle-free.'],
]
const FAQ = [
  ['Is it really free?', 'Yes. The search and your WhatsApp report are free. You only pay if you decide to register.'],
  ['Why do you need my WhatsApp number?', 'Only to send your report and answer your questions. No spam, and we don’t share it.'],
  ['How fast will I hear back?', 'Within 2 working hours.'],
  ['Is this legal advice?', 'Results come from the Indian Trademark Registry and are for reference. The report is expert guidance, not a legal opinion.'],
]

export function Below({ onCta }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // pain cards: one soft reveal per card
      gsap.utils.toArray('.pain').forEach((el, i) => {
        gsap.from(el, { y: 40, opacity: 0, duration: 0.8, delay: i * 0.05, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } })
      })
      // the process line draws as you scroll — it is a real sequence
      gsap.fromTo('.tl-fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', transformOrigin: 'top', scrollTrigger: { trigger: '.tl', start: 'top 70%', end: 'bottom 70%', scrub: true } })
      gsap.utils.toArray('.tl li').forEach((li) => {
        ScrollTrigger.create({ trigger: li, start: 'top 70%', toggleClass: { targets: li, className: 'on' } })
      })
      // stats count up once
      gsap.utils.toArray('.count').forEach((el) => {
        const to = Number(el.dataset.to)
        if (to === 2019) return
        const o = { v: 0 }
        gsap.to(o, { v: to, duration: 1.6, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('en-IN')), scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref}>
      <section className="sheet">
        <div className="wrap">
          <h2>What a taken name costs you</h2>
          <p className="lede">Most founders find out after the money is spent. These are the three moments it hurts.</p>
          <div className="snap">
            {PAIN.map(([Art, t, d]) => (
              <article className="pain" key={t}>
                <div className="art"><Art /></div>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="steps">
        <div className="wrap">
          <h2>From name to answer in three steps</h2>
          <ol className="tl">
            <span className="tl-track" aria-hidden><i className="tl-fill" /></span>
            {STEPS.map(([Ic, t, d]) => (
              <li key={t}>
                <span className="node"><Ic /></span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ol>
          <button className="cta" onClick={onCta}>Check my name</button>
        </div>
      </section>

      <section className="proof">
        <Guilloche className="rosette r2" />
        <div className="wrap">
          <h2>Trusted by founders across India</h2>
          <div className="stats">
            {STATS.map(([v, s, l]) => (
              <div key={l}><b><span className="count" data-to={v}>{v === 2019 ? '2019' : '0'}</span>{s}</b><span>{l}</span></div>
            ))}
          </div>
          <div className="snap t">
            {TESTI.map(([n, c, q]) => (
              <figure key={n}>
                <span className="qm" aria-hidden>“</span>
                <blockquote>{q}</blockquote>
                <figcaption><b>{n}</b><span>{c}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="faqs">
        <div className="wrap narrow">
          <h2>Quick answers</h2>
          {FAQ.map(([q, a], i) => (
            <div className={`faq ${open === i ? 'on' : ''}`} key={q}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>{q}<i aria-hidden /></button>
              <div className="faq-a"><p>{a}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="final">
        <div className="glow g1" aria-hidden />
        <div className="wrap">
          <h2>Check the name before you commit to it</h2>
          <p>Free, about 10 seconds, no sign-up.</p>
          <button className="cta" onClick={onCta}>Check my name</button>
        </div>
      </section>

      <footer className="ftr">
        <div className="wrap">
          <span className="logo-chip"><img src={logo} alt="Bizpole" height="24" /></span>
          <p>Palakkad (HQ), Bangalore, Hyderabad, Coimbatore, Noida, Pune, Dubai</p>
          <p>info@bizpole.in · +91 95399 95533</p>
          <small>© 2026 Bizpole Business Acumen Private Limited. Search results are for reference only and are not legal advice.</small>
        </div>
      </footer>
    </div>
  )
}

export function StickyCta({ onClick, visible }) {
  return (
    <div className={`sticky ${visible ? 'show' : ''}`}>
      <button className="cta" onClick={onClick}>Check my brand name, free</button>
    </div>
  )
}
