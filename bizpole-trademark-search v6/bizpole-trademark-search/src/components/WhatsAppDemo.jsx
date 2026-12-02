import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Looping demo of the free report landing in WhatsApp. Illustrative sample data.
export default function WhatsAppDemo() {
  const root = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const q = gsap.utils.selector(root)
    if (reduce) return // everything stays visible and static

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4, paused: true })
      tl.set(q('.wa-msg'), { opacity: 0, y: 18, scale: 0.96, transformOrigin: 'left top' })
        .set(q('.wa-typing'), { opacity: 0, y: 8 })
        .set(q('.seg-wa'), { scaleX: 0, transformOrigin: 'left' })
        .set(q('.tick'), { color: '#9aa5ab' })
        .set(q('.wa-typing'), { height: 'auto', marginTop: 0 })
        // 1. typing
        .to(q('.wa-typing'), { opacity: 1, y: 0, duration: 0.3 }, 0.4)
        .to(q('.wa-typing i'), { y: -4, duration: 0.3, stagger: { each: 0.12, repeat: 3, yoyo: true }, ease: 'sine.inOut' }, 0.5)
        .to(q('.wa-typing'), { opacity: 0, height: 0, marginTop: 0, duration: 0.2 }, 1.9)
        // 2. greeting
        .to(q('.m1'), { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.6)' }, 2.0)
        // 3. report card
        .to(q('.m2'), { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.4)' }, 3.0)
        .to(q('.seg-wa'), { scaleX: 1, duration: 0.25, stagger: 0.1, ease: 'power2.out' }, 3.5)
        // 4. next step
        .to(q('.m3'), { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.6)' }, 4.8)
        .to(q('.tick'), { color: '#53bdeb', duration: 0.3, stagger: 0.15 }, 5.6)
        .to({}, { duration: 3 }) // hold

      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause()), { threshold: 0.25 })
      io.observe(root.current)
      return () => io.disconnect()
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <div className="wa-wrap">
      <p className="wa-t">This is how your free report arrives</p>
      <div className="wa" ref={root} role="img" aria-label="Sample WhatsApp chat: Bizpole sends a free trademark report with the conflict risk and next steps.">
        <div className="wa-bar">
          <span className="wa-av">B</span>
          <div><b>Bizpole</b><small>online</small></div>
        </div>
        <div className="wa-body">
          <div className="wa-typing"><i /><i /><i /></div>

          <div className="wa-msg m1">
            Hi! Your free trademark report for <b>PETJOY</b> is ready.
            <span className="wa-time">10:42 <span className="tick">✓✓</span></span>
          </div>

          <div className="wa-msg m2 wa-card">
            <div className="wa-card-h"><b>Trademark report</b><em>Sample</em></div>
            <div className="wa-card-name">PETJOY</div>
            <div className="meter-wa">
              {[0, 1, 2, 3, 4].map((i) => <i key={i} className={`seg-wa ${i < 4 ? 'on' : ''}`} />)}
            </div>
            <dl>
              <div><dt>Conflict risk</dt><dd>High</dd></div>
              <div><dt>Similar marks found</dt><dd>251</dd></div>
              <div><dt>Owners and classes</dt><dd>Listed</dd></div>
              <div><dt>Expert advice</dt><dd>Included</dd></div>
            </dl>
            <span className="wa-time">10:42 <span className="tick">✓✓</span></span>
          </div>

          <div className="wa-msg m3">
            An expert will message you within 2 hours with your next step.
            <span className="wa-time">10:43 <span className="tick">✓✓</span></span>
          </div>
        </div>
      </div>
    </div>
  )
}
