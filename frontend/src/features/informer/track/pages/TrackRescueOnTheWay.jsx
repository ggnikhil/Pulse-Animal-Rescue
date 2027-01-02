import { useState } from 'react'
import { Link } from 'react-router'
import {
  ArrowLeft,
  BadgeCheck,
  Bike,
  Check,
  Info,
  MapPin,
  MessageCircle,
  PawPrint,
  Phone,
  Send,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react'

const rescueSteps = [
  { title: 'Report sent', description: 'We got your report', time: '4:12 PM', Icon: Check, state: 'done' },
  { title: 'Scout found', description: 'A nearby Scout accepted', time: '4:15 PM', Icon: Check, state: 'done' },
  { title: 'On the way', description: 'Scout is coming to you', time: '6 mins', Icon: Bike, state: 'current' },
  { title: 'Arrived', description: 'Scout is with the animal', Icon: MapPin, state: 'upcoming' },
  { title: 'Rescue complete', description: 'Animal is safe', Icon: BadgeCheck, state: 'upcoming' },
]

const badge = 'border-base inline-flex shrink-0 items-center justify-center rounded-full'
const roundAction = 'flex flex-col items-center gap-1.5 rounded-lg py-1 focus-ring'

export function RescueMap({ showStatus = true }) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-cream lg:relative lg:inset-auto lg:h-full lg:min-h-0 lg:flex-1" aria-label="Map showing Scout route to the animal">
      <svg viewBox="0 0 1000 880" preserveAspectRatio="xMidYMid slice" className="hidden h-full w-full lg:block" aria-hidden="true">
        <rect width="1000" height="880" fill="#F9EED7" />
        <path d="M-10 120L210 120L235 280L-10 300ZM740 380L1010 360L1010 560L725 560Z" fill="#E8EED9" />
        <rect x="64" y="565" width="190" height="150" rx="18" fill="#E8EED9" />
        <g fill="#F2E2C4" stroke="#E2CEA9" strokeWidth="1.5">
          <rect x="290" y="95" width="110" height="68" rx="8" /><rect x="430" y="88" width="128" height="76" rx="8" /><rect x="680" y="102" width="142" height="88" rx="8" />
          <rect x="280" y="218" width="126" height="74" rx="8" /><rect x="442" y="210" width="96" height="86" rx="8" /><rect x="690" y="230" width="136" height="78" rx="8" />
          <rect x="52" y="340" width="144" height="94" rx="8" /><rect x="235" y="352" width="108" height="82" rx="8" /><rect x="440" y="328" width="138" height="90" rx="8" />
          <rect x="42" y="458" width="168" height="84" rx="8" /><rect x="330" y="472" width="124" height="76" rx="8" /><rect x="318" y="610" width="148" height="90" rx="8" /><rect x="512" y="604" width="136" height="96" rx="8" /><rect x="705" y="616" width="150" height="86" rx="8" />
        </g>
        <g fill="none" stroke="#FFFBF4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0 185L1000 172M0 412L1000 398M0 742L1000 732M262 0L248 880M632 0L616 880" strokeWidth="16" />
          <path d="M-10 315Q320 306 540 294T1010 272M-10 572L1010 572M432 0L418 880" strokeWidth="26" />
        </g>
        <g fill="none" stroke="#D5BF9B" strokeWidth="1.5"><path d="M-10 303Q320 294 540 282T1010 260M-10 327Q320 318 540 306T1010 284M-10 560L1010 560M-10 584L1010 584" /></g>
        <circle cx="424" cy="572" r="36" fill="#FFFBF4" stroke="#D5BF9B" strokeWidth="2" /><circle cx="424" cy="572" r="16" fill="#E8EED9" stroke="#D5BF9B" strokeWidth="1.5" />
        <g fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" fill="#7D6F63"><text x="115" y="310" transform="rotate(-1.5 115 310)">Pali Hill Rd</text><text x="695" y="294" transform="rotate(-2 695 294)">Zig Zag Rd</text><text x="110" y="577">Carter Rd</text></g>
        <path d="M275 568L424 568L430 302L692 288L696 208" fill="none" stroke="#F26134" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 390 884" preserveAspectRatio="none" className="block h-full w-full lg:hidden" aria-hidden="true">
        <rect width="390" height="884" className="fill-cream" />
        <path d="M-10 140h115l13 110H-10zm285 190 125-12v127H268zM24 455h96v84H24z" className="fill-teal/15" />
        <g className="fill-mustard/15 stroke-ink/10" strokeWidth="1">
          <rect x="148" y="135" width="46" height="32" rx="4" /><rect x="206" y="128" width="52" height="38" rx="4" /><rect x="288" y="140" width="64" height="44" rx="4" />
          <rect x="142" y="205" width="56" height="34" rx="4" /><rect x="218" y="200" width="40" height="42" rx="4" /><rect x="292" y="218" width="58" height="36" rx="4" />
          <rect x="22" y="302" width="66" height="46" rx="4" /><rect x="108" y="310" width="44" height="38" rx="4" /><rect x="195" y="286" width="58" height="44" rx="4" />
          <rect x="16" y="378" width="74" height="44" rx="4" /><rect x="155" y="388" width="54" height="36" rx="4" /><rect x="148" y="476" width="64" height="42" rx="4" /><rect x="236" y="472" width="56" height="46" rx="4" /><rect x="312" y="478" width="54" height="38" rx="4" />
        </g>
        <g fill="var(--color-card)" stroke="var(--color-mustard)" strokeOpacity=".35" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0 185 390 175M0 365 390 352M0 552 390 544M128 0l-10 660M272 0l-14 660" fill="none" strokeWidth="10" />
          <path d="M-10 278q150-6 240-14t170-14M-10 450h405M190 0l-8 680" fill="none" strokeWidth="16" />
        </g>
        <circle cx="185" cy="450" r="22" fill="var(--color-card)" stroke="var(--color-mustard)" strokeOpacity=".45" strokeWidth="1.5" />
        <circle cx="185" cy="450" r="10" fill="var(--color-teal)" fillOpacity=".2" />
        <path d="M108 424h77l3-156 96-8 2-50" fill="none" stroke="var(--color-primary)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <g className="fill-warm-brown" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600">
          <text x="58" y="274" transform="rotate(-2 58 274)">Pali Hill Rd</text><text x="275" y="262" transform="rotate(-4 275 262)">Zig Zag Rd</text><text x="52" y="454">Carter Rd</text>
        </g>
      </svg>

      <div className="absolute left-[22%] top-[44%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center lg:hidden">
        <span className={`${badge} size-11 bg-teal text-on-teal`}><Bike className="size-icon-lg" aria-hidden="true" /></span>
      </div>
      <div className="absolute left-[68%] top-[20%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 lg:hidden">
        <span className={`${badge} size-11 bg-primary text-on-primary`}><PawPrint className="size-icon-lg" aria-hidden="true" /></span>
        <span className={`${badge} bg-card px-2 py-0.5 type-label-sm`}>Animal</span>
      </div>
      {showStatus && <div className="absolute left-4 top-4 z-10 hidden items-center gap-2.5 rounded-full border-base bg-card px-4 py-2 lg:flex">
        <span className="size-2.5 rounded-full bg-primary" aria-hidden="true" /><p className="type-title-md">Scout is on the way · 6 mins</p>
      </div>}
      <div className="pointer-events-none absolute left-[27.5%] top-[62%] z-10 hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 lg:flex">
        <span className={`${badge} size-12 bg-teal text-on-teal shadow-sm`}><Bike className="size-icon-lg" aria-hidden="true" /></span>
        <span className={`${badge} bg-card px-2.5 py-0.5 type-label-sm`}>Rahul S.</span>
      </div>
      <div className="pointer-events-none absolute left-[69.5%] top-[21%] z-10 hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 lg:flex">
        <span className={`${badge} size-12 bg-primary text-on-primary shadow-sm`}><PawPrint className="size-icon-lg" aria-hidden="true" /></span>
        <span className={`${badge} bg-card px-2.5 py-0.5 type-label-sm`}>Animal</span>
      </div>
    </div>
  )
}

function ScoutDetails({ onOpenChat, onOpenAi }) {
  return <>
    <div className="flex items-center gap-3">
      <span className={`${badge} size-12 bg-teal/20 text-ink`} aria-hidden="true"><UserRound className="size-icon-lg" /></span>
      <div className="min-w-0 flex-1">
        <p className="type-title-lg leading-tight">Rahul S.</p>
        <p className="type-label-sm text-warm-brown">Verified Scout · 1.2 km away</p>
      </div>
    </div>

    <div className="grid grid-cols-3 gap-3">
      <a href="tel:+919820411223" className={roundAction}>
        <span className={`${badge} size-12 bg-teal text-on-teal`}><Phone className="size-icon-lg" aria-hidden="true" /></span>
        <span className="type-label-sm">Call</span>
      </a>
      <button type="button" onClick={onOpenChat} className={roundAction}>
        <span className={`${badge} size-12 bg-cream text-ink`}><MessageCircle className="size-icon-lg" aria-hidden="true" /></span>
        <span className="type-label-sm">Chat</span>
      </button>
      <button type="button" onClick={onOpenAi} className={roundAction}>
        <span className={`${badge} size-12 bg-primary text-on-primary`}><Sparkles className="size-icon-lg" aria-hidden="true" /></span>
        <span className="type-label-sm">Ask AI</span>
      </button>
    </div>
  </>
}

function Timeline({ compact = false }) {
  return <ol aria-label="Rescue progress" className={`border-base flex flex-col rounded-lg bg-cream ${compact ? 'p-3' : 'p-4'}`}>
    {rescueSteps.map(({ title, description, time, Icon, state }, index) => {
      const done = state === 'done'
      const current = state === 'current'
      return <li key={title} aria-current={current ? 'step' : undefined} className={`flex items-stretch gap-3 ${current ? 'rounded-md bg-primary/10 px-2.5 py-2' : 'px-0 py-1'}`}>
        <div className="flex shrink-0 flex-col items-center">
          <span className={`${badge} size-10 ${done ? 'bg-teal text-on-teal' : current ? 'bg-primary text-on-primary' : 'bg-card text-muted'}`}><Icon className="size-icon-md" aria-hidden="true" /></span>
          {index < rescueSteps.length - 1 && <span className={`my-1 min-h-3 w-0.5 flex-1 ${done ? 'bg-teal' : 'bg-ink/15'}`} aria-hidden="true" />}
        </div>
        <div className={`flex min-w-0 flex-1 items-start justify-between gap-2 pt-0.5 ${index < rescueSteps.length - 1 ? 'pb-2' : ''}`}>
          <div className="min-w-0">
            <p className={current ? 'type-title-md text-ink' : `type-label-md ${done ? 'text-ink' : 'text-muted'}`}>{title}</p>
            <p className={`type-label-sm ${done || current ? 'text-warm-brown' : 'text-muted'}`}>{description}</p>
          </div>
          {time && <span className="shrink-0 pt-0.5 type-label-sm tabular-nums text-warm-brown">{time}</span>}
        </div>
      </li>
    })}
  </ol>
}

function ContactOverlay({ type, onClose }) {
  const isChat = type === 'chat'
  return <div className="fixed inset-0 z-toast flex items-end bg-ink/40 sm:items-center sm:justify-center sm:p-4" onClick={onClose}>
    <section role="dialog" aria-modal="true" aria-labelledby="contact-overlay-title" onClick={(event) => event.stopPropagation()} className="flex h-[min(82dvh,720px)] w-full flex-col overflow-hidden border-base bg-cream sm:max-w-form sm:rounded-xl">
      <header className="flex items-center justify-between gap-3 border-b border-ink/20 bg-card px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <button type="button" onClick={onClose} aria-label="Back" className={`${badge} size-10 bg-cream focus-ring`}><ArrowLeft className="size-icon-md" /></button>
          <div className="min-w-0"><h2 className="type-title-md" id="contact-overlay-title">{isChat ? 'Rahul S.' : 'Pulse AI Helper'}</h2><p className="type-label-sm text-warm-brown">{isChat ? 'Verified Scout · 6 mins away' : 'Here while your Scout is on the way'}</p></div>
        </div>
        {isChat && <a href="tel:+919820411223" aria-label="Call Rahul S." className={`${badge} size-10 bg-teal text-on-teal focus-ring`}><Phone className="size-icon-md" /></a>}
        {!isChat && <button type="button" onClick={onClose} aria-label="Close AI helper" className={`${badge} size-10 bg-cream focus-ring`}><X className="size-icon-md" /></button>}
      </header>
      <p className="border-b border-ink/15 bg-mustard/20 px-4 py-2 text-center type-label-sm text-warm-brown">{isChat ? 'Chat closes when the rescue is complete.' : 'AI is not a vet. In an emergency, call an NGO.'}</p>
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        <p className="max-w-[82%] rounded-lg border-base bg-card px-3.5 py-2.5 type-body-md">{isChat ? "Hi! I'm on Pali Hill Rd, about 6 mins away. Is the dog still near the bakery?" : 'Ask anything while Rahul is on the way.'}</p>
      </div>
      <div className="flex flex-col gap-2.5 border-t border-ink bg-card p-4">
        {isChat && <div className="flex flex-wrap gap-2"><button type="button" className={`${badge} bg-cream px-3 py-1.5 type-label-sm`}>Animal is still here</button><button type="button" className={`${badge} bg-cream px-3 py-1.5 type-label-sm`}>It moved nearby</button></div>}
        {!isChat && <div className="flex flex-wrap gap-2"><button type="button" className={`${badge} bg-cream px-3 py-1.5 type-label-sm`}>How to keep it safe?</button><button type="button" className={`${badge} bg-cream px-3 py-1.5 type-label-sm`}>Can I give water?</button><button type="button" className={`${badge} bg-cream px-3 py-1.5 type-label-sm`}>It's bleeding</button></div>}
        <form className="flex items-center gap-2" onSubmit={(event) => event.preventDefault()}>
          <input className="min-w-0 flex-1 rounded-full border-base bg-cream px-4 py-2.5 type-body-md" placeholder={isChat ? 'Message Rahul...' : 'Ask a quick question...'} aria-label={isChat ? 'Message Rahul' : 'Ask a quick question'} />
          <button type="submit" aria-label="Send" className={`${badge} size-11 bg-primary text-on-primary focus-ring`}><Send className="size-icon-md" /></button>
        </form>
      </div>
    </section>
  </div>
}

export default function TrackRescueOnTheWay() {
  const [expanded, setExpanded] = useState(false)
  const [overlay, setOverlay] = useState(null)

  return <div className="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-cream lg:h-dvh lg:min-h-0">
    <header className="relative z-30 hidden shrink-0 items-center justify-between gap-4 border-b-[1.5px] border-ink bg-cream px-6 py-3 lg:flex">
      <div className="flex min-w-0 items-center gap-3.5">
        <Link to="/" aria-label="Back to Pulse Home" className={`${badge} size-10 bg-card focus-ring`}><ArrowLeft className="size-icon-md" /></Link>
        <span className={`${badge} size-9 bg-primary text-on-primary`}><PawPrint className="size-icon-md" aria-hidden="true" /></span>
        <div className="min-w-0"><h1 className="type-headline-subheading leading-none tracking-wide">TRACK RESCUE</h1><p className="mt-0.5 type-label-sm text-warm-brown">Live route · Rahul S. is on the way</p></div>
      </div>
      <div className="flex shrink-0 items-center gap-3"><span className={`${badge} bg-card px-3 py-1.5 type-label-sm tabular-nums`}>Case #PL-1042</span><span className={`${badge} gap-1.5 bg-mustard px-3 py-1.5 type-label-sm`}><UserRound className="size-icon-xs" aria-hidden="true" />Aarav M.</span></div>
    </header>

    <main className="relative flex min-h-0 flex-1 flex-col lg:flex-row">
      <RescueMap />

    <header className="relative z-20 flex items-center gap-2.5 px-4 pt-4 lg:hidden">
      <Link to="/track-rescue" aria-label="Back to tracking" className={`${badge} size-10 bg-card focus-ring`}><ArrowLeft className="size-icon-md" /></Link>
      <div className="flex min-w-0 items-center gap-2 rounded-full border-base bg-card px-4 py-2">
        <span className="size-2.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
        <p className="truncate type-title-md">Scout is on the way · 6 mins</p>
      </div>
    </header>

    <section aria-label="Rescue tracking details" className={`relative z-20 mt-auto flex max-h-[82dvh] w-full flex-col gap-3.5 overflow-y-auto rounded-t-xl border-base bg-card px-4 pt-2.5 pb-5 lg:hidden ${expanded ? 'max-h-[92dvh]' : ''}`}>
      <button type="button" aria-expanded={expanded} aria-controls="mobile-rescue-details" aria-label={expanded ? 'Collapse rescue timeline and report details' : 'Expand rescue timeline and report details'} onClick={() => setExpanded(!expanded)} className="flex w-full items-center justify-center rounded-full py-1.5 focus-ring">
        <span className="block h-1.5 w-10 rounded-full bg-ink/25" aria-hidden="true" />
      </button>
      <ScoutDetails onOpenChat={() => setOverlay('chat')} onOpenAi={() => setOverlay('ai')} />
      <div className="flex flex-col gap-2 rounded-lg border-base bg-cream p-3">
        <div className="flex items-center justify-between gap-2"><div className="min-w-0"><p className="type-title-md">On the way</p><p className="type-label-sm text-warm-brown">Scout is coming to you</p></div><span className={`${badge} bg-primary px-2 py-0.5 type-label-sm tabular-nums text-on-primary`}>6 mins</span></div>
        <div className="grid grid-cols-5 gap-1.5 pt-0.5" aria-label="Step 3 of 5"><span className="h-1.5 rounded-full bg-teal" /><span className="h-1.5 rounded-full bg-teal" /><span className="h-1.5 rounded-full bg-primary" /><span className="h-1.5 rounded-full bg-ink/15" /><span className="h-1.5 rounded-full bg-ink/15" /></div>
      </div>
      {expanded && <div id="mobile-rescue-details" className="flex flex-col gap-3.5"><Timeline compact /><SafetyAndReport /></div>}
    </section>

    <aside aria-label="Rescue tracking details" className="relative z-20 hidden h-full w-full shrink-0 flex-col gap-3 overflow-y-auto border-t-[1.5px] border-ink bg-cream p-4 lg:flex lg:w-[30%] lg:border-l-[1.5px] lg:border-t-0 xl:gap-3.5 xl:p-5">
      <div className="flex flex-col gap-3.5">
        <section className="border-base flex flex-col gap-3.5 rounded-xl bg-card p-4"><ScoutDetails onOpenChat={() => setOverlay('chat')} onOpenAi={() => setOverlay('ai')} /></section>
        <section className="border-base flex flex-col gap-2 rounded-xl bg-card p-3.5">
          <div className="flex items-center justify-between gap-2"><div className="min-w-0"><p className="type-title-md">On the way</p><p className="type-label-sm text-warm-brown">Scout is coming to you</p></div><span className={`${badge} bg-primary px-2.5 py-0.5 type-label-sm tabular-nums text-on-primary`}>6 mins</span></div>
          <div className="grid grid-cols-5 gap-1.5 pt-0.5" aria-label="Step 3 of 5"><span className="h-1.5 rounded-full bg-teal" /><span className="h-1.5 rounded-full bg-teal" /><span className="h-1.5 rounded-full bg-primary" /><span className="h-1.5 rounded-full bg-ink/15" /><span className="h-1.5 rounded-full bg-ink/15" /></div>
        </section>
        <Timeline />
        <SafetyAndReport />
      </div>
    </aside>
    </main>

    {overlay && <ContactOverlay type={overlay} onClose={() => setOverlay(null)} />}
  </div>
}

function SafetyAndReport() {
  return <div className="flex flex-col gap-3">
    <section className="flex items-start gap-2.5 rounded-lg border-base bg-cream px-3.5 py-3" aria-label="Safety tip"><Info className="mt-0.5 size-icon-md shrink-0 text-teal" aria-hidden="true" /><p className="min-w-0 flex-1 type-label-sm text-warm-brown">Keep a safe distance and keep an eye on the animal.</p></section>
    <section className="flex items-center gap-3 rounded-lg border-base bg-cream p-3" aria-label="My report">
      <span className={`${badge} size-14 bg-primary/15 text-primary`} aria-hidden="true"><PawPrint className="size-icon-xl" /></span>
      <div className="min-w-0 flex-1"><p className="type-title-md">Limping · Dog</p><p className="truncate type-label-sm text-warm-brown">Near Pali Hill Bakery, Bandra West</p></div>
      <Link to="/report" className="shrink-0 type-label-sm text-ink underline focus-ring">View details</Link>
    </section>
  </div>
}
