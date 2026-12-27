import { useEffect, useState } from 'react'
import { Camera, Hospital, House, MessageSquareText } from 'lucide-react'

const links = [
  { label: 'Home', href: '#top', Icon: House },
  { label: 'Report', href: '#reporting-tools', Icon: Camera },
  { label: 'NGO', href: '#ngos', Icon: Hospital },
  { label: 'Chat', href: '#chat-ai', Icon: MessageSquareText },
]

const NavigationBar = () => {
  const [activeHash, setActiveHash] = useState(
    () => window.location.hash || '#top'
  )

  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash || '#top')
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  return (
    <nav
      aria-label="Mobile"
      className="fixed inset-x-0 bottom-0 z-bottom-nav border-t border-ink bg-card px-2 pt-0.5 pb-[max(0.125rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <ul className="mx-auto flex max-w-form items-center justify-around">
        {links.map(({ label, href, Icon }) => {
          const isActive = activeHash === href

          return (
            <li key={href}>
              <a
                href={href}
                aria-label={label}
                aria-current={isActive ? 'location' : undefined}
                className="focus-ring flex min-h-tap min-w-tap items-center justify-center rounded-full"
              >
                <span
                  className={`flex h-10 items-center rounded-full px-4 text-ink transition-colors duration-200 ${
                    isActive ? 'bg-primary/15' : ''
                  }`}
                >
                  <Icon
                    className={`size-icon-md ${isActive ? 'text-primary' : ''}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`overflow-hidden whitespace-nowrap type-label-md transition-all duration-200 ease-surface ${
                      isActive ? 'ml-2 max-w-20 opacity-100' : 'max-w-0 opacity-0'
                    }`}
                  >
                    {label}
                  </span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default NavigationBar