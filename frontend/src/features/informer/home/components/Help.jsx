import { BriefcaseMedical, Hospital, MessageSquareText } from 'lucide-react'
import { Heading } from './ui'

const cards = [
  { title: 'Nearby NGOs & Vets', text: 'Phone numbers for verified clinics and shelters near you.', action: 'Find Nearby Vets', Icon: Hospital, color: 'bg-teal text-on-teal' },
  { title: 'SOS First-Aid Guide', text: 'Calm steps by injury type while your Scout is on the way.', action: 'Open First-Aid Guide', Icon: BriefcaseMedical, color: 'bg-pink text-on-pink' },
  { id: 'chat-ai', title: 'Scout Chat & AI', text: 'Chat with your Scout and get AI first-aid help.', action: 'Open Rescue Chat', Icon: MessageSquareText, color: 'bg-purple text-on-purple', soon: true },
]

const Help = () => (
  <section id="first-aid" className="flex scroll-mt-24 flex-col gap-4">
    <Heading>SOS HELP & SUPPORT</Heading>
    <div className="grid gap-3 lg:grid-cols-3 lg:gap-6">
      {cards.map(({ id, title, text, action, Icon, color, soon }) => (
        <article key={title} id={id} className="card flex scroll-mt-24 flex-col justify-between gap-4">
          <div>
            {soon && <span className="badge bg-purple text-on-purple">Coming soon</span>}
            <h3 className="type-title-lg">{title}</h3>
            <p className="type-body-md text-warm-brown">{text}</p>
          </div>
          <button type="button" disabled={soon} className={`btn ${color}`}>
            <Icon className="size-icon-md" aria-hidden="true" /> {action}
          </button>
        </article>
      ))}
    </div>
  </section>
)

export default Help
