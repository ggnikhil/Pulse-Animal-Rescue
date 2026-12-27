import { BriefcaseMedical, HandHeart, Package, Truck } from 'lucide-react'

const items = [
  { Icon: Truck, title: 'Emergency Transport', text: 'Fuel and ambulance dispatch so Scouts arrive quickly.' },
  { Icon: BriefcaseMedical, title: 'Vet Triage & Medicines', text: 'Pain relief, wound dressing and urgent stabilization.' },
  { Icon: Package, title: 'Scout First-Aid Kits', text: 'Carriers, gloves, bandages and hydration kits.' },
]

const Donate = () => (
  <section id="donate" className="border-base shadow-card flex scroll-mt-24 flex-col gap-4 rounded-xl bg-primary p-6 text-on-primary lg:p-8">
    <span className="badge self-start bg-card text-ink">100% Transparent Operations</span>
    <h2 className="type-headline-section-mobile md:type-headline-section">HOW YOUR DONATION HELPS</h2>
    <p className="type-body-md max-w-text">Every rupee goes to verified partner NGOs for the supplies needed on each rescue.</p>
    <ul className="grid gap-3 lg:grid-cols-3">
      {items.map(({ Icon, title, text }) => (
        <li key={title} className="border-base flex gap-2 rounded-md bg-card p-4 text-ink">
          <Icon className="size-icon-md shrink-0" aria-hidden="true" />
          <div>
            <h3 className="type-title-md">{title}</h3>
            <p className="type-body-md text-warm-brown">{text}</p>
          </div>
        </li>
      ))}
    </ul>
    <button type="button" className="btn lg:self-start">
      <HandHeart className="size-icon-md" aria-hidden="true" /> Donate Now
    </button>
  </section>
)

export default Donate
