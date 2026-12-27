import { Map, MapPin, MessageSquareText, Siren } from 'lucide-react'
import { Heading, Point } from './ui'

const Features = () => (
  <div className="grid gap-12 lg:grid-cols-2 lg:gap-6">
    <section id="reporting-tools" className="card flex scroll-mt-24 flex-col justify-between gap-4">
      <Heading>FAST, DETAILED REPORTING</Heading>
      <ul className="flex flex-col gap-2">
        <Point Icon={Siren} color="text-primary" title="Injured animal" text="Photos, animal type, injury, urgency and map pin." />
        <Point Icon={MapPin} color="text-warm-brown" title="Missing animal" text="Post an alert so neighbours and NGOs can log sightings." />
      </ul>
      <button type="button" className="btn lg:self-start">Start a Report</button>
    </section>

    <section className="card flex flex-col justify-between gap-4">
      <Heading>LIVE RESCUE COORDINATION</Heading>
      <ul className="flex flex-col gap-2">
        <Point Icon={Map} color="text-teal" title="Live map & timeline" text="Route, ETA and auto-escalation if no NGO accepts." />
        <Point Icon={MessageSquareText} color="text-pink" title="Private chat" text="Informer and Scout talk until the rescue is done." />
      </ul>
      <a href="#active-rescue" className="btn lg:self-start">Track Active Rescues</a>
    </section>
  </div>
)

export default Features
