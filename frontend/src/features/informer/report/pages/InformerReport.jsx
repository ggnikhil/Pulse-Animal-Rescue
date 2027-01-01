import { Link } from 'react-router'

const card = 'border-base bg-card rounded-lg p-4 lg:p-6 flex flex-col gap-3'
const label = 'type-label-sm text-warm-brown flex flex-col gap-2'
const chip = 'border-base rounded-full px-3 py-2 type-label-sm inline-flex items-center justify-center gap-1 cursor-pointer'
const tile = 'border-base rounded-md py-2 px-1 flex flex-col items-center gap-1 type-label-sm cursor-pointer'
const on = 'bg-ink text-cream'
const off = 'bg-cream text-ink'
const input = 'border-base rounded-md bg-cream px-4 py-3 type-body-md text-ink w-full focus:outline-2 focus:outline-offset-2 focus:outline-primary'
const icon = 'material-symbols-outlined text-[20px]!'
const addBox = 'h-16 border-2 border-dashed border-ink/30 rounded-md bg-cream flex items-center justify-center gap-1 type-label-sm cursor-pointer'

export default function InformerReport() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <link
        rel="stylesheet"
        precedence="default"
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
      />

      <div className="mx-auto w-full max-w-[960px] px-4 pt-6 pb-28">
        {/* Header */}
        <header className="mb-6">
          <div className="flex items-center gap-3">
            <Link to="/" aria-label="Back" className="border-base w-10 h-10 shrink-0 rounded-full bg-card flex items-center justify-center">
              <span className={icon}>arrow_back</span>
            </Link>
            <div className="flex-1">
              <h1 className="type-headline-section-mobile md:type-headline-section">REPORT ANIMAL</h1>
              <p className="type-label-sm text-warm-brown">Takes about 1 minute</p>
            </div>
            <span className="border-base rounded-full bg-card px-3 py-1 type-label-sm">1 / 5</span>
          </div>
          <div className="mt-4 h-2 rounded-full bg-ink/10 overflow-hidden">
            <div className="h-full w-1/5 rounded-full bg-teal" />
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 items-start gap-4 lg:gap-6">
          {/* 1. Photo */}
          <section className={card}>
            <div className="flex justify-between items-center">
              <h2 className="type-title-md">1. Photo</h2>
              <span className="border-base rounded-full bg-primary/15 px-2 py-0.5 type-label-sm">Required</span>
            </div>
            <button type="button" className="w-full min-h-40 lg:min-h-64 border-2 border-dashed border-primary bg-primary/10 rounded-lg flex flex-col items-center justify-center gap-1.5 cursor-pointer">
              <span className="material-symbols-outlined text-primary text-[40px]!">photo_camera</span>
              <span className="type-title-md">Take a photo</span>
              <span className="type-label-sm text-warm-brown">or choose from gallery</span>
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" className={addBox}><span className={icon}>add</span> More photo</button>
              <button type="button" className={addBox}><span className={icon}>add</span> More photo</button>
            </div>
          </section>

          {/* 2. Animal */}
          <section className={card}>
            <h2 className="type-title-md">2. Animal</h2>

            <p className={label}>Which animal?</p>
            <div className="grid grid-cols-5 gap-2">
              <button type="button" className={`${tile} ${on}`}><span className={icon}>pets</span>Dog</button>
              <button type="button" className={`${tile} ${off}`}><span className={icon}>cruelty_free</span>Cat</button>
              <button type="button" className={`${tile} ${off}`}><span className={icon}>grass</span>Cow</button>
              <button type="button" className={`${tile} ${off}`}><span className={icon}>flutter_dash</span>Bird</button>
              <button type="button" className={`${tile} ${off}`}><span className={icon}>more_horiz</span>Other</button>
            </div>

            <p className={label}>What happened?</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={`${chip} ${off}`}>Road accident</button>
              <button type="button" className={`${chip} ${on}`}>✓ Limping</button>
              <button type="button" className={`${chip} ${off}`}>Bleeding</button>
              <button type="button" className={`${chip} ${off}`}>Trapped</button>
              <button type="button" className={`${chip} ${off}`}>Sick</button>
              <button type="button" className={`${chip} ${off}`}>Other</button>
            </div>

            <p className={label}>How big is it?</p>
            <div className="grid grid-cols-3 gap-2">
              <button type="button" className={`${tile} ${off}`}><span className="material-symbols-outlined text-[16px]!">pets</span>Small</button>
              <button type="button" className={`${tile} ${on}`}><span className={icon}>pets</span>Medium</button>
              <button type="button" className={`${tile} ${off}`}><span className="material-symbols-outlined text-[24px]!">pets</span>Large</button>
            </div>

            <details className="border-base rounded-md bg-cream px-3 py-3">
              <summary className="type-label-sm cursor-pointer">Add more details (helps the Scout)</summary>
              <div className="flex flex-col gap-3 pt-3">
                <p className={label}>Where is it hurt?</p>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className={`${chip} ${off}`}>Head</button>
                  <button type="button" className={`${chip} ${off}`}>Leg</button>
                  <button type="button" className={`${chip} ${off}`}>Body</button>
                  <button type="button" className={`${chip} ${off}`}>Tail</button>
                  <button type="button" className={`${chip} ${off}`}>Wing</button>
                  <button type="button" className={`${chip} ${off}`}>Not sure</button>
                </div>
                <p className={label}>Age</p>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className={`${chip} ${off}`}>Baby</button>
                  <button type="button" className={`${chip} ${off}`}>Adult</button>
                  <button type="button" className={`${chip} ${off}`}>Old</button>
                  <button type="button" className={`${chip} ${off}`}>Not sure</button>
                </div>
                <p className={label}>Colour</p>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className={`${chip} ${off}`}>Black</button>
                  <button type="button" className={`${chip} ${off}`}>White</button>
                  <button type="button" className={`${chip} ${off}`}>Brown</button>
                  <button type="button" className={`${chip} ${off}`}>Grey</button>
                  <button type="button" className={`${chip} ${off}`}>Mixed</button>
                </div>
                <p className={label}>Collar or tag?</p>
                <div className="grid grid-cols-3 gap-2">
                  <button type="button" className={`${chip} ${off}`}>Yes</button>
                  <button type="button" className={`${chip} ${off}`}>No</button>
                  <button type="button" className={`${chip} ${off}`}>Not sure</button>
                </div>
                <label className={label}>
                  How many animals?
                  <input type="number" min="1" defaultValue="1" className={input} />
                </label>
              </div>
            </details>
          </section>

          {/* 3. Condition */}
          <section className={card}>
            <h2 className="type-title-md">3. Condition</h2>

            <p className={label}>Can it walk?</p>
            <div className="grid grid-cols-3 gap-2">
              <button type="button" className={`${chip} ${off}`}>Yes</button>
              <button type="button" className={`${chip} ${on}`}>✓ No</button>
              <button type="button" className={`${chip} ${off}`}>Not sure</button>
            </div>

            <p className={label}>Is it bleeding?</p>
            <div className="grid grid-cols-4 gap-2">
              <button type="button" className={`${chip} ${off}`}>No</button>
              <button type="button" className={`${chip} ${on}`}>✓ Little</button>
              <button type="button" className={`${chip} ${off}`}>Heavy</button>
              <button type="button" className={`${chip} ${off}`}>Not sure</button>
            </div>

            <p className={label}>Is it conscious?</p>
            <div className="grid grid-cols-3 gap-2">
              <button type="button" className={`${chip} ${on}`}>✓ Yes</button>
              <button type="button" className={`${chip} ${off}`}>No</button>
              <button type="button" className={`${chip} ${off}`}>Not sure</button>
            </div>

            <p className={label}>Behaviour?</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={`${chip} ${on}`}>✓ Calm</button>
              <button type="button" className={`${chip} ${off}`}>Scared</button>
              <button type="button" className={`${chip} ${off}`}>Aggressive</button>
              <button type="button" className={`${chip} ${off}`}>Not sure</button>
            </div>
          </section>

          {/* 4. Location */}
          <section className={card}>
            <div className="flex flex-wrap justify-between items-center gap-2">
              <h2 className="type-title-md">4. Location</h2>
              <button type="button" className={`${chip} ${off}`}>
                <span className={icon}>my_location</span> Use my current location
              </button>
            </div>

            <div className="border-base relative h-40 rounded-md overflow-hidden bg-cream">
              <div className="absolute top-1/2 left-0 w-full h-3 bg-card" />
              <div className="absolute left-[45%] top-0 h-full w-3 bg-card" />
              <span className="border-base absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full w-9 h-9 rounded-full bg-primary flex items-center justify-center">
                <span className={icon}>location_on</span>
              </span>
            </div>

            <p className={`${input} flex items-center gap-2`}>
              <span className={icon}>location_on</span> 14th Rd, Bandra West, Mumbai
            </p>
            <label className={label}>
              Nearby landmark (required)
              <input className={input} placeholder="e.g. Near Pali Hill Bakery" />
            </label>
            <label className={label}>
              Anything else? (optional)
              <input className={input} placeholder="e.g. Hiding under parked car" />
            </label>
          </section>

          {/* 5. Contact */}
          <section className={`${card} lg:col-span-2`}>
            <h2 className="type-title-md">5. Your Contact</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className={label}>
                Name
                <input className={input} defaultValue="Aarav M." />
              </label>
              <label className={label}>
                Phone number
                <input className={input} type="tel" defaultValue="+91 98204 55110" />
              </label>
            </div>
            <p className="type-label-sm text-warm-brown flex items-center gap-2">
              <span className={icon}>lock</span> Your number is shared only with the Scout who accepts.
            </p>
          </section>
        </main>
      </div>

      {/* Floating button: no background, no line */}
      <div className="fixed inset-x-0 bottom-4 z-bottom-nav flex justify-center px-4 pointer-events-none">
        <button type="button" className="pointer-events-auto border-base shadow-button w-full max-w-sm h-button-primary rounded-full bg-primary type-label-md cursor-pointer">
          Add a photo to continue
        </button>
      </div>
    </div>
  )
}