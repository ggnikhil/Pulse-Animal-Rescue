import { useMemo, useState } from 'react'
import { MoreHorizontal, Plus, Search, X } from 'lucide-react'

const initialScouts = [
  { id: 'SC-101', name: 'Rahul S.', phone: '+91 98201 41820', area: 'Bandra West', vehicle: 'Motorcycle', status: 'On a case', currentCase: '#PL-1040', rescues: 32 },
  { id: 'SC-102', name: 'Sneha K.', phone: '+91 98202 41821', area: 'Andheri West', vehicle: 'Car', status: 'On a case', currentCase: '#PL-1039', rescues: 26 },
  { id: 'SC-103', name: 'Vikram P.', phone: '+91 98203 41822', area: 'Kurla West', vehicle: 'Motorcycle', status: 'Free', currentCase: '—', rescues: 19 },
  { id: 'SC-104', name: 'Ananya M.', phone: '+91 98204 41823', area: 'Dadar East', vehicle: 'Car', status: 'Free', currentCase: '—', rescues: 15 },
  { id: 'SC-105', name: 'Rohan D.', phone: '+91 98205 41824', area: 'Santacruz West', vehicle: 'Motorcycle', status: 'Offline', currentCase: '—', rescues: 11 },
]

const fieldClass = 'w-full rounded-input border-base bg-surface px-3 py-2 type-body-md text-ink focus-ring'
const labelClass = 'flex flex-col gap-1.5 type-label-sm text-warm-brown'

export default function Scouts() {
  const [scouts, setScouts] = useState(initialScouts)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [draft, setDraft] = useState(null)
  const [notice, setNotice] = useState('')
  const visible = useMemo(() => scouts.filter((scout) => `${scout.id} ${scout.name} ${scout.area} ${scout.phone}`.toLowerCase().includes(query.toLowerCase()) && (status === 'all' || scout.status === status)), [scouts, query, status])

  function saveScout(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const scout = { id: draft?.id || `SC-${101 + scouts.length}`, name: form.get('name'), phone: form.get('phone'), area: form.get('area'), vehicle: form.get('vehicle'), status: draft?.status || 'Free', currentCase: draft?.currentCase || '—', rescues: draft?.rescues || 0 }
    setScouts((items) => draft?.id ? items.map((item) => item.id === scout.id ? scout : item) : [scout, ...items])
    setDraft(null)
    setNotice(draft?.id ? 'Scout updated' : 'Scout added')
    window.setTimeout(() => setNotice(''), 2400)
  }

  return (
    <section className="ngo-page flex flex-col gap-5 text-ink" aria-labelledby="scouts-title">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="ngo-page-title" id="scouts-title">Scouts</h1>
        <button className="inline-flex min-h-tap items-center gap-2 rounded-full border-base bg-primary px-5 type-label-md text-on-primary" type="button" onClick={() => setDraft({})}><Plus size={18} />Add scout</button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex min-w-60 flex-1 items-center gap-2 rounded-input border-base bg-surface px-3 py-2 text-muted focus-within:border-primary">
          <Search size={18} aria-hidden="true" /><input className="min-w-0 flex-1 bg-transparent type-body-md text-ink outline-none placeholder:text-muted" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by scout ID, name, or area" aria-label="Search scouts" />
        </label>
        <select className="min-h-tap rounded-input border-base bg-surface px-3 type-label-md text-ink" value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status"><option value="all">Status: All</option><option>Free</option><option>On a case</option><option>Offline</option></select>
      </div>
      {notice && <p className="type-body-md text-teal" role="status">{notice}</p>}
      <div className="overflow-x-auto border-base rounded-md bg-card">
        <table className="w-full border-collapse text-left">
          <thead><tr className="border-b border-ink/20 bg-cream type-label-sm text-muted"><th className="px-3 py-3">Scout ID</th><th className="px-3 py-3">Name</th><th className="px-3 py-3">Phone</th><th className="px-3 py-3">Area</th><th className="px-3 py-3">Vehicle</th><th className="px-3 py-3">Status</th><th className="px-3 py-3">Current case</th><th className="px-3 py-3 text-right">Total rescues</th><th className="px-2 py-3"><span className="sr-only">Actions</span></th></tr></thead>
          <tbody>{visible.map((scout) => <tr className="border-b border-ink/10 last:border-0 type-body-md" key={scout.id}>
            <td className="whitespace-nowrap px-3 py-3 tabular-nums">{scout.id}</td><td className="whitespace-nowrap px-3 py-3">{scout.name}</td><td className="whitespace-nowrap px-3 py-3 tabular-nums">{scout.phone}</td><td className="whitespace-nowrap px-3 py-3">{scout.area}</td><td className="whitespace-nowrap px-3 py-3">{scout.vehicle}</td>
            <td className="whitespace-nowrap px-3 py-3"><span className={`badge ${scout.status === 'Free' ? 'badge-resolved' : scout.status === 'Offline' ? 'bg-cream text-muted' : 'badge-pending'}`}>{scout.status}</span></td><td className="whitespace-nowrap px-3 py-3 tabular-nums">{scout.currentCase}</td><td className="px-3 py-3 text-right tabular-nums">{scout.rescues}</td><td className="px-2 py-3"><button type="button" className="inline-flex size-9 items-center justify-center rounded-full text-ink hover:bg-cream focus-ring" aria-label={`Edit ${scout.name}`} onClick={() => setDraft(scout)}><MoreHorizontal size={19} /></button></td>
          </tr>)}</tbody>
        </table>
        {visible.length === 0 && <p className="px-6 py-12 text-center type-body-md text-muted">No scouts match the current filter.</p>}
      </div>
      {draft && <div className="fixed inset-0 z-modal flex items-center justify-center bg-ink/30 p-4" role="presentation" onClick={() => setDraft(null)}><form className="w-full max-w-form rounded-md border-base bg-card p-5 flex flex-col gap-4" role="dialog" aria-modal="true" aria-labelledby="scout-dialog-title" onSubmit={saveScout} onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between"><h2 className="type-title-lg text-ink" id="scout-dialog-title">{draft.id ? 'Edit scout' : 'Add scout'}</h2><button className="inline-flex size-9 items-center justify-center rounded-full hover:bg-cream focus-ring" type="button" onClick={() => setDraft(null)} aria-label="Close"><X size={18} /></button></div>
        <label className={labelClass}>Name<input className={fieldClass} name="name" required defaultValue={draft.name || ''} /></label><label className={labelClass}>Phone<input className={fieldClass} name="phone" type="tel" required defaultValue={draft.phone || ''} /></label><label className={labelClass}>Area<input className={fieldClass} name="area" required defaultValue={draft.area || ''} /></label><label className={labelClass}>Vehicle<select className={fieldClass} name="vehicle" defaultValue={draft.vehicle || 'Motorcycle'}><option>Motorcycle</option><option>Car</option><option>Van</option></select></label>
        <div className="flex justify-end gap-3 pt-2"><button className="min-h-tap rounded-full border-base bg-cream px-5 type-label-md" type="button" onClick={() => setDraft(null)}>Cancel</button><button className="min-h-tap rounded-full border-base bg-primary px-5 type-label-md text-on-primary" type="submit">Save scout</button></div>
      </form></div>}
    </section>
  )
}
