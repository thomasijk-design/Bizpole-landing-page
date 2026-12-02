import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Stamp } from './Graphics.jsx'
import { track, adParams, submitLead } from '../lib/track.js'

const STEPS = ['Searching the Indian Trademark Registry', 'Matching similar sounds and spellings', 'Scoring conflict risk in every class']

export function Checking({ query }) {
  const ref = useRef(null)
  const [step, setStep] = useState(0)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.scan', { y: 40, opacity: 0, duration: 0.6, ease: 'power3.out' })
      gsap.fromTo('.laser', { top: '6%' }, { top: '88%', duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.fromTo('.scan-bar i', { scaleX: 0 }, { scaleX: 1, duration: 2.4, ease: 'power1.inOut' })
    }, ref)
    const t1 = setTimeout(() => setStep(1), 800)
    const t2 = setTimeout(() => setStep(2), 1650)
    return () => { ctx.revert(); clearTimeout(t1); clearTimeout(t2) }
  }, [])
  return (
    <div className="wrap" ref={ref}>
      <div className="scan">
        <div className="scan-name"><span>{query}</span><i className="laser" /></div>
        <div className="scan-bar"><i /></div>
        <ul>
          {STEPS.map((s, i) => (
            <li key={s} className={i < step ? 'done' : i === step ? 'now' : ''}>
              <span>{i < step ? '✓' : i === step ? <em className="spin sm" /> : ''}</span>{s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const RISK = {
  High: { n: 5, color: '#EB6B5E', stamp: 'CONFLICT FOUND', sub: 'HIGH RISK', head: 'This name is likely to clash', body: 'Similar marks are already registered in your space. Filing it as it is could get an objection.' },
  Medium: { n: 3, color: '#D55020', stamp: 'NEEDS REVIEW', sub: 'MEDIUM RISK', head: 'Some close matches turned up', body: 'It’s not a clear stop, but an expert should look at the close matches before you commit.' },
  Low: { n: 1, color: '#2E9E6F', stamp: 'LOOKS CLEAR', sub: 'LOW RISK', head: 'No close matches so far', body: 'Few similar marks found. Have an expert confirm before you file or print anything.' },
}

function LeadForm({ brand, onSent }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [errs, setErrs] = useState({})
  const [busy, setBusy] = useState(false)
  const [fail, setFail] = useState('')

  async function submit(e) {
    e.preventDefault()
    const er = {}
    if (name.trim().length < 2) er.name = 'Enter your name.'
    if (!/^[6-9]\d{9}$/.test(phone)) er.phone = 'Enter a valid 10-digit mobile number.'
    setErrs(er)
    if (Object.keys(er).length) return
    setBusy(true)
    setFail('')
    try {
      await submitLead({ name: name.trim(), phone: `+91${phone}`, brand, page: location.pathname, ...adParams() })
      track('Lead', { brand, value: 1, currency: 'INR' })
      onSent(phone)
    } catch {
      track('LeadError', { brand })
      setFail('Couldn’t send your request. Try again, or call +91 95399 95533.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="lead" onSubmit={submit} noValidate>
      <h3>Get the full report on WhatsApp</h3>
      <p>Every match, who owns it, which class, and an expert’s advice on “{brand}”. Free.</p>
      <label>
        Your name
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" autoComplete="name" aria-invalid={!!errs.name} />
        {errs.name && <em>{errs.name}</em>}
      </label>
      <label>
        WhatsApp number
        <div className="phone">
          <span>+91</span>
          <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} inputMode="numeric" autoComplete="tel-national" placeholder="10-digit number" aria-invalid={!!errs.phone} />
        </div>
        {errs.phone && <em>{errs.phone}</em>}
      </label>
      <button className="cta" disabled={busy}>{busy ? <span className="spin" aria-label="Sending" /> : 'Send me the report'}</button>
      {fail && <p className="err" role="alert">{fail}</p>}
      <p className="fine">Only your report. No spam, no surprise calls.</p>
    </form>
  )
}

export function Verdict({ data, query }) {
  const ref = useRef(null)
  const [sent, setSent] = useState(null)
  const r = RISK[data.risk]
  const counts = data.rows.reduce((a, x) => ({ ...a, [x.status]: (a[x.status] || 0) + 1 }), {})

  // The memorable moment: the stamp slams down on the slip.
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      tl.from('.rs', { y: 40, opacity: 0, duration: 0.6, ease: 'power3.out' })
        .fromTo('.stamp', { scale: 2.8, opacity: 0, rotate: -26 }, { scale: 1, opacity: 1, rotate: -7, duration: 0.26, ease: 'power4.in' }, '+=0.1')
        .fromTo('.stamp-ring', { scale: 0.5, opacity: 0.7 }, { scale: 2.4, opacity: 0, duration: 0.8, ease: 'power2.out' }, '<0.22')
        .to('.rs', { x: 7, duration: 0.05, yoyo: true, repeat: 5, ease: 'none' }, '<')
        .to('.rs', { x: 0, duration: 0.05 })
        .from('.seg', { scaleX: 0, transformOrigin: 'left', duration: 0.28, stagger: 0.09, ease: 'power2.out' }, '-=0.2')
        .from('.rs-body > *', { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.5')
        .from('.lead-card', { y: 40, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .from('.ledger', { y: 40, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
    }, ref)
    return () => ctx.revert()
  }, [data])

  useEffect(() => {
    if (sent) gsap.from('.sent-ok', { scale: 0.5, opacity: 0, duration: 0.6, ease: 'back.out(2.2)' })
  }, [sent])

  return (
    <div className="wrap" ref={ref}>
      <div className="verdict">
        <article className="rs" style={{ '--c': r.color }}>
          <div className="stamp-box">
            <i className="stamp-ring" />
            <Stamp className="stamp" text={r.stamp} sub={r.sub} color={r.color} />
          </div>
          <div className="rs-body">
            <h2>{r.head}</h2>
            <p>{r.body}</p>
            <div className="meter" aria-label={`${data.risk} risk`}>
              {[0, 1, 2, 3, 4].map((i) => <i key={i} className={`seg ${i < r.n ? 'on' : ''}`} />)}
            </div>
            <div className="chips">
              <span className="big"><b>{data.total.toLocaleString('en-IN')}</b> results for “{query}”</span>
              {Object.entries(counts).map(([k, n]) => (
                <span key={k} className={`st st-${k.toLowerCase()}`}>{n} {k.toLowerCase()}</span>
              ))}
            </div>
          </div>
        </article>

        <div className="lead-card">
          {sent ? (
            <div className="sent">
              <div className="sent-ok">✓</div>
              <h3>Your report is on its way</h3>
              <p>We’ll send it to <b>+91 {sent}</b> on WhatsApp. An expert replies within 2 working hours.</p>
              <a className="cta alt" href="https://wa.me/919539995533">Chat with an expert now</a>
            </div>
          ) : (
            <LeadForm brand={query} onSent={setSent} />
          )}
        </div>

        <div className={`ledger ${sent ? '' : 'locked'}`}>
          <p className="ledger-t">Closest marks in the registry</p>
          {data.rows.map((x, i) => (
            <div className={`lrow ${!sent && i >= 2 ? 'blur' : ''}`} key={x.id}>
              <div><b>{x.mark}</b><small>{x.owner}</small></div>
              <div className="lr"><i className={`st st-${x.status.toLowerCase()}`}>{x.status}</i><small>Class {x.cls}</small></div>
            </div>
          ))}
          {!sent && <p className="more">{(data.total - 2).toLocaleString('en-IN')} more matches are in your WhatsApp report.</p>}
        </div>
      </div>
    </div>
  )
}
