import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, Hospital, MapPin, Navigation, Phone, UserRound } from 'lucide-react'

const ngos = [
  { id: 1, name: 'Paws Care NGO', address: '14th Rd, Bandra West', distance: '1.4 km', eta: '6 mins', status: 'Open', phone: '+919820411223', left: '25%', top: '24%' },
  { id: 2, name: 'Bandra Animal Welfare', address: 'Hill Rd, Bandra West', distance: '2.1 km', eta: '9 mins', status: 'Open', phone: '+919820422334', left: '71%', top: '64%' },
  { id: 3, name: 'Khar Stray Aid', address: '16th Rd, Khar West', distance: '3.4 km', eta: '14 mins', status: 'Open', phone: '+919820433445', left: '74%', top: '23%' },
  { id: 4, name: 'Juhu Critter Care', address: 'Juhu Tara Rd, Santacruz', distance: '5.2 km', eta: '21 mins', status: 'Closed', phone: '+919820444556', left: '22%', top: '75%' },
]

const icon = 'material-symbols-outlined inline-block align-middle leading-none'

function NearbyMap({ selectedNgo, onSelect }) {
  return (
    <section className="relative h-[250px] w-full shrink-0 overflow-hidden bg-[#f9eed7] sm:h-[300px] lg:h-full lg:min-h-0 lg:w-[70%]" aria-label="Map of nearby NGOs">
      <svg viewBox="0 0 1000 880" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true">
        <rect width="1000" height="880" fill="#F9EED7" />
      </svg>

      <div className="absolute left-3 top-3 z-10 flex items-center gap-2 rounded-full border-base bg-card/95 px-3 py-2 type-label-sm text-ink lg:left-4 lg:top-4 lg:gap-3.5">
        <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-primary" />You</span><span className="text-ink/30">·</span>
        <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-teal" />Selected NGO</span>
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1">
        <span className="inline-flex size-11 items-center justify-center rounded-full border-base bg-primary text-on-primary shadow-sm lg:size-12"><Navigation className="size-icon-md lg:size-icon-lg" aria-hidden="true" /></span>
        <span className="rounded-full border-base bg-card px-2.5 py-0.5 type-label-sm">You</span>
      </div>

      {ngos.map((ngo) => <button key={ngo.id} type="button" aria-label={`NGO ${ngo.id}: ${ngo.name}`} aria-pressed={selectedNgo === ngo.id} onClick={() => onSelect(ngo.id)} style={{ left: ngo.left, top: ngo.top }} className={`absolute z-10 inline-flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-base type-title-md shadow-sm transition-transform hover:scale-105 focus-ring lg:size-11 ${selectedNgo === ngo.id ? 'bg-teal text-on-teal' : 'bg-card text-ink'}`}>{ngo.id}</button>)}
    </section>
  )
}

function NgoCard({ ngo, selectedNgo, onSelect }) {
  const selected = selectedNgo === ngo.id
  return (
    <article className={`rounded-xl border-base p-3.5 transition-colors ${selected ? 'bg-primary/10 ring-2 ring-ink' : 'bg-card'}`}>
      <button type="button" onClick={() => onSelect(ngo.id)} aria-pressed={selected} className="flex w-full items-start justify-between gap-2.5 text-left">
        <span className="flex min-w-0 flex-1 items-start gap-2.5">
          <span className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full border-base type-title-md ${selected ? 'bg-teal text-on-teal' : 'bg-cream text-ink'}`}>{ngo.id}</span>
          <span className="min-w-0 flex-1"><span className="block type-title-md">{ngo.name}</span><span className="block type-label-sm text-warm-brown">{ngo.address}</span><span className="mt-0.5 block type-label-sm tabular-nums text-ink">{ngo.distance} · {ngo.eta}</span></span>
        </span>
        <span className={`inline-flex shrink-0 items-center gap-1 rounded-full border-base px-2.5 py-0.5 type-label-sm ${ngo.status === 'Open' ? 'bg-teal/20 text-ink' : 'bg-cream text-muted'}`}>{ngo.status === 'Open' && <Hospital className="size-icon-xs" aria-hidden="true" />}{ngo.status}</span>
      </button>
      <a href={`tel:${ngo.phone}`} className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border-base bg-teal type-label-md text-on-teal focus-ring lg:h-10"><Phone className="size-icon-md" aria-hidden="true" />Call</a>
    </article>
  )
}

export default function NearestNgos() {
  const [selectedNgo, setSelectedNgo] = useState(1)

  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink lg:h-dvh lg:min-h-0 lg:overflow-hidden">
      <header className="shrink-0 border-b-[1.5px] border-ink bg-cream">
        <div className="flex items-center justify-between gap-3 px-4 py-3 lg:px-6">
          <div className="flex min-w-0 items-center gap-3 lg:gap-3.5">
            <Link to="/track-rescue" aria-label="Back to Track Rescue" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border-base bg-card focus-ring"><ArrowLeft className="size-icon-md" aria-hidden="true" /></Link>
            <span className="hidden size-9 shrink-0 items-center justify-center rounded-full border-base bg-primary text-on-primary lg:inline-flex"><Hospital className="size-icon-md" aria-hidden="true" /></span>
            <div className="min-w-0"><h1 className="type-headline-section-mobile leading-none tracking-wide lg:type-headline-subheading">NEAREST NGOs</h1><p className="mt-1 type-label-sm text-warm-brown">Bandra West <span className="hidden sm:inline">· Tap a pin on the map or select a card to call</span></p></div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden rounded-full border-base bg-card px-3 py-1.5 type-label-sm tabular-nums sm:inline-flex">4 NGOs nearby</span>
            <span className="hidden items-center gap-1.5 rounded-full border-base bg-mustard px-3 py-1.5 type-label-sm lg:inline-flex"><UserRound className="size-icon-xs" aria-hidden="true" />Aarav M.</span>
          </div>
        </div>
      </header>

      <main className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <NearbyMap selectedNgo={selectedNgo} onSelect={setSelectedNgo} />
        <aside className="flex min-h-0 w-full flex-col border-t-[1.5px] border-ink bg-cream lg:w-[30%] lg:border-l-[1.5px] lg:border-t-0" aria-label="Nearest NGOs list">
          <div className="flex shrink-0 items-center justify-between gap-2 border-b-[1.5px] border-ink/15 px-4 py-3.5">
            <h2 className="type-label-sm uppercase tracking-wider text-warm-brown">Sorted by distance</h2>
            <span className="type-label-sm text-muted">Tap a pin to highlight</span>
          </div>
          <div className="flex flex-col gap-3 p-4 lg:flex-1 lg:overflow-y-auto">
            {ngos.map((ngo) => <NgoCard key={ngo.id} ngo={ngo} selectedNgo={selectedNgo} onSelect={setSelectedNgo} />)}
          </div>
        </aside>
      </main>
    </div>
  )
}
