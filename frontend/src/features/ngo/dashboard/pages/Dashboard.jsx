import { ClipboardList, CheckCircle2, Clock3, Bike } from 'lucide-react'
import '../styles/Dashboard.scss'

const metrics = [
  { label: 'New reports', value: '14', icon: ClipboardList, tone: 'blue', href: '#rescue-reports' },
  { label: 'Active rescues', value: '6', icon: Bike, tone: 'amber', href: '#active-rescues' },
  { label: 'Waiting to receive', value: '3', icon: Clock3, tone: 'red', href: '#receiving' },
  { label: 'Completed today', value: '18', icon: CheckCircle2, tone: 'green', href: '#history' },
]

export default function Dashboard() {
  const today = new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date()).toUpperCase()

  return (
    <section className="ngo-dashboard" aria-labelledby="ngo-dashboard-title">
      <h1 className="ngo-page-title" id="ngo-dashboard-title">Home</h1>


      <div className="ngo-dashboard-content">
        <div className="ngo-greeting">
          <p className="ngo-date">{today}</p>
          <h2>Good morning, <span>Priya</span></h2>
          <p>Pick a module to get started.</p>
        </div>

        <div className="ngo-metrics" aria-label="Today’s rescue overview">
          {metrics.map(({ label, value, icon: Icon, tone, href }) => (
            <a className="ngo-metric-card" href={href} key={label}>
              <span className={`ngo-metric-icon tone-${tone}`} aria-hidden="true">
                <Icon size={22} strokeWidth={1.8} />
              </span>
              <span className="ngo-metric-copy">
                <strong>{value}</strong>
                <span>{label}</span>
              </span>
            </a>
          ))}
        </div>
      </div>

    </section>
  )
}
