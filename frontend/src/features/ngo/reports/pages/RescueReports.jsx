import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import '../styles/RescueReports.scss'

const initialReports = [
  { id: 'PL-1042', animal: 'Dog · Limping', area: 'Bandra West', urgency: 'High', scout: 'Not assigned', status: 'New', time: '4:12 PM' },
  { id: 'PL-1041', animal: 'Cat · Trapped', area: 'Kurla West', urgency: 'Critical', scout: 'Not assigned', status: 'New', time: '3:54 PM' },
  { id: 'PL-1040', animal: 'Bird · Wing injury', area: 'Dadar East', urgency: 'Medium', scout: 'Rahul S.', status: 'Active', time: '3:20 PM' },
  { id: 'PL-1039', animal: 'Dog · Road accident', area: 'Andheri West', urgency: 'Critical', scout: 'Sneha K.', status: 'Active', time: '2:45 PM' },
  { id: 'PL-1038', animal: 'Dog · Bleeding', area: 'Bandra East', urgency: 'High', scout: 'Vikram P.', status: 'Completed', time: '1:15 PM' },
  { id: 'PL-1037', animal: 'Cat · Sick', area: 'Santacruz West', urgency: 'Medium', scout: 'Rahul S.', status: 'Completed', time: '11:40 AM' },
]

const tabs = ['All', 'New', 'Active', 'Completed']

export default function RescueReports() {
  const [reports, setReports] = useState(initialReports)
  const [tab, setTab] = useState('All')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [urgency, setUrgency] = useState('all')
  const [selected, setSelected] = useState(null)

  const visible = useMemo(() => reports.filter((report) => {
    const searchMatch = `${report.id} ${report.area} ${report.animal}`.toLowerCase().includes(query.toLowerCase())
    return searchMatch && (tab === 'All' || report.status === tab) && (status === 'all' || report.status === status) && (urgency === 'all' || report.urgency === urgency)
  }), [reports, tab, query, status, urgency])

  const counts = { All: 38, New: 14, Active: 6, Completed: 18 }

  function assignScout() {
    if (!selected) return
    setReports((items) => items.map((item) => item.id === selected.id ? { ...item, scout: 'Rahul S.', status: 'Active' } : item))
    setSelected((item) => ({ ...item, scout: 'Rahul S.', status: 'Active' }))
  }

  return (
    <section className="ngo-reports ngo-page" aria-labelledby="reports-title">
      <h1 className="ngo-page-title" id="reports-title">Rescue Reports</h1>
      <div className="reports-tabs" role="tablist" aria-label="Filter reports by status">
        {tabs.map((item) => <button key={item} type="button" role="tab" aria-selected={tab === item} className={tab === item ? 'is-active' : ''} onClick={() => setTab(item)}><span>{item}</span><span className="reports-count">{counts[item]}</span></button>)}
      </div>
      <div className="reports-toolbar">
        <label className="reports-search"><Search size={18} aria-hidden="true" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by case ID or area" aria-label="Search by case ID or area" /></label>
        <div className="reports-filters">
          <select aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">Status: All</option>{tabs.slice(1).map((item) => <option key={item}>{item}</option>)}</select>
          <select aria-label="Filter by urgency" value={urgency} onChange={(event) => setUrgency(event.target.value)}><option value="all">Urgency: All</option><option>Critical</option><option>High</option><option>Medium</option></select>
          <select aria-label="Filter by date"><option>Date: Today</option><option>Last 7 days</option><option>Last 30 days</option></select>
        </div>
      </div>
      <div className="ngo-table-wrap"><table className="ngo-table"><thead><tr><th>Case ID</th><th>Animal &amp; issue</th><th>Area</th><th>Urgency</th><th>Scout</th><th>Status</th><th>Reported time</th></tr></thead><tbody>
        {visible.map((report) => <tr key={report.id} tabIndex="0" onClick={() => setSelected(report)} onKeyDown={(event) => { if (event.key === 'Enter') setSelected(report) }}><td className="ngo-tabular">#{report.id}</td><td>{report.animal}</td><td>{report.area}</td><td><span className={`ngo-badge badge-${report.urgency.toLowerCase()}`}>{report.urgency}</span></td><td className={report.scout === 'Not assigned' ? 'ngo-muted' : ''}>{report.scout}</td><td><span className={`ngo-badge badge-${report.status.toLowerCase()}`}>{report.status}</span></td><td className="ngo-tabular">{report.time}</td></tr>)}
      </tbody></table>{visible.length === 0 && <p className="ngo-empty">No reports match these filters.</p>}</div>
      <div className="reports-pagination"><span>Showing {visible.length} of 38 reports</span><div><button type="button" disabled>Previous</button><button type="button" className="is-current">1</button><button type="button">2</button><button type="button">3</button><span>… 7</span><button type="button">Next</button></div></div>
      {selected && <div className="report-overlay" role="presentation" onClick={() => setSelected(null)}><aside className="report-detail" role="dialog" aria-modal="true" aria-labelledby="report-detail-title" onClick={(event) => event.stopPropagation()}><button className="report-close" type="button" onClick={() => setSelected(null)} aria-label="Close report details"><X size={20} /></button><p className="ngo-muted">Report details</p><h2 id="report-detail-title">#{selected.id}</h2><dl><div><dt>Animal &amp; issue</dt><dd>{selected.animal}</dd></div><div><dt>Area</dt><dd>{selected.area}</dd></div><div><dt>Urgency</dt><dd>{selected.urgency}</dd></div><div><dt>Scout</dt><dd>{selected.scout}</dd></div><div><dt>Status</dt><dd>{selected.status}</dd></div></dl>{selected.status === 'New' && <button className="ngo-primary-button" type="button" onClick={assignScout}>Assign to Rahul S.</button>}</aside></div>}
    </section>
  )
}
