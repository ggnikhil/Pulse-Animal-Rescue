import { Camera, Heart, Hospital, Route } from 'lucide-react'
import { Heading, IconDot } from './ui'

const steps = [
  { Icon: Camera, color: 'bg-primary text-on-primary', title: 'You report', text: 'Upload a photo, pick the injury and urgency, and confirm your map pin.' },
  { Icon: Hospital, color: 'bg-mustard text-on-mustard', title: 'NGO assigns Scout', text: 'A verified NGO near your pin claims the report and sends a Scout.' },
  { Icon: Route, color: 'bg-teal text-on-teal', title: 'Live route & chat', text: 'Track your Scout on the map and coordinate the handoff in chat.' },
  { Icon: Heart, color: 'bg-pink text-on-pink', title: 'Animal rescued', text: 'Vet care begins, the case is logged, and the chat closes.' },
]

const HowItWorks = () => (
  <section id="how-it-works" className="flex scroll-mt-24 flex-col gap-4">
    <Heading>WHAT IS PULSE?</Heading>
    <p className="type-body-md max-w-text text-warm-brown">
      Pulse connects people who spot an animal in distress with NGOs who can save it, through one clear rescue timeline.
    </p>
    <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
      {steps.map(({ title, text, ...icon }, i) => (
        <li key={title} className="card flex items-start gap-4 p-4 lg:flex-col lg:p-6">
          <IconDot {...icon} />
          <div>
            <span className="type-label-sm text-warm-brown">Step {i + 1}</span>
            <h3 className="type-title-md">{title}</h3>
            <p className="type-body-md text-warm-brown">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  </section>
)

export default HowItWorks
