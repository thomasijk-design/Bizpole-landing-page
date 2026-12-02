import { useEffect, useState } from 'react'
import useSmoothScroll, { scrollControl } from './hooks/useSmoothScroll.js'
import Hero from './components/Hero.jsx'
import { Checking, Verdict } from './components/Results.jsx'
import { Header, Below, StickyCta } from './components/Sections.jsx'
import { searchTrademarks } from './lib/mock.js'
import { track, initialBrand } from './lib/track.js'

export default function App() {
  useSmoothScroll()
  const [phase, setPhase] = useState('idle') // idle | checking | done
  const [data, setData] = useState(null)
  const [query, setQuery] = useState('')
  const [stick, setStick] = useState(false)

  useEffect(() => {
    track('ViewContent', { content_name: 'trademark-search' })
    const onScroll = () => setStick(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  async function onSearch(q) {
    track('Search', { search_string: q })
    setQuery(q)
    setData(null)
    setPhase('checking')
    // second screen: jump straight to the top of the results view
    window.scrollTo(0, 0)
    scrollControl.to('#top', { offset: 0, immediate: true })
    // minimum 2.5s so the "checking" steps feel like real work
    const [res] = await Promise.all([searchTrademarks(q), new Promise((r) => setTimeout(r, 2500))])
    setData(res)
    setPhase('done')
    track('ResultShown', { search_string: q, risk: res.risk })
  }

  const reset = () => {
    setPhase('idle')
    window.scrollTo(0, 0)
    scrollControl.to('#top', { offset: 0, immediate: true })
  }

  const toSearch = () => {
    scrollControl.to('#top', { offset: 0 })
    setTimeout(() => document.getElementById('brand-input')?.focus({ preventScroll: true }), 700)
  }

  return (
    <>
      <Header />
      <main id="top">
        {phase === 'idle' ? (
          <Hero onSearch={onSearch} busy={false} initial={query || initialBrand()} />
        ) : (
          <section id="results" className="results">
            <div className="wrap">
              <button className="back" onClick={reset}>← Check another name</button>
            </div>
            {phase === 'checking' ? <Checking query={query} key={query} /> : <Verdict data={data} query={query} key={query} />}
          </section>
        )}
        <Below onCta={toSearch} />
      </main>
      <StickyCta visible={stick && phase === 'idle'} onClick={toSearch} />
    </>
  )
}
