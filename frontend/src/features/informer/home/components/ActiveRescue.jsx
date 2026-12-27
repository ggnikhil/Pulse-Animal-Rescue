import { Bike, Check, Heart, MapPin, Phone } from 'lucide-react'
import { Heading } from './ui'

// Demo data: backend aane par API se aayega
const steps = [
  { label: 'Report Submitted', state: 'done' },
  { label: 'NGO Accepted', state: 'done' },
  { label: 'Scout Assigned', state: 'done' },
  { label: 'Rescue in Progress', state: 'active' },
  { label: 'Rescue Completed', state: 'todo' },
]

const styles = {
  done: { Icon: Check, color: 'bg-teal text-on-teal' },
  active: { Icon: Bike, color: 'bg-primary text-on-primary' },
  todo: { Icon: Heart, color: 'bg-card text-muted' },
}

const ActiveRescue = () => (
  <section id="active-rescue" className="flex scroll-mt-24 flex-col gap-4">
    <div className="flex items-center justify-between gap-2">
      <Heading>ACTIVE RESCUE</Heading>
      <span className="badge badge-pending shrink-0">In Progress</span>
    </div>

    <article className="card shadow-card flex flex-col gap-4 rounded-xl p-4 lg:p-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-4">
          <img src="/images/rescue_dog_bandra.jpg" alt="Injured dog" className="border-base size-20 shrink-0 rounded-md object-cover" />
          <div>
            <h3 className="type-title-md">Dog, Indian Pariah</h3>
            <p className="type-body-md text-warm-brown">Injured front right paw</p>
            <p className="type-label-sm flex items-center gap-1">
              <MapPin className="size-icon-sm text-primary" aria-hidden="true" /> Near Pali Hill, Bandra West
            </p>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-2">
          {[['NGO', 'Paws & Care Foundation'], ['Assigned Scout', 'Rohan Kulkarni']].map(([k, v]) => (
            <div key={k} className="border-base rounded-md bg-surface px-4 py-2">
              <dt className="type-label-sm text-warm-brown">{k}</dt>
              <dd className="type-label-md">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ol aria-label="Rescue progress" className="border-base flex flex-col gap-3 rounded-lg bg-surface p-4 lg:grid lg:grid-cols-5">
        {steps.map(({ label, state }) => {
          const { Icon, color } = styles[state]
          return (
            <li key={label} aria-current={state === 'active' ? 'step' : undefined} className="flex items-center gap-2 lg:flex-col lg:text-center">
              <span className={`border-base flex size-avatar-sm shrink-0 items-center justify-center rounded-full ${color}`}>
                <Icon className="size-icon-sm" aria-hidden="true" />
              </span>
              <span className={state === 'active' ? 'type-label-md' : 'type-label-sm'}>{label}</span>
            </li>
          )
        })}
      </ol>

      <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
        <svg viewBox="0 0 320 116" role="img" aria-label="Scout route to Pali Hill" className="border-base h-32 w-full rounded-lg bg-surface lg:col-span-8">
          <path d="M0 32H320M0 78H320M72 0V116M170 0V116M255 0V116" stroke="var(--color-ink)" strokeOpacity="0.16" strokeWidth="2" />
          <path d="M56 78H170V32H262" fill="none" stroke="var(--color-primary)" strokeWidth="4" strokeDasharray="6 5" />
          <circle cx="56" cy="78" r="10" fill="var(--color-teal)" stroke="var(--color-ink)" strokeWidth="2" />
          <circle cx="262" cy="32" r="10" fill="var(--color-primary)" stroke="var(--color-ink)" strokeWidth="2" />
          <g className="type-label-sm" fill="var(--color-ink)" textAnchor="middle">
            <text x="56" y="106">Scout Rohan</text>
            <text x="262" y="14">Pali Hill</text>
          </g>
        </svg>
        <a href="tel:+919820199812" className="btn bg-teal text-on-teal lg:col-span-4">
          <Phone className="size-icon-md" aria-hidden="true" /> Call Assigned Scout
        </a>
      </div>
    </article>
  </section>
)

export default ActiveRescue
