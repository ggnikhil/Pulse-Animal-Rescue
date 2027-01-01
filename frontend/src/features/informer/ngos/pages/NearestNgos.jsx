import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, Hospital, MapPin, Navigation, Phone } from 'lucide-react'

const ngos = [
  { id: 1, name: 'Paws Care NGO', address: '14th Rd, Bandra West', distance: '1.4 km', eta: '6 mins', status: 'Open', phone: '+919820411223', left: '24%', top: '24%' },
  { id: 2, name: 'Bandra Animal Welfare', address: 'Hill Rd, Bandra West', distance: '2.1 km', eta: '9 mins', status: 'Open', phone: '+919820422334', left: '72%', top: '64%' },
  { id: 3, name: 'Khar Stray Aid', address: '16th Rd, Khar West', distance: '3.4 km', eta: '14 mins', status: 'Open', phone: '+919820433445', left: '76%', top: '22%' },
  { id: 4, name: 'Juhu Critter Care', address: 'Juhu Tara Rd, Santacruz', distance: '5.2 km', eta: '21 mins', status: 'Closed', phone: '+919820444556', left: '22%', top: '76%' },
]

function NearbyMap({ selectedNgo, onSelect }) {
  return (
    <section className="relative h-[330px] w-full shrink-0 overflow-hidden rounded-lg border-base bg-cream lg:h-[min(64vh,560px)]" aria-label="Map of nearby NGOs">
      <svg viewBox="0 0 360 330" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true">
        <rect width="360" height="330" className="fill-cream" />
        <g className="fill-mustard/15 stroke-ink/10" strokeWidth="1">
          <rect x="20" y="20" width="76" height="58" rx="6" />
          <rect x="128" y="22" width="90" height="54" rx="6" />
          <rect x="248" y="18" width="92" height="62" rx="6" />
          <rect x="22" y="114" width="84" height="72" rx="6" />
          <rect x="142" y="118" width="80" height="66" rx="6" />
          <rect x="252" y="116" width="86" height="70" rx="6" />
          <rect x="24" y="220" width="92" height="84" rx="6" />
          <rect x="150" y="222" width="76" height="80" rx="6" />
          <rect x="256" y="220" width="84" height="82" rx="6" />
        </g>
        <g fill="var(--color-card)" aria-hidden="true">
          <path d="M0 96 360 92v16L0 112z" />
          <path d="m0 202 360 2v14L0 218z" />
          <path d="m112 0 14 0 4 330h-14z" />
          <path d="m232 0 14 0 4 330h-14z" />
        </g>
        <g className="fill-warm-brown" fontFamily="Inter, sans-serif" fontSize="9" fontWeight="600">
          <text x="16" y="99">14th Rd, Bandra West</text>
          <text x="16" y="205">Hill Rd</text>
        </g>
      </svg>

      <div className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1">
        <span className="inline-flex size-10 items-center justify-center rounded-full border-base bg-primary text-on-primary">
          <Navigation className="size-icon-md" aria-hidden="true" />
        </span>
        <span className="rounded-full border-base bg-card px-2 py-0.5 type-label-sm">You</span>
      </div>

      {ngos.map((ngo) => <button
        key={ngo.id}
        type="button"
        aria-label={`NGO ${ngo.id}: ${ngo.name}`}
        aria-pressed={selectedNgo === ngo.id}
        onClick={() => onSelect(ngo.id)}
        style={{ left: ngo.left, top: ngo.top }}
        className={`absolute inline-flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-base type-title-md focus-ring ${selectedNgo === ngo.id ? 'bg-teal text-on-teal' : 'bg-card text-ink'}`}
      >{ngo.id}</button>)}
    </section>
  )
}

export default function NearestNgos() {
  const [selectedNgo, setSelectedNgo] = useState(1)

  return (
    <div className="min-h-screen bg-cream text-ink">
      <main className="mx-auto flex w-full max-w-page flex-col gap-4 px-4 py-4 md:px-6 lg:gap-5 lg:px-8 lg:py-8">
        <header className="flex items-center gap-3">
          <Link to="/track-rescue" aria-label="Back to track rescue" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border-base bg-card focus-ring">
            <ArrowLeft className="size-icon-md" aria-hidden="true" />
          </Link>
          <h1 className="type-headline-section-mobile md:type-headline-section">NEAREST NGOs</h1>
        </header>

        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-6">
          <NearbyMap selectedNgo={selectedNgo} onSelect={setSelectedNgo} />

          <section className="flex min-w-0 flex-col gap-3 pb-4" aria-labelledby="nearby-ngos-heading">
            <div className="flex items-center justify-between gap-2">
              <h2 id="nearby-ngos-heading" className="type-label-sm uppercase tracking-wider text-warm-brown">Sorted by distance</h2>
              <span className="type-label-sm text-muted">Tap a pin to highlight</span>
            </div>

            {ngos.map((ngo) => <article
              key={ngo.id}
              className={`flex flex-col gap-3 rounded-lg border-base p-3.5 transition-colors ${selectedNgo === ngo.id ? 'bg-primary/10' : 'bg-card'}`}
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex min-w-0 flex-1 items-start gap-2.5">
                  <span className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full border-base type-title-md ${selectedNgo === ngo.id ? 'bg-teal text-on-teal' : 'bg-cream text-ink'}`}>{ngo.id}</span>
                  <div className="min-w-0 flex-1">
                    <h3 className="type-title-md">{ngo.name}</h3>
                    <p className="type-label-sm text-warm-brown">{ngo.address}</p>
                    <p className="mt-0.5 type-label-sm tabular-nums text-ink">{ngo.distance} · {ngo.eta}</p>
                  </div>
                </div>
                <span className={`inline-flex shrink-0 items-center gap-1 rounded-full border-base px-2.5 py-0.5 type-label-sm ${ngo.status === 'Open' ? 'bg-teal/20 text-ink' : 'bg-cream text-muted'}`}>
                  {ngo.status === 'Open' && <Hospital className="size-icon-xs" aria-hidden="true" />}{ngo.status}
                </span>
              </div>
              <a href={`tel:${ngo.phone}`} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border-base bg-teal type-label-md text-on-teal focus-ring">
                <Phone className="size-icon-md" aria-hidden="true" />Call
              </a>
            </article>)}
          </section>
        </div>
      </main>
    </div>
  )
}
