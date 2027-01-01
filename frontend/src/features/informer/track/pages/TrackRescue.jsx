import { useState } from 'react'
import { Link } from 'react-router'
import {
  ArrowLeft,
  BadgeCheck,
  Bike,
  Check,
  Clock3,
  Hospital,
  Info,
  MapPin,
  PawPrint,
  Search,
  Sparkles,
  UserRoundSearch,
  X,
} from 'lucide-react'

const timelineSteps = [
  { title: 'Report sent', description: 'We got your report', time: '4:12 PM', Icon: Check, state: 'done' },
  { title: 'Scout found', description: 'Looking for a nearby Scout', time: 'Now', Icon: UserRoundSearch, state: 'current' },
  { title: 'On the way', description: 'Scout is coming to you', Icon: Bike, state: 'upcoming' },
  { title: 'Arrived', description: 'Scout is with the animal', Icon: MapPin, state: 'upcoming' },
  { title: 'Rescue complete', description: 'Animal is safe', Icon: BadgeCheck, state: 'upcoming' },
]

const pulseBadge = 'border-base inline-flex shrink-0 items-center justify-center rounded-full'

export default function TrackRescue() {
  const [aiOpen, setAiOpen] = useState(false)

  return (
    <div className="min-h-screen bg-cream text-ink">
      <main className="mx-auto flex w-full max-w-page flex-col gap-4 px-4 pt-4 pb-24 md:px-6 lg:gap-5 lg:px-8 lg:pt-8">
        <header className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Link to="/" aria-label="Back to home" className={`${pulseBadge} size-10 bg-card focus-ring`}>
              <ArrowLeft className="size-icon-md" aria-hidden="true" />
            </Link>
            <h1 className="type-headline-section-mobile md:type-headline-section">TRACK RESCUE</h1>
          </div>
          <span className={`${pulseBadge} bg-card px-2.5 py-1 type-label-sm tabular-nums`}>Case #PL-1042</span>
        </header>

        <section className="border-base flex items-center gap-3.5 rounded-lg bg-card p-4 lg:p-5" aria-label="Rescue status">
          <span className={`${pulseBadge} size-14 bg-primary text-on-primary`}>
            <Search className="size-icon-xl" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="type-title-lg">Finding a Scout</h2>
            <p className="type-body-md text-warm-brown">Nearby Scouts have been informed.</p>
          </div>
        </section>

        <Link to="/nearest-ngos" className="border-base inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-card px-4 type-label-md text-ink focus-ring lg:max-w-sm">
          <Hospital className="size-icon-md text-teal" aria-hidden="true" />
          Find Nearest NGO
        </Link>

        <section className="border-base flex items-center gap-3 rounded-lg bg-mustard/25 p-4" aria-label="No Scout yet alert">
          <Clock3 className="size-icon-lg shrink-0" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <h2 className="type-title-md">No Scout yet</h2>
            <p className="type-label-sm text-warm-brown">10 mins passed{'\u00b7'} Use Find Nearest NGO above if urgent.</p>
          </div>
        </section>

        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(19rem,0.8fr)] lg:gap-6">
          <section className="flex min-w-0 flex-col gap-2" aria-label="Rescue timeline">
            <h2 className="type-label-sm uppercase tracking-wider text-warm-brown">Timeline</h2>
            <ol className="border-base flex flex-col rounded-lg bg-card p-4 lg:p-5">
              {timelineSteps.map(({ title, description, time, Icon, state }, index) => {
                const done = state === 'done'
                const current = state === 'current'
                return (
                  <li key={title} aria-current={current ? 'step' : undefined} className={`flex items-stretch gap-3 ${current ? 'rounded-md bg-primary/10 px-2.5 py-2' : 'px-0 py-1'}`}>
                    <div className="flex shrink-0 flex-col items-center">
                      <span className={`${pulseBadge} size-10 ${done ? 'bg-teal text-on-teal' : current ? 'bg-primary text-on-primary' : 'bg-cream text-muted'}`}>
                        <Icon className="size-icon-md" aria-hidden="true" />
                      </span>
                      {index < timelineSteps.length - 1 && <span className={`my-1 min-h-4 w-0.5 flex-1 ${done ? 'bg-teal' : 'bg-ink/15'}`} aria-hidden="true" />}
                    </div>
                    <div className={`flex min-w-0 flex-1 items-start justify-between gap-2 pt-1 ${index < timelineSteps.length - 1 ? 'pb-3' : ''}`}>
                      <div className="min-w-0">
                        <p className={current ? 'type-title-lg leading-tight' : `type-title-md ${done ? 'text-ink' : 'text-muted'}`}>{title}</p>
                        <p className={`type-label-sm ${done || current ? 'text-warm-brown' : 'text-muted'}`}>{description}</p>
                      </div>
                      {time && <span className="shrink-0 pt-0.5 type-label-sm tabular-nums text-warm-brown">{time}</span>}
                    </div>
                  </li>
                )
              })}
            </ol>
          </section>

          <aside className="flex min-w-0 flex-col gap-4">
            <section className="border-base flex items-start gap-2.5 rounded-lg bg-card px-4 py-3" aria-label="Safety tip">
              <Info className="mt-0.5 size-icon-md shrink-0 text-teal" aria-hidden="true" />
              <p className="type-label-sm text-warm-brown">Keep a safe distance and keep an eye on the animal.</p>
            </section>

            <section className="flex flex-col gap-2" aria-label="My report">
              <h2 className="type-label-sm uppercase tracking-wider text-warm-brown">My Report</h2>
              <article className="border-base flex items-center gap-3 rounded-lg bg-card p-3">
                <div className={`${pulseBadge} size-14 bg-primary/15 text-primary`} aria-hidden="true">
                  <PawPrint className="size-icon-xl" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="type-title-md">Limping{'\u00b7'} Dog</h3>
                  <p className="truncate type-label-sm text-warm-brown">Near Pali Hill Bakery, Bandra West</p>
                </div>
                <Link to="/report" className="shrink-0 type-label-sm text-ink underline focus-ring">View details</Link>
              </article>
            </section>

            <div className="flex justify-center pt-1 lg:justify-start">
              <Link to="/" className="px-3 py-2 type-label-sm text-muted underline focus-ring">Cancel report</Link>
            </div>
          </aside>
        </div>
      </main>

      <button type="button" onClick={() => setAiOpen(true)} aria-haspopup="dialog" aria-expanded={aiOpen} className="border-base fixed bottom-4 right-4 z-modal inline-flex h-12 items-center gap-2 rounded-full bg-primary px-4 type-label-md text-on-primary focus-ring lg:bottom-6 lg:right-6">
        <Sparkles className="size-icon-md" aria-hidden="true" />Ask AI
      </button>

      {aiOpen && <div className="fixed inset-0 z-toast flex items-end justify-center bg-ink/40 p-0 sm:p-4 lg:items-center" onClick={() => setAiOpen(false)}>
        <section role="dialog" aria-modal="true" aria-labelledby="ai-helper-title" onClick={(event) => event.stopPropagation()} className="flex max-h-[82vh] w-full max-w-form flex-col gap-3 overflow-y-auto rounded-t-xl border-base bg-cream p-4 sm:rounded-xl">
          <div className="flex items-center justify-between gap-3">
            <h2 className="type-title-lg" id="ai-helper-title">Pulse AI Helper</h2>
            <button type="button" aria-label="Close Pulse AI Helper" onClick={() => setAiOpen(false)} className={`${pulseBadge} size-9 bg-card focus-ring`}><X className="size-icon-md" aria-hidden="true" /></button>
          </div>
          <p className="border-base rounded-md bg-mustard/25 px-3 py-2 type-label-sm">AI is not a vet. In an emergency, call an NGO.</p>
          <div className="flex flex-wrap gap-2">
            {['How to keep it safe?', 'Can I give water?', "It's bleeding"].map((question) => <button type="button" key={question} className="border-base rounded-full bg-card px-3 py-2 type-label-sm">{question}</button>)}
          </div>
          <p className="self-start rounded-lg border-base bg-card px-3 py-2 type-body-md">Ask anything while you wait for a Scout.</p>
        </section>
      </div>}
    </div>
  )
}
