import { Component } from 'react'

// If anything throws while rendering, show a usable fallback instead of a blank page.
export default class ErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(err) {
    try { window.dataLayer = window.dataLayer || []; window.dataLayer.push({ event: 'tm_RenderError', message: String(err?.message || err) }) } catch {}
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div style={{ minHeight: '100vh', background: '#13121a', color: '#fff', display: 'grid', placeItems: 'center', padding: 24, textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
        <div style={{ maxWidth: 360 }}>
          <h1 style={{ fontSize: 28, marginBottom: 10 }}>Something went wrong</h1>
          <p style={{ color: '#b9b6c4', marginBottom: 22 }}>Reload the page to try again, or talk to us directly.</p>
          <button onClick={() => location.reload()} style={{ width: '100%', minHeight: 54, border: 0, borderRadius: 14, background: '#f5c518', fontWeight: 700, fontSize: 17, marginBottom: 12 }}>Reload</button>
          <a href="tel:+919539995533" style={{ color: '#e7be57' }}>Call +91 95399 95533</a>
        </div>
      </div>
    )
  }
}
