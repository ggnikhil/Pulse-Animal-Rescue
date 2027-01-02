import { Link } from 'react-router'
import { ArrowLeft, Check, Info, PawPrint, Phone, UserRound } from 'lucide-react'

const completedSteps = [
  { title: 'Report sent', description: 'We got your report', time: '4:12 PM' },
  { title: 'Scout found', description: 'A Scout accepted your report', time: '4:15 PM' },
  { title: 'On the way', description: 'Scout came to you', time: '4:16 PM' },
  { title: 'Arrived', description: 'Scout reached the animal', time: '4:28 PM' },
  { title: 'Rescue complete', description: 'Animal is safe', time: '4:46 PM' },
]

const circle = 'border-base inline-flex shrink-0 items-center justify-center rounded-full'

function CompletedTimeline({ desktop = false }) {
  return (
    <section className="flex flex-col gap-2.5" aria-label="Rescue timeline">
      <div className="flex items-center justify-between gap-2">
        <h2 className="type-label-sm uppercase tracking-wider text-warm-brown">Timeline</h2>
        {desktop && <span className="rounded-full border-base bg-teal/20 px-2.5 py-0.5 type-label-sm">5 of 5 completed</span>}
      </div>
      <ol className={`border-base flex flex-col rounded-xl bg-card ${desktop ? 'p-5' : 'p-4'}`}>
        {completedSteps.map(({ title, description, time }, index) => (
          <li key={title} className="flex items-stretch gap-3.5">
            <div className="flex shrink-0 flex-col items-center">
              <span className={`${circle} size-10 bg-teal text-on-teal`}><Check className="size-icon-md" aria-hidden="true" /></span>
              {index < completedSteps.length - 1 && <span className="my-1 min-h-4 w-0.5 flex-1 bg-teal" aria-hidden="true" />}
            </div>
            <div className={`flex min-w-0 flex-1 items-start justify-between gap-2 pt-0.5 ${index < completedSteps.length - 1 ? 'pb-4' : ''}`}>
              <div className="min-w-0"><p className="type-title-md">{title}</p><p className="type-label-sm text-warm-brown">{description}</p></div>
              <span className="shrink-0 pt-0.5 type-label-sm tabular-nums text-warm-brown">{time}</span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function RescueCompleteMessage() {
  return (
    <section className="border-base flex flex-col items-center gap-3 rounded-xl bg-card p-6 text-center" aria-label="Rescue status">
      <span className={`${circle} size-20 bg-teal text-on-teal`}><Check className="size-[44px]" aria-hidden="true" /></span>
      <div className="flex flex-col gap-1"><h2 className="type-title-lg">Rescue Complete</h2><p className="type-body-md text-warm-brown">The animal is safe. Thank you for helping.</p></div>
    </section>
  )
}

function ScoutCard({ desktop = false }) {
  return (
    <section className="flex flex-col gap-2" aria-label="Rescuing Scout">
      {desktop && <h2 className="type-label-sm uppercase tracking-wider text-warm-brown">Rescuing Scout</h2>}
      <div className={`border-base flex items-center gap-3.5 bg-card ${desktop ? 'rounded-xl p-4' : 'rounded-lg p-3.5'}`}>
        <span className={`${circle} size-14 bg-teal/20 text-ink`} aria-hidden="true"><UserRound className="size-icon-xl" /></span>
        <div className="min-w-0 flex-1"><h2 className={`${desktop ? 'type-title-lg leading-tight' : 'type-title-md'}`}>Rahul S.</h2><p className="truncate type-label-sm text-warm-brown">Verified Scout · Paws Care NGO</p></div>
        <a href="tel:+919820411223" aria-label="Call Rahul S." className={`${circle} ${desktop ? 'size-11 shadow-button' : 'size-10'} bg-teal text-on-teal focus-ring`}><Phone className="size-icon-md" aria-hidden="true" /></a>
      </div>
    </section>
  )
}

function ReportCard({ desktop = false }) {
  return (
    <section className="flex flex-col gap-2" aria-label="My report">
      <h2 className="type-label-sm uppercase tracking-wider text-warm-brown">My Report</h2>
      <article className={`border-base flex items-center gap-3.5 bg-card ${desktop ? 'rounded-xl p-4' : 'rounded-lg p-3'}`}>
        <span className={`${circle} ${desktop ? 'size-16 rounded-lg' : 'size-14'} bg-primary/15 text-primary`} aria-hidden="true"><PawPrint className="size-icon-xl" /></span>
        <div className="min-w-0 flex-1"><h3 className="type-title-md">Limping · Dog</h3><p className="truncate type-label-sm text-warm-brown">Near Pali Hill Bakery, Bandra West</p>{desktop && <p className="mt-0.5 type-label-sm text-muted">Reported at 4:12 PM</p>}</div>
        <Link to="/report" className={`shrink-0 type-label-sm text-ink focus-ring ${desktop ? 'rounded-full bg-cream px-3 py-1.5' : 'underline'}`}>View details</Link>
      </article>
    </section>
  )
}

function SafetyTip() {
  return <section className="border-base flex items-center gap-3 rounded-xl bg-card px-4 py-3.5" aria-label="Safety tip"><Info className="size-icon-md shrink-0 text-teal" aria-hidden="true" /><p className="type-label-sm text-warm-brown">Keep a safe distance and keep an eye on the animal.</p></section>
}

export default function TrackRescueComplete() {
  return (
    <div className="min-h-dvh w-full bg-cream">
      <div className="hidden h-dvh min-h-0 flex-col overflow-hidden lg:flex">
        <header className="z-30 flex shrink-0 items-center justify-between gap-4 border-b-[1.5px] border-ink bg-cream px-6 py-3">
          <div className="flex min-w-0 items-center gap-3.5">
            <Link to="/" aria-label="Back to Pulse Home" className={`${circle} size-10 bg-card focus-ring`}><ArrowLeft className="size-icon-md" aria-hidden="true" /></Link>
            <span className={`${circle} size-9 bg-primary text-on-primary`}><PawPrint className="size-icon-md" aria-hidden="true" /></span>
            <div className="min-w-0"><h1 className="type-headline-subheading leading-none tracking-wide">TRACK RESCUE</h1><p className="mt-0.5 type-label-sm text-warm-brown">Rescue complete · Case closed safely</p></div>
          </div>
          <div className="flex shrink-0 items-center gap-3"><span className={`${circle} bg-card px-3 py-1.5 type-label-sm tabular-nums`}>Case #PL-1042</span><span className={`${circle} gap-1.5 bg-mustard px-3 py-1.5 type-label-sm`}><UserRound className="size-icon-xs" aria-hidden="true" />Aarav M.</span></div>
        </header>
        <div className="h-1.5 shrink-0 bg-ink/15"><div className="h-full w-full bg-teal" /></div>
        <main className="mx-auto grid min-h-0 w-full max-w-7xl flex-1 grid-cols-12 items-start gap-6 overflow-y-auto px-6 py-7">
          <div className="col-span-7 flex min-w-0 flex-col gap-5"><RescueCompleteMessage /><CompletedTimeline desktop /></div>
          <aside className="sticky top-6 col-span-5 flex min-w-0 flex-col gap-5" aria-label="Rescue details">
            <ScoutCard desktop />
            <ReportCard desktop />
            <SafetyTip />
            <Link to="/" className="inline-flex h-14 items-center justify-center gap-2 rounded-full border-base bg-primary px-4 shadow-button type-label-md text-on-primary focus-ring">Back to Home</Link>
          </aside>
        </main>
      </div>

      <main className="mx-auto flex min-h-dvh w-full max-w-form flex-col gap-4 bg-cream px-4 py-4 lg:hidden">
        <header className="flex items-center justify-between gap-3"><div className="flex min-w-0 items-center gap-3"><Link to="/" aria-label="Back to home" className={`${circle} size-10 bg-card focus-ring`}><ArrowLeft className="size-icon-md" aria-hidden="true" /></Link><h1 className="type-headline-section-mobile truncate">TRACK RESCUE</h1></div><span className={`${circle} bg-card px-2.5 py-1 type-label-sm tabular-nums`}>Case #PL-1042</span></header>
        <RescueCompleteMessage />
        <ScoutCard />
        <CompletedTimeline />
        <SafetyTip />
        <ReportCard />
        <Link to="/" className="inline-flex min-h-button-primary items-center justify-center gap-2 rounded-full border-base bg-primary px-4 type-label-md text-on-primary focus-ring">Back to Home</Link>
      </main>
    </div>
  )
}
