import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import {
  Bell,
  Camera,
  ChevronRight,
  Hospital,
  House,
  Menu,
  MessageSquareText,
  PawPrint,
  X,
} from 'lucide-react'

const mainLinks = [
  { label: 'Home', href: '#top', Icon: House },
  { label: 'Report', href: '#reporting-tools', Icon: Camera },
  { label: 'NGO', href: '#ngos', Icon: Hospital },
  { label: 'Chat', href: '#chat-ai', Icon: MessageSquareText },
]

const menuLinks = [
  { label: 'What is Pulse', href: '#how-it-works' },
  { label: 'How Donations Work', href: '#donate' },
  { label: 'Informers, NGOs & Scouts', href: '#ngos' },
  { label: 'SOS First-Aid Guide', href: '#first-aid' },
  { label: 'Scout Chat & Smart AI', href: '#chat-ai' },
]

const iconButton =
  'border-base focus-ring relative inline-flex size-10 lg:size-tap cursor-pointer items-center justify-center rounded-full text-ink shadow-button transition-all duration-100 active:-translate-x-0.5 active:translate-y-0.5 active:shadow-button-active'

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const { hash } = useLocation()
  const activeHash = hash || '#top'

  // Escape dabane par menu band
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const goTop = () => {
    setOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header className="sticky top-0 z-header border-b border-ink bg-surface">
      <div className="grid w-full grid-cols-2 items-center gap-2 px-5 py-1.5 lg:grid-cols-[1fr_auto_1fr] lg:px-11 lg:py-2">
        {/* Logo */}
        <Link
          to="/"
          onClick={goTop}
          className="focus-ring flex min-h-10 lg:min-h-tap items-center gap-2 justify-self-start rounded-full pr-2"
        >
          <span className="border-base flex size-9 lg:size-avatar-md items-center justify-center rounded-full bg-primary text-on-primary">
            <PawPrint className="size-4 lg:size-icon-md" aria-hidden="true" />
          </span>
          <span className="type-headline-subheading text-ink">PULSE</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-2 lg:flex">
          {mainLinks.map(({ label, href, Icon }) => {
            const isActive = activeHash === href

            return (
              <a
                key={href}
                href={href}
                aria-current={isActive ? 'location' : undefined}
                className={`focus-ring inline-flex min-h-tap items-center gap-2 rounded-full px-5 type-label-md text-ink transition-colors duration-200 ${
                  isActive ? 'bg-primary/15' : 'hover:bg-primary/10'
                }`}
              >
                <Icon
                  className={`size-icon-md ${isActive ? 'text-primary' : ''}`}
                  aria-hidden="true"
                />
                {label}
              </a>
            )
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 lg:gap-3 justify-self-end">
          <button
            type="button"
            aria-label="Notifications"
            className={`${iconButton} bg-card`}
          >
            <Bell className="size-5 lg:size-icon-lg" aria-hidden="true" />
            <span className="border-base absolute top-1.5 right-1.5 size-dot rounded-full bg-primary" />
          </button>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`${iconButton} ${open ? 'bg-primary' : 'bg-card'}`}
          >
            {open ? (
              <X className="size-5 lg:size-icon-lg" aria-hidden="true" />
            ) : (
              <Menu className="size-5 lg:size-icon-lg" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Menu */}
      {open && (
        <nav
          aria-label="Menu"
          className="max-h-[calc(100dvh-8rem)] overflow-y-auto border-t border-ink bg-card px-4 py-4 lg:absolute lg:top-full lg:right-4 lg:w-full lg:max-w-form lg:rounded-md lg:border"
        >
          <ul className="flex flex-col gap-1">
            {menuLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="focus-ring flex min-h-tap items-center justify-between rounded-md px-2 type-label-md text-ink hover:bg-primary/10"
                >
                  {label}
                  <ChevronRight
                    className="size-icon-md text-muted"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>

          <Link
            to="/login"
            onClick={() => setOpen(false)}
            className="btn mt-2 flex min-h-tap w-full bg-primary text-on-primary"
          >
            Login / Register
          </Link>
        </nav>
      )}
    </header>
  )
}

export default Navbar