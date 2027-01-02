import { useState } from 'react'
import { Link } from 'react-router'

const animals = [
  ['pets', 'Dog'],
  ['cruelty_free', 'Cat'],
  ['grass', 'Cow'],
  ['flutter_dash', 'Bird'],
  ['more_horiz', 'Other'],
]

const conditions = {
  'Can it walk?': ['Yes', 'No', 'Not sure'],
  'Is it bleeding?': ['No', 'Little', 'Heavy', 'Not sure'],
  'Is it conscious?': ['Yes', 'No', 'Not sure'],
  'Behaviour?': ['Calm', 'Scared', 'Aggressive', 'Not sure'],
}

const icon = 'material-symbols-outlined inline-block align-middle leading-none'
const card = 'border-base flex flex-col gap-3 rounded-lg bg-card p-4 lg:gap-4 lg:rounded-xl lg:p-5'
const label = 'type-label-sm text-warm-brown'
const field = 'border-base w-full rounded-lg bg-cream px-3 py-2.5 type-body-md text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ink'
const chip = 'border-base inline-flex min-h-9 items-center justify-center gap-1 rounded-full bg-cream px-3 py-1.5 type-label-sm text-ink'

function Choice({ children, selected = false, className = '' }) {
  return (
    <button type="button" className={`${chip} ${selected ? 'bg-ink text-cream' : ''} ${className}`}>
      {selected && <span className={`${icon} text-[14px]!`} aria-hidden="true">check</span>}
      {children}
    </button>
  )
}

function ConditionGroup({ title, options, selected }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <p className={label}>{title}</p>
      <div className={`grid gap-1 rounded-lg bg-cream p-1 ${options.length === 4 ? 'grid-cols-4' : 'grid-cols-3'}`}>
        {options.map((option) => (
          <Choice key={option} selected={option === selected} className="min-w-0 rounded-md px-1 text-[11px]!">
            {option}
          </Choice>
        ))}
      </div>
    </div>
  )
}

export default function InformerReport() {
  const [detailsOpen, setDetailsOpen] = useState(false)

  return (
    <div className="min-h-screen bg-cream text-ink">
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" />

      <header className="sticky top-0 z-40 border-b-[1.5px] border-ink bg-cream">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-6">
          <div className="flex min-w-0 items-center gap-3 lg:gap-3.5">
            <Link to="/" aria-label="Back to Pulse Home" className="border-base inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-card">
              <span className={`${icon} text-[20px]!`} aria-hidden="true">arrow_back</span>
            </Link>
            <span className="hidden size-9 shrink-0 items-center justify-center rounded-full border-base bg-primary lg:inline-flex">
              <span className={`${icon} text-[20px]!`} aria-hidden="true">pets</span>
            </span>
            <div className="min-w-0">
              <h1 className="type-headline-section-mobile leading-none lg:type-headline-subheading">REPORT ANIMAL</h1>
              <p className="mt-0.5 type-label-sm text-warm-brown">Takes about 1 minute <span className="hidden lg:inline">· Shared directly with nearby verified Scouts</span></p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="border-base rounded-full bg-card px-2.5 py-1 type-label-sm tabular-nums lg:px-3 lg:py-1.5">1 / 5</span>
            <span className="hidden items-center gap-1.5 rounded-full border-base bg-mustard px-3 py-1.5 type-label-sm lg:inline-flex">
              <span className={`${icon} text-[16px]!`} aria-hidden="true">person</span>Aarav M.
            </span>
          </div>
        </div>
        <div className="h-1.5 w-full bg-ink/15"><div className="h-full w-1/5 bg-teal" /></div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 pb-28 lg:grid lg:grid-cols-12 lg:items-start lg:gap-6 lg:px-6 lg:py-7">
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-7 lg:gap-6">
          <section className={card}>
            <div className="flex items-center justify-between gap-2">
              <h2 className="type-title-md lg:type-title-lg">1. Photo</h2>
              <span className="rounded-full border-base bg-primary/15 px-2 py-0.5 type-label-sm">Required</span>
            </div>
            <button type="button" className="flex min-h-40 w-full flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-primary bg-primary/10 px-4 py-7 text-center lg:min-h-56">
              <span className={`${icon} text-primary text-[32px]!`} aria-hidden="true">photo_camera</span>
              <span className="type-title-md">Take a photo</span>
              <span className={label}>or choose from gallery</span>
            </button>
            <div className="grid grid-cols-2 gap-3">
              {[1, 2].map((number) => (
                <button key={number} type="button" aria-label={`Add ${number === 1 ? 'second' : 'third'} photo`} className="flex h-16 items-center justify-center gap-1.5 overflow-hidden rounded-md border-2 border-dashed border-ink/30 bg-cream type-label-sm text-warm-brown">
                  <span className={`${icon} text-[18px]!`} aria-hidden="true">add</span>More photo
                </button>
              ))}
            </div>
          </section>

          <section className={card}>
            <h2 className="type-title-md lg:type-title-lg">2. Animal</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <p className={label}>Which animal?</p>
                <div className="grid grid-cols-5 gap-2">
                  {animals.map(([symbol, animal], index) => (
                    <button key={animal} type="button" className={`flex min-w-0 flex-col items-center gap-1 rounded-md border-base px-1 py-2.5 type-label-sm ${index === 0 ? 'bg-ink text-cream' : 'bg-cream text-ink'}`}>
                      <span className={`${icon} text-[20px]!`} aria-hidden="true">{symbol}</span>{animal}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <p className={label}>How big is it?</p>
                <div className="grid grid-cols-3 gap-2">
                  {['Small', 'Medium', 'Large'].map((size, index) => (
                    <button key={size} type="button" className={`flex flex-col items-center justify-center gap-1 rounded-md border-base px-2 py-2.5 type-label-sm ${index === 1 ? 'bg-ink text-cream' : 'bg-cream text-ink'}`}>
                      <span className={`${icon} ${['text-[16px]!', 'text-[20px]!', 'text-[24px]!'][index]}`} aria-hidden="true">pets</span>{size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <p className={label}>What happened?</p>
              <div className="flex flex-wrap gap-2">
                {['Road accident', 'Limping', 'Bleeding', 'Trapped', 'Sick', 'Other'].map((item) => <Choice key={item} selected={item === 'Limping'}>{item}</Choice>)}
              </div>
            </div>
            <label className="flex flex-col gap-1.5">
              <span className={label}>Description</span>
              <textarea rows="3" placeholder="Describe the incident, visible injuries, or where the animal is..." className={`${field} resize-y rounded-md`} />
            </label>
            <button type="button" aria-expanded={detailsOpen} onClick={() => setDetailsOpen(!detailsOpen)} className="flex w-full items-center justify-between gap-2 rounded-md border-base bg-cream px-3 py-2.5 text-left type-label-sm">
              Add more details (helps the Scout)
              <span className={`${icon} text-[20px]!`} aria-hidden="true">{detailsOpen ? 'expand_less' : 'expand_more'}</span>
            </button>
            {detailsOpen && (
              <div className="flex flex-col gap-3.5 pt-1">
                <div className="flex flex-col gap-2"><p className={label}>Where is it hurt?</p><div className="flex flex-wrap gap-2">{['Head', 'Leg', 'Body', 'Tail', 'Wing', 'Not sure'].map((item) => <Choice key={item}>{item}</Choice>)}</div></div>
                <div className="flex flex-col gap-2"><p className={label}>Age</p><div className="grid grid-cols-4 gap-1.5">{['Baby', 'Adult', 'Old', 'Not sure'].map((item) => <Choice key={item}>{item}</Choice>)}</div></div>
                <div className="flex flex-col gap-2"><p className={label}>Collar or tag?</p><div className="grid grid-cols-3 gap-2">{['Yes', 'No', 'Not sure'].map((item) => <Choice key={item}>{item}</Choice>)}</div></div>
                <div className="flex flex-col gap-2"><p className={label}>Colour</p><div className="grid grid-cols-5 gap-1.5">{[['Black', '#292929'], ['White', '#FFFBF4'], ['Brown', '#8B5A2B'], ['Grey', '#8E8E93'], ['Mixed', 'conic-gradient(#292929 0deg 120deg, #8B5A2B 120deg 240deg, #FFFBF4 240deg 360deg)']].map(([name, color]) => <button key={name} type="button" className="flex flex-col items-center gap-1 rounded-lg border-base bg-cream py-2 type-label-sm"><span className="size-6 rounded-full border-base" style={{ background: color }} />{name}</button>)}</div></div>
                <div className="flex items-center justify-between"><span className={label}>How many?</span><div className="flex items-center gap-2"><button type="button" aria-label="Decrease animal count" className="inline-flex size-9 items-center justify-center rounded-full border-base bg-cream"><span className={`${icon} text-[18px]!`}>remove</span></button><span className="w-6 text-center type-title-md">1</span><button type="button" aria-label="Increase animal count" className="inline-flex size-9 items-center justify-center rounded-full border-base bg-cream"><span className={`${icon} text-[18px]!`}>add</span></button></div></div>
              </div>
            )}
          </section>

          <section className={card}>
            <h2 className="type-title-md lg:type-title-lg">3. Condition</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {Object.entries(conditions).map(([title, options]) => (
                <ConditionGroup key={title} title={title} options={options} selected={{ 'Can it walk?': 'No', 'Is it bleeding?': 'Little', 'Is it conscious?': 'Yes', 'Behaviour?': 'Calm' }[title]} />
              ))}
            </div>
          </section>
        </div>

        <aside className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-24 lg:col-span-5 lg:gap-6">
          <section className={card}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="type-title-md lg:type-title-lg">4. Location</h2>
              <button type="button" className="inline-flex items-center gap-1.5 rounded-full border-base bg-cream px-3 py-1.5 type-label-sm"><span className={`${icon} text-teal text-[16px]!`} aria-hidden="true">my_location</span>Use my current location</button>
            </div>
            <div className="relative h-40 overflow-hidden rounded-lg border-base bg-[#f9eed7] lg:h-44">
              <svg viewBox="0 0 420 176" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true">
                <rect width="420" height="176" fill="#F9EED7" /><rect x="22" y="20" width="76" height="42" rx="4" fill="#F2E2C4" stroke="#E2CEA9" /><rect x="292" y="20" width="96" height="44" rx="4" fill="#E8EED9" /><rect x="40" y="108" width="84" height="46" rx="4" fill="#F2E2C4" stroke="#E2CEA9" /><rect x="268" y="106" width="112" height="48" rx="4" fill="#F2E2C4" stroke="#E2CEA9" /><path d="M0 88L420 82" stroke="#FFFBF4" strokeWidth="16" /><path d="M192 0L184 176" stroke="#FFFBF4" strokeWidth="14" /><text x="26" y="92" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" fill="#7D6F63">14th Rd, Bandra West</text>
              </svg>
              <span className="absolute left-1/2 top-1/2 inline-flex size-9 -translate-x-1/2 -translate-y-full items-center justify-center rounded-full border-base bg-primary"><span className={`${icon} text-[20px]!`} aria-hidden="true">location_on</span></span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border-base bg-cream px-3 py-2.5"><span className={`${icon} shrink-0 text-teal text-[18px]!`} aria-hidden="true">location_on</span><p className="type-body-md text-ink">14th Rd, Bandra West, Mumbai</p></div>
            <label className="flex flex-col gap-1"><span className={label}>Nearby landmark (required)</span><input placeholder="e.g. Near Pali Hill Bakery" className={field} /></label>
            <label className="flex flex-col gap-1"><span className={label}>Anything else? (optional)</span><input placeholder="e.g. Hiding under parked car" className={field} /></label>
          </section>

          <section className={card}>
            <h2 className="type-title-md lg:type-title-lg">5. Your Contact</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1"><span className={label}>Name</span><input defaultValue="Aarav M." className={field} /></label>
              <label className="flex flex-col gap-1"><span className={label}>Phone number</span><input type="tel" defaultValue="+91 98204 55110" className={`${field} tabular-nums`} /></label>
            </div>
            <p className="flex items-start gap-2 pt-0.5 type-label-sm text-warm-brown"><span className={`${icon} mt-0.5 shrink-0 text-[16px]!`} aria-hidden="true">lock</span>Your number is shared only with the Scout who accepts.</p>
          </section>

          <div className="hidden flex-col gap-2.5 rounded-xl border-base bg-card p-4 lg:flex">
            <button type="button" className="h-button-primary w-full rounded-full border-base bg-primary shadow-button type-label-md">Add a photo to continue</button>
            <p className="text-center type-label-sm text-warm-brown">Add 1 photo and a nearby landmark to send your report.</p>
          </div>
        </aside>
      </main>

      <div className="fixed inset-x-0 bottom-4 z-bottom-nav flex justify-center px-4 lg:hidden">
        <button type="button" className="h-button-primary w-full max-w-sm rounded-full border-base bg-primary shadow-button type-label-md">Add a photo to continue</button>
      </div>
    </div>
  )
}
