import { useMemo, useState } from 'react'
import { CheckCircle2, Phone, X } from 'lucide-react'
import '../styles/Receiving.scss'

const startingItems = [
  { id: 'PL-1042', animal: 'Dog · Limping', urgency: 'High', scout: 'Rahul S.', state: 'waiting', time: 'Arrived 4:38 PM' },
  { id: 'PL-1039', animal: 'Dog · Road accident', urgency: 'Critical', scout: 'Sneha K.', state: 'waiting', time: 'Arrived 4:25 PM' },
  { id: 'PL-1036', animal: 'Cat · Trapped', urgency: 'Medium', scout: 'Vikram P.', state: 'waiting', time: 'Arrived 4:10 PM' },
  { id: 'PL-1040', animal: 'Bird · Wing injury', urgency: 'Medium', scout: 'Amit G.', state: 'transit', time: 'ETA 6 mins' },
  { id: 'PL-1035', animal: 'Dog · Bleeding', urgency: 'High', scout: 'Pooja N.', state: 'transit', time: 'ETA 12 mins' },
  { id: 'PL-1034', animal: 'Dog · Sick', urgency: 'Critical', scout: 'Rohan M.', state: 'transit', time: 'ETA 18 mins' },
]

export default function Receiving() {
  const [items, setItems] = useState(startingItems)
  const [tab, setTab] = useState('waiting')
  const [pending, setPending] = useState(null)
  const [toast, setToast] = useState('')
  const visible = useMemo(() => items.filter((item) => item.state === tab), [items, tab])

  function confirmReceived() {
    setItems((current) => current.filter((item) => item.id !== pending.id))
    setPending(null)
    setToast('Case marked as received')
    window.setTimeout(() => setToast(''), 2800)
  }

  return (
    <section className="ngo-receiving ngo-page" aria-labelledby="receiving-title">
      <div className="receiving-heading"><h1 className="ngo-page-title" id="receiving-title">Receiving</h1>{toast && <p className="receiving-toast" role="status"><CheckCircle2 size={17} />{toast}</p>}</div>
      <div className="receiving-tabs" role="tablist" aria-label="Receiving status">
        <button type="button" role="tab" aria-selected={tab === 'transit'} className={tab === 'transit' ? 'is-active' : ''} onClick={() => setTab('transit')}>On the way <span>{items.filter((item) => item.state === 'transit').length}</span></button>
        <button type="button" role="tab" aria-selected={tab === 'waiting'} className={tab === 'waiting' ? 'is-active' : ''} onClick={() => setTab('waiting')}>Waiting to receive <span>{items.filter((item) => item.state === 'waiting').length}</span></button>
      </div>
      <div className="ngo-table-wrap"><table className="ngo-table receiving-table"><thead><tr><th>Case ID</th><th>Animal &amp; issue</th><th>Urgency</th><th>Scout</th><th>ETA / arrival time</th><th>Action</th></tr></thead><tbody>
        {visible.map((item) => <tr key={item.id}><td className="ngo-tabular">#{item.id}</td><td>{item.animal}</td><td><span className={`ngo-badge badge-${item.urgency.toLowerCase()}`}>{item.urgency}</span></td><td>{item.scout} <a className="receiving-call" href="tel:+912200000000" aria-label={`Call ${item.scout}`}><Phone size={14} /></a></td><td>{item.time}</td><td>{item.state === 'waiting' ? <button type="button" className="receiving-action" onClick={() => setPending(item)}>Confirm received</button> : <span className="receiving-transit">In transit</span>}</td></tr>)}
      </tbody></table>{visible.length === 0 && <p className="ngo-empty">No animals are {tab === 'waiting' ? 'waiting to be received' : 'on the way'}.</p>}</div>
      {pending && <div className="receiving-overlay" role="presentation" onClick={() => setPending(null)}><section className="receiving-dialog" role="dialog" aria-modal="true" aria-labelledby="receiving-dialog-title" onClick={(event) => event.stopPropagation()}><button type="button" className="receiving-close" onClick={() => setPending(null)} aria-label="Close confirmation"><X size={18} /></button><h2 id="receiving-dialog-title">Confirm animal received</h2><p>Mark <strong>#{pending.id}</strong> ({pending.animal}) as received by Paws Care?</p><label htmlFor="receive-note">Note (optional)</label><textarea id="receive-note" rows="2" placeholder="Add intake or kennel note" /><div className="receiving-dialog-actions"><button type="button" onClick={() => setPending(null)}>Cancel</button><button className="receiving-action" type="button" onClick={confirmReceived}>Confirm received</button></div></section></div>}
    </section>
  )
}
