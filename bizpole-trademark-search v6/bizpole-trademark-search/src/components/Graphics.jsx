import { useId } from 'react'

// Guilloche rosette — the security-print pattern used on certificates and banknotes.
export function Guilloche({ className }) {
  const els = Array.from({ length: 28 }, (_, i) => (
    <ellipse key={i} cx="200" cy="200" rx="190" ry="62" transform={`rotate(${(i * 180) / 28} 200 200)`} />
  ))
  return (
    <svg className={className} viewBox="0 0 400 400" aria-hidden fill="none" stroke="currentColor" strokeWidth="0.7">
      {els}
      <circle cx="200" cy="200" r="196" />
      <circle cx="200" cy="200" r="70" />
    </svg>
  )
}

// Rotating registry seal with circular text and ® at the centre.
export function Seal({ className }) {
  const id = 'c' + useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden>
      <defs>
        <path id={id} d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="#13121A" />
      <circle cx="60" cy="60" r="55" fill="none" stroke="#E7BE57" strokeWidth="1" strokeDasharray="2 3" />
      <g className="seal-text">
        <text fill="#E7BE57" fontSize="8.6" fontWeight="700" fontFamily="DM Sans Variable, sans-serif">
          <textPath href={`#${id}`} textLength="276" lengthAdjust="spacing">INDIAN TRADEMARK REGISTRY • FREE CHECK • </textPath>
        </text>
      </g>
      <circle cx="60" cy="60" r="24" fill="#E7BE57" />
      <text x="60" y="70" textAnchor="middle" fontSize="30" fontWeight="800" fill="#13121A" fontFamily="Bricolage Grotesque Variable, sans-serif">®</text>
    </svg>
  )
}

// Ink-textured rubber stamp.
export function Stamp({ text, sub, color, className }) {
  const id = 's' + useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox="0 0 300 140" aria-label={`${text}. ${sub}`} role="img">
      <defs>
        <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -8 4.9" result="m" />
          <feComposite in="SourceGraphic" in2="m" operator="in" />
        </filter>
      </defs>
      <g filter={`url(#${id})`}>
        <rect x="6" y="6" width="288" height="128" rx="14" fill="none" stroke={color} strokeWidth="7" />
        <rect x="16" y="16" width="268" height="108" rx="8" fill="none" stroke={color} strokeWidth="2" />
        <text x="150" y="76" textAnchor="middle" fill={color} fontSize={Math.min(40, Math.floor(250 / (text.length * 0.64)))} fontWeight="800" letterSpacing="0.5" fontFamily="Bricolage Grotesque Variable, sans-serif">{text}</text>
        <text x="150" y="106" textAnchor="middle" fill={color} fontSize="14" fontWeight="700" letterSpacing="2.5" fontFamily="DM Sans Variable, sans-serif">{sub}</text>
      </g>
    </svg>
  )
}

// Pain-point illustrations (flat, two-tone).
export function ArtRejected() {
  return (
    <svg viewBox="0 0 200 130" aria-hidden>
      <rect x="40" y="14" width="96" height="108" rx="8" fill="#fff" stroke="#13121A" strokeWidth="2.5" />
      <rect x="54" y="30" width="44" height="7" rx="3.5" fill="#13121A" />
      <rect x="54" y="46" width="68" height="5" rx="2.5" fill="#d8d5df" />
      <rect x="54" y="58" width="60" height="5" rx="2.5" fill="#d8d5df" />
      <rect x="54" y="70" width="64" height="5" rx="2.5" fill="#d8d5df" />
      <g transform="rotate(-14 130 88)">
        <rect x="88" y="72" width="94" height="32" rx="6" fill="none" stroke="#EB6B5E" strokeWidth="4" />
        <text x="135" y="95" textAnchor="middle" fontSize="19" fontWeight="800" fill="#EB6B5E" fontFamily="Bricolage Grotesque Variable, sans-serif" letterSpacing="1">OBJECTED</text>
      </g>
      <circle cx="160" cy="28" r="14" fill="#E7BE57" stroke="#13121A" strokeWidth="2.5" />
      <text x="160" y="35" textAnchor="middle" fontSize="19" fontWeight="800" fill="#13121A" fontFamily="Bricolage Grotesque Variable, sans-serif">₹</text>
    </svg>
  )
}
export function ArtNotice() {
  return (
    <svg viewBox="0 0 200 130" aria-hidden>
      <rect x="28" y="30" width="144" height="86" rx="10" fill="#fff" stroke="#13121A" strokeWidth="2.5" />
      <path d="M30 34 L100 84 L170 34" fill="none" stroke="#13121A" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="100" cy="84" r="15" fill="#EB6B5E" stroke="#13121A" strokeWidth="2.5" />
      <path d="M100 76 v9 M100 90 v.5" stroke="#13121A" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M150 14 l8 14 h-16z" fill="#E7BE57" stroke="#13121A" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}
export function ArtRebrand() {
  return (
    <svg viewBox="0 0 200 130" aria-hidden>
      <path d="M40 52 L100 30 L160 52 V108 L100 124 L40 108 Z" fill="#E7BE57" stroke="#13121A" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M100 30 V124 M40 52 L100 74 L160 52" fill="none" stroke="#13121A" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="62" y="82" width="38" height="22" rx="4" fill="#fff" stroke="#13121A" strokeWidth="2" transform="rotate(8 81 93)" />
      <path d="M68 86 l26 14 M94 86 l-26 14" stroke="#EB6B5E" strokeWidth="3.5" strokeLinecap="round" transform="rotate(8 81 93)" />
    </svg>
  )
}

export const IconSearch = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
)
export const IconShield = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>
)
export const IconChat = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z" /><path d="M9 10c0 3 2 5 5 5l1.2-1.4-2-1-.8.7a3 3 0 01-1.7-1.7l.7-.8-1-2z" /></svg>
)
export const IconClock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
)
