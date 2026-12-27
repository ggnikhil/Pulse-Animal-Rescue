import { BadgeCheck, Camera, Search } from 'lucide-react'

// Yahan koi border ya shadow nahi hai
const Hero = () => (
  <section className="grid gap-4 lg:grid-cols-12 lg:items-center lg:gap-8">
    <div className="flex gap-2 lg:hidden">
      <Badges />
    </div>

    <img
      src="https://lh3.googleusercontent.com/rd-aida/ALJJyrBf-wyCD1XXd1OF0DwH_RV--WSGxTaZ_UAZ5VVcKO1xAhZdwwvD3KJza9Ih3PiZJ00u_jvf7M69xglC3IldIGTnS0DJ5OpoFJf0k7m_haX-XUuKp4mQL3-uCw39V5a7sWcie4o2B3u2ARxHMfX1jIWFP0WOhTqHnpm9mqK5Boe1IDwM_9BMz7OSqWqdUOn5zykSebjUnV5BcXQtbG1ZlfAEtihOHZa5Y4M5pDNZHzS7ULIFmPUGIDiFN-T8jRZzAqzwSHqtWLUalEjU8FSPbIuzpiyPxVx_p9sU2Tmb-EibdxgQl1c2gnTuXnsrDceboy0eolnPj84bEgRN3Ss_cdPAKMGb_sDUUhTz5FXTPti954Qi1Hbnncw8HHdnu2AnV0CD3XtAFHhDmHpO3XBp0qhvKg9wGXQTpVxpUTco6m5xiYkn5NH62CBKHOvSZ1sIhGjY_Ov_FIU4yBR7kcyebYFUzoWK8FjKJ9uFqJC-5UrvNW0NBapJogg42pHaEskO_7WyE-tArxYwxTL1a8ul_jcdqlh7_p5bIYR85PrvaXv6goOQskip4FAbA81NbVG7C4xvK1L1ttD3mZW8IobvvzkKQCKDAMTmHRVXddE7mq3_yAljO6hxwmnOC1A-RWfi5yNDNdI9MFMlEb1-zzbCdrMste77LPQQZz7iMrGhoB-rAmeZDNYYnPMVhTfOk0abmkCOwXqBByRli6PNmfzdBIGAKuW0BJGl3rKegGYc_BA87ZpUDjBaya352PtsiVIxMuW_MR89sHVGlYTuMq4ZoYfez4bW52HnPhDvZbRdmMAen0dtVDrXP5mu7jetqlIj9_wtFmQl8chxeznMf8iXPA0QSPQtRWlJWVG4z9cmHuj2qATmcIykhChApldoJwcylGIKq7i-os1EZ9Jq6AQ42-z3i3gzq6Py4ybdSHHRijGR6cokN49w1OPC4ZXnYLdSPQvuuK7HfID1sj0krvEQx2KshWCRP-LjpsMGQ4Tn8DXrXxCU0YmypQQpJzN1I0OkyMZwKOo7BdOuugormg6mWnuwJoWeQ9BBVfebAWVvYUcjRMMDCOzEoZpaivKGx7bYgXRfwm5IMfDhX_8fSxUxoCdNnQJ7hOTCMse6VDx9Swu5rBRmJecUN9bIr2apU2DcZB80CgI2CtZ59Ux4fugjwtAhQaR394Ba4wLJ83ZUa_6Gs8kWIMJXW2eHKVb5U_vfJFlT9zAJfLcGNUhp1aODSxnSWFAvMdIp1raMyBoy2uEMRLhODqn5K9WQoNE00QFUbMTOP0U_x5A-BmvHu8Ltv3H60WKQ0NmVVsZQp6stnI4tJNuUfgG4Ee0dza53HDqRh5k7EqXdK6glWtPS-eKZF2VFxrk-0-aCi_5btnUBQyawd8UumVvhF0NJhUIY82az-NIlboWnURsBJW7ZvqjesS76nkGZELgWLjgp1tmr3hFRXkTh7qZN2JKb-ZUBqeg0gkoOAHZ6myO8kXsnV6sgUEkR42t7WS9HSoiFmJbIj3DOy_ZU-ExAm-34NHHhySFKuhfQhwoQiY7GmdlI_dBLuYiCkP1G_lctQ2RzPAYcCRo74L-9EyhwaGBXbhn4Dn7iWqV9nL7JPi1nWRZ_x7TVD_ksjjBZmx5Ki-mNl_ghq5G38UX4b_qTP4QfnJActlgmrbVaJsA4nPIBqUGX3Es5DPRogJv6MnxfiEs1iM-8UjZ1suvfLA1v3ZBs1XzVZ3vy05itnJIl3TZG-853vuQIqQjlMQRBCmzLKX_remwClSuRZr_nEsGeGzG7wcsP=s512"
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
        <button type="button" className="btn min-h-button-primary bg-primary text-on-primary">
          <Camera className="size-icon-md" aria-hidden="true" /> Report Animal
        </button>
        <button type="button" className="btn min-h-button-primary">
          <Search className="size-icon-md" aria-hidden="true" /> Report Missing
        </button>
      </div>
    </div>
  </section>
)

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
