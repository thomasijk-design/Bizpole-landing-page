// Stubbed search. Replace `searchTrademarks` with a call to the real registry search API.
const STATUSES = ['Registered', 'Objected', 'Pending', 'Opposed', 'Abandoned', 'Registered']
const OWNERS = [
  'Sunrise Foods Pvt Ltd',
  'Kalpana Traders',
  'Nova Retail LLP',
  'Anand Enterprises',
  'GreenLeaf Organics',
  'Metro Lifestyle Pvt Ltd',
  'S. Ramesh',
  'Orbit Tech Solutions',
]
const CLASSES = [3, 5, 9, 16, 25, 29, 30, 35, 41, 42]

function hash(str) {
  let h = 7
  for (const c of str.toLowerCase()) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return h
}

export function searchTrademarks(query, cls = 'All classes') {
  const h = hash(query + cls)
  const total = 120 + (h % 1400)
  const rows = Array.from({ length: 6 }, (_, i) => {
    const k = ((h >>> i) + i * 17) >>> 0
    const suffix = ['', ' Co', 'ify', ' Plus', ' India', 'ly'][i]
    return {
      id: `TM-${(5000000 + ((h + i * 7919) % 900000)).toString()}`,
      mark: (query.trim() + suffix).toUpperCase(),
      owner: OWNERS[k % OWNERS.length],
      cls: cls === 'All classes' ? CLASSES[k % CLASSES.length] : Number(cls.replace(/\D/g, '')) || 35,
      status: STATUSES[k % STATUSES.length],
      year: 2012 + (k % 13),
    }
  })
  const registered = rows.filter((r) => r.status === 'Registered').length
  const risk = registered >= 3 ? 'High' : registered >= 1 ? 'Medium' : 'Low'
  return new Promise((res) => setTimeout(() => res({ total, rows, risk }), 1100))
}
