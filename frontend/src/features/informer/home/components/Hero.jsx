import { BadgeCheck, Camera, Search } from 'lucide-react'
import { useNavigate } from 'react-router'

const HERO_IMG = 'YAHAN_APNA_IMAGE_URL_PASTE_KARO'

const Hero = () => {
  const navigate = useNavigate()

  return (
    <section className="grid gap-4 lg:grid-cols-12 lg:items-center lg:gap-8">
      <div className="flex gap-2 lg:hidden">
        <Badges />
      </div>

      <img
        src={HERO_IMG}
        alt="Pulse Scout caring for an injured puppy and kitten"
        className="h-48 w-full rounded-xl object-cover lg:order-2 lg:col-span-5 lg:h-80"
      />

      <div className="flex flex-col gap-4 lg:col-span-7 lg:gap-6">
        <div className="hidden gap-2 lg:flex">
          <Badges />
        </div>
        <h1 className="type-headline-hero-mobile text-balance text-ink md:type-headline-hero">
          SPOT AN INJURED ANIMAL? GET HELP IN SECONDS.
        </h1>
        <p className="type-body-md max-w-text text-warm-brown lg:type-body-lg">
          Snap a photo, drop your pin, and alert verified NGOs nearby, so a trained Scout reaches the animal fast.
        </p>
        <div className="flex flex-col gap-3 md:flex-row">
          <button
            onClick={() => navigate('/report')}
            type="button"
            className="btn min-h-button-primary bg-primary text-on-primary"
          >
            <Camera className="size-icon-md" aria-hidden="true" /> Report Animal
          </button>
          <button type="button" className="btn min-h-button-primary">
            <Search className="size-icon-md" aria-hidden="true" /> Report Missing
          </button>
        </div>
      </div>
    </section>
  )
}

const Badges = () => (
  <>
    <span className="badge bg-card">
      <span className="size-2 rounded-full bg-primary" /> 24/7 Emergency Rescue
    </span>
    <span className="badge bg-teal text-on-teal">
      <BadgeCheck className="size-icon-xs" aria-hidden="true" /> Verified NGOs
    </span>
  </>
)

export default Hero