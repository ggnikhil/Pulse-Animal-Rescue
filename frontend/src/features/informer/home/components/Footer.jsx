import { PawPrint } from 'lucide-react'

const Footer = () => (
  <footer className="card flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
    <div>
      <p className="type-headline-subheading flex items-center gap-2">
        <PawPrint className="size-icon-lg text-primary" aria-hidden="true" /> PULSE
      </p>
      <p className="type-body-md text-warm-brown">24/7 Dispatch Line: +91 1800 555 0194</p>
      <p className="type-body-md text-warm-brown">help@pulserescue.org</p>
    </div>
    <div className="flex flex-wrap gap-3">
      <a href="#ngos" className="btn">Verified NGOs</a>
      <a href="#first-aid" className="btn">SOS First-Aid</a>
    </div>
  </footer>
)

export default Footer
