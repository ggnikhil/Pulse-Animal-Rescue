import { Link } from 'react-router'
import { ArrowLeft, Check, Info, PawPrint, Phone, UserRound } from 'lucide-react'
import { RescueMap } from './TrackRescueOnTheWay'

const completedSteps = [
  { title: 'Report sent', description: 'We got your report', time: '4:12 PM' },
  { title: 'Scout found', description: 'A Scout accepted your report', time: '4:15 PM' },
  { title: 'On the way', description: 'Scout came to you', time: '4:16 PM' },
  { title: 'Arrived', description: 'Scout reached the animal', time: '4:28 PM' },
  { title: 'Rescue complete', description: 'Animal is safe', time: '4:46 PM' },
]

const circle = 'border-base inline-flex shrink-0 items-center justify-center rounded-full'

function CompletedTimeline() {
  return <section className="flex flex-col gap-2" aria-label="Rescue timeline">
    <h2 className="type-label-sm uppercase tracking-wider text-warm-brown">Timeline</h2>
    <ol className="border-base flex flex-col rounded-lg bg-card p-4 lg:p-3 xl:p-4">
      {completedSteps.map(({ title, description, time }, index) => <li key={title} className="flex items-stretch gap-3">
        <div className="flex shrink-0 flex-col items-center">
          <span className={`${circle} size-10 bg-teal text-on-teal`}><Check className="size-icon-md" aria-hidden="true" /></span>
          {index < completedSteps.length - 1 && <span className="my-1 min-h-3 w-0.5 flex-1 bg-teal" aria-hidden="true" />}
        </div>
        <div className={`flex min-w-0 flex-1 items-start justify-between gap-2 pt-0.5 ${index < completedSteps.length - 1 ? 'pb-3 lg:pb-2' : ''}`}>
          <div className="min-w-0"><p className="type-title-md">{title}</p><p className="type-label-sm text-warm-brown">{description}</p></div>
          <span className="shrink-0 pt-0.5 type-label-sm tabular-nums text-warm-brown">{time}</span>
        </div>
      </li>)}
    </ol>
  </section>
}

export default function TrackRescueComplete() {
  return <div className="min-h-dvh w-full bg-cream px-4 py-4 lg:flex lg:h-dvh lg:min-h-0 lg:overflow-hidden lg:p-0">
    <div className="relative hidden lg:flex lg:min-h-0 lg:flex-1">
      <RescueMap />
    </div>

    <main className="mx-auto flex w-full max-w-form flex-col gap-4 lg:mx-0 lg:h-full lg:max-w-none lg:w-[30rem] lg:shrink-0 lg:gap-2 lg:overflow-y-auto lg:border-l lg:border-ink/20 lg:p-4 xl:gap-2.5 xl:p-5">
      <header className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <Link to="/" aria-label="Back to home" className={`${circle} size-10 bg-card focus-ring`}><ArrowLeft className="size-icon-md" aria-hidden="true" /></Link>
          <h1 className="type-headline-section-mobile truncate md:type-headline-section lg:type-title-lg">TRACK RESCUE</h1>
        </div>
        <span className={`${circle} bg-card px-2.5 py-1 type-label-sm tabular-nums`}>Case #PL-1042</span>
      </header>

      <section className="border-base flex flex-col items-center gap-3 rounded-lg bg-card p-5 text-center lg:flex-row lg:gap-3 lg:p-3 lg:text-left xl:p-4" aria-label="Rescue status">
        <span className={`${circle} size-16 bg-teal text-on-teal lg:size-12`}><Check className="size-icon-xl lg:size-icon-lg" aria-hidden="true" /></span>
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="type-title-lg">Rescue Complete</h2>
          <p className="type-body-md text-warm-brown">The animal is safe. Thank you for helping.</p>
        </div>
      </section>

      <section className="border-base flex items-center gap-3 rounded-lg bg-card p-3.5" aria-label="Rescuing Scout">
        <span className={`${circle} size-12 bg-teal/20 text-ink`} aria-hidden="true"><UserRound className="size-icon-lg" /></span>
        <div className="min-w-0 flex-1"><h2 className="type-title-md">Rahul S.</h2><p className="truncate type-label-sm text-warm-brown">Verified Scout · Paws Care NGO</p></div>
        <a href="tel:+919820411223" aria-label="Call Rahul S." className={`${circle} size-10 bg-teal text-on-teal focus-ring`}><Phone className="size-icon-md" aria-hidden="true" /></a>
      </section>

      <CompletedTimeline />

      <section className="border-base flex items-center gap-2.5 rounded-lg bg-card px-3.5 py-3" aria-label="Safety tip">
        <Info className="size-icon-md shrink-0 text-teal" aria-hidden="true" />
        <p className="type-label-sm text-warm-brown">Keep a safe distance and keep an eye on the animal.</p>
      </section>

      <section className="flex flex-col gap-2" aria-label="My report">
        <h2 className="type-label-sm uppercase tracking-wider text-warm-brown">My Report</h2>
        <article className="border-base flex items-center gap-3 rounded-lg bg-card p-3">
          <span className={`${circle} size-14 bg-primary/15 text-primary`} aria-hidden="true"><PawPrint className="size-icon-xl" /></span>
          <div className="min-w-0 flex-1"><h3 className="type-title-md">Limping · Dog</h3><p className="truncate type-label-sm text-warm-brown">Near Pali Hill Bakery, Bandra West</p></div>
          <Link to="/report" className="shrink-0 type-label-sm text-ink underline focus-ring">View details</Link>
        </article>
      </section>

      <Link to="/" className="inline-flex min-h-button-primary items-center justify-center gap-2 rounded-full border-base bg-primary px-4 type-label-md text-on-primary focus-ring">Back to Home</Link>
    </main>
  </div>
}
