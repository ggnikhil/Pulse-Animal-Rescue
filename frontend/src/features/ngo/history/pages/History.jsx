import { useMemo, useState } from 'react'
import { Download, Search } from 'lucide-react'
import '../styles/History.scss'

const cases = [
  { id: 'PL-1038', date: '31 Dec 2026', animal: 'Dog · Bleeding', area: 'Bandra East', scout: 'Vikram P.', result: 'Received by NGO', totalTime: '42 min' },
  { id: 'PL-1037', date: '31 Dec 2026', animal: 'Cat · Sick', area: 'Santacruz West', scout: 'Rahul S.', result: 'Treated on spot', totalTime: '35 min' },
  { id: 'PL-1032', date: '30 Dec 2026', animal: 'Dog · Limping', area: 'Bandra West', scout: 'Sneha K.', result: 'Received by NGO', totalTime: '58 min' },
  { id: 'PL-1029', date: '30 Dec 2026', animal: 'Bird · Injured', area: 'Dadar East', scout: 'Vikram P.', result: 'Treated on spot', totalTime: '27 min' },
  { id: 'PL-1024', date: '29 Dec 2026', animal: 'Cat · Trapped', area: 'Kurla West', scout: 'Ananya M.', result: 'Not found', totalTime: '19 min' },
  { id: 'PL-1021', date: '28 Dec 2026', animal: 'Dog · Road accident', area: 'Andheri West', scout: 'Rohan D.', result: 'Received by NGO', totalTime: '51 min' },
]

export default function History() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState('all')
  const [scout, setScout] = useState('all')
  const [page, setPage] = useState(1)
  const filtered = useMemo(() => cases.filter((item) => `${item.id} ${item.animal} ${item.area}`.toLowerCase().includes(query.toLowerCase()) && (result === 'all' || item.result === result) && (scout === 'all' || item.scout === scout)), [query, result, scout])

  function exportCsv() {
    const rows = [['Case ID', 'Date', 'Animal & issue', 'Area', 'Scout', 'Result', 'Total time'], ...filtered.map((item) => [item.id, item.date, item.animal, item.area, item.scout, item.result, item.totalTime])]
    const blob = new Blob([rows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n')], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'pulse-ngo-history.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="ngo-history ngo-page" aria-labelledby="history-title">
      <h1 className="ngo-page-title" id="history-title">History</h1>
      <div className="history-toolbar"><div className="history-filters"><select aria-label="Filter by date"><option>Date: Last 30 days</option><option>Last 7 days</option><option>Today</option><option>All time</option></select><select aria-label="Filter by result" value={result} onChange={(event) => setResult(event.target.value)}><option value="all">Result: All</option><option>Received by NGO</option><option>Treated on spot</option><option>Not found</option></select><select aria-label="Filter by scout" value={scout} onChange={(event) => setScout(event.target.value)}><option value="all">Scout: All</option>{[...new Set(cases.map((item) => item.scout))].map((name) => <option key={name}>{name}</option>)}</select><label className="history-search"><Search size={17} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search case ID, animal, or area" aria-label="Search case ID, animal, or area" /></label></div><button className="history-export" type="button" onClick={exportCsv}><Download size={17} />Export CSV</button></div>
      <div className="ngo-table-wrap"><table className="ngo-table history-table"><thead><tr><th>Case ID</th><th>Date</th><th>Animal &amp; issue</th><th>Area</th><th>Scout</th><th>Result</th><th>Total time</th></tr></thead><tbody>{filtered.map((item) => <tr key={item.id}><td className="ngo-tabular">#{item.id}</td><td className="ngo-tabular">{item.date}</td><td>{item.animal}</td><td>{item.area}</td><td>{item.scout}</td><td><span className={`ngo-badge ${item.result === 'Not found' ? 'badge-high' : item.result === 'Treated on spot' ? 'badge-medium' : 'badge-completed'}`}>{item.result}</span></td><td className="ngo-tabular">{item.totalTime}</td></tr>)}</tbody></table>{filtered.length === 0 && <p className="ngo-empty">No closed cases match the current filters.</p>}</div>
      <div className="history-pagination"><span>Showing 1–{filtered.length} of 18 closed cases</span><div><button type="button" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={page === 1}>Previous</button>{[1, 2, 3].map((number) => <button type="button" key={number} className={page === number ? 'is-current' : ''} onClick={() => setPage(number)}>{number}</button>)}<button type="button" onClick={() => setPage((value) => Math.min(3, value + 1))} disabled={page === 3}>Next</button></div></div>
    </section>
  )
}
