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
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" />
      <div className="hidden lg:block">
        <header className="sticky top-0 z-40 border-b-[1.5px] border-ink bg-cream">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
            <div className="flex min-w-0 items-center gap-3.5">
              <Link to="/" aria-label="Back to Pulse Home" className={`${pulseBadge} size-10 bg-card`}><ArrowLeft className="size-icon-md" aria-hidden="true" /></Link>
              <div className="flex min-w-0 items-center gap-3">
                <span className={`${pulseBadge} size-9 bg-primary text-on-primary`}><PawPrint className="size-icon-md" aria-hidden="true" /></span>
                <div className="min-w-0">
                  <h1 className="type-headline-subheading leading-none tracking-wide">TRACK RESCUE</h1>
                  <p className="mt-0.5 type-label-sm text-warm-brown">Live rescue status · Searching nearby verified Scouts</p>
                </div>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className={`${pulseBadge} bg-card px-3 py-1.5 type-label-sm tabular-nums`}>Case #PL-1042</span>
              <span className={`${pulseBadge} gap-1.5 bg-mustard px-3 py-1.5 type-label-sm`}><span className="material-symbols-outlined text-[16px]!">person</span>Aarav M.</span>
            </div>
          </div>
          <div className="h-1.5 bg-ink/15"><div className="h-full w-[30%] bg-teal" /></div>
        </header>

        <main className="mx-auto grid w-full max-w-7xl grid-cols-12 items-start gap-6 px-6 py-7">
          <div className="col-span-7 flex min-w-0 flex-col gap-5">
            <section className="border-base flex flex-col justify-between gap-4 rounded-xl bg-card p-5 lg:flex-row lg:items-center" aria-label="Rescue status">
              <div className="flex min-w-0 items-center gap-4">
                <span className={`${pulseBadge} size-14 bg-primary text-on-primary`}><Search className="size-icon-xl" aria-hidden="true" /></span>
                <div className="min-w-0"><h2 className="type-title-lg">Finding a Scout</h2><p className="mt-0.5 type-body-md text-warm-brown">Nearby Scouts have been informed.</p></div>
              </div>
              <Link to="/nearest-ngos" className="border-base inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-card px-5 type-label-md focus-ring"><Hospital className="size-icon-md text-teal" aria-hidden="true" />Find Nearest NGO</Link>
            </section>

            <section className="border-base flex items-center gap-3.5 rounded-xl bg-mustard/25 p-4" aria-label="No Scout yet alert">
              <span className={`${pulseBadge} size-10 bg-mustard/60`}><Clock3 className="size-icon-md" aria-hidden="true" /></span>
              <div className="min-w-0 flex-1"><p className="type-title-md">No Scout yet</p><p className="type-label-sm text-warm-brown">10 mins passed · Use Find Nearest NGO above if urgent.</p></div>
            </section>

            <section className="flex flex-col gap-2.5" aria-label="Rescue timeline">
              <div className="flex items-center justify-between"><h2 className="type-label-sm uppercase tracking-wider text-warm-brown">Timeline</h2><span className="type-label-sm text-warm-brown">Step 2 of 5</span></div>
              <ol className="border-base flex flex-col rounded-xl bg-card p-5">
                {timelineSteps.map(({ title, description, time, Icon, state }, index) => {
                  const done = state === 'done'
                  const current = state === 'current'
                  return <li key={title} aria-current={current ? 'step' : undefined} className={`flex items-stretch gap-3.5 ${current ? '-mx-3 mb-1 rounded-lg bg-primary/10 px-3 py-2.5' : 'pt-1'}`}>
                    <div className="flex shrink-0 flex-col items-center"><span className={`${pulseBadge} size-10 ${done ? 'bg-teal text-on-teal' : current ? 'bg-primary text-on-primary' : 'bg-cream text-muted'}`}><Icon className="size-icon-md" aria-hidden="true" /></span>{index < timelineSteps.length - 1 && <span className={`my-1 min-h-5 w-0.5 flex-1 ${done ? 'bg-teal' : 'bg-ink/15'}`} aria-hidden="true" />}</div>
                    <div className={`flex min-w-0 flex-1 items-start justify-between gap-2 pt-0.5 ${index < timelineSteps.length - 1 ? 'pb-5' : ''}`}><div className="min-w-0"><p className={current ? 'type-title-lg leading-tight' : `type-title-md ${done ? 'text-ink' : 'text-muted'}`}>{title}</p><p className={`type-label-sm ${done || current ? 'text-warm-brown' : 'text-muted'}`}>{description}</p></div>{time && <span className="shrink-0 pt-0.5 type-label-sm tabular-nums text-warm-brown">{time}</span>}</div>
                  </li>
                })}
              </ol>
            </section>
          </div>

          <aside className="sticky top-24 col-span-5 flex min-w-0 flex-col gap-5">
            <section className="flex flex-col gap-2" aria-label="My report">
              <h2 className="type-label-sm uppercase tracking-wider text-warm-brown">My Report</h2>
              <article className="border-base flex items-center gap-3.5 rounded-xl bg-card p-4">
                <div className={`${pulseBadge} size-16 bg-primary/15 text-primary`} aria-hidden="true"><PawPrint className="size-icon-xl" /></div>
                <div className="min-w-0 flex-1"><h3 className="type-title-md">Limping · Dog</h3><p className="truncate type-label-sm text-warm-brown">Near Pali Hill Bakery, Bandra West</p><p className="mt-0.5 type-label-sm text-muted">Reported at 4:12 PM</p></div>
                <Link to="/report" className="shrink-0 rounded-full bg-cream px-3 py-1.5 type-label-sm focus-ring">View details</Link>
              </article>
            </section>

            <section className="border-base flex items-start gap-3 rounded-xl bg-card px-4 py-3.5" aria-label="Safety tip"><Info className="mt-0.5 size-icon-md shrink-0 text-teal" aria-hidden="true" /><p className="min-w-0 flex-1 type-label-sm text-warm-brown">Keep a safe distance and keep an eye on the animal.</p></section>

            <section className="border-base flex flex-col gap-3 rounded-xl bg-card p-4" aria-labelledby="ai-panel-title">
              <div className="flex items-center justify-between gap-2"><div className="flex items-center gap-2.5"><span className={`${pulseBadge} size-8 bg-primary text-on-primary`}><Sparkles className="size-icon-sm" aria-hidden="true" /></span><h2 id="ai-panel-title" className="type-title-lg">Pulse AI Helper</h2></div><span className="rounded-full border-base bg-cream px-2.5 py-0.5 type-label-sm text-warm-brown">Instant tips</span></div>
              <div className="flex items-center gap-2 rounded-lg border-base bg-mustard/25 px-3 py-2"><span className="material-symbols-outlined shrink-0 text-[16px]!">warning</span><p className="type-label-sm text-ink">AI is not a vet. In an emergency, call an NGO.</p></div>
              <div className="flex flex-wrap gap-1.5">{['How to keep it safe?', 'Can I give water?', "It's bleeding"].map((question) => <button type="button" key={question} className="rounded-full border-base bg-cream px-3 py-1.5 type-label-sm">{question}</button>)}</div>
              <div className="flex min-h-24 flex-col gap-2 py-1"><p className="max-w-[88%] self-start rounded-lg border-base bg-cream px-3 py-2 type-body-md">Ask anything while you wait for a Scout.</p></div>
              <form className="flex items-center gap-2 pt-1" onSubmit={(event) => event.preventDefault()}><input aria-label="Ask a quick question" placeholder="Ask a quick question..." className="min-w-0 flex-1 rounded-full border-base bg-cream px-4 py-2 type-body-md placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ink" /><button type="submit" aria-label="Send question" className={`${pulseBadge} size-10 shrink-0 bg-primary text-on-primary shadow-button`}><span className="material-symbols-outlined text-[18px]!">send</span></button></form>
            </section>

            <div className="flex justify-center pt-1"><Link to="/" className="px-3 py-1.5 type-label-sm text-muted underline focus-ring">Cancel report</Link></div>
          </aside>
        </main>
      </div>

      <main className="mx-auto flex w-full max-w-page flex-col gap-4 px-4 pt-4 pb-24 md:px-6 lg:hidden">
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

      <button type="button" onClick={() => setAiOpen(true)} aria-haspopup="dialog" aria-expanded={aiOpen} className="border-base fixed bottom-4 right-4 z-modal inline-flex h-12 items-center gap-2 rounded-full bg-primary px-4 type-label-md text-on-primary focus-ring lg:bottom-6 lg:right-6 lg:hidden">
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
