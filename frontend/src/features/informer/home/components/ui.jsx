export const Heading = ({ children }) => (
  <h2 className="type-headline-section-mobile text-ink md:type-headline-section">{children}</h2>
)

export const IconDot = ({ Icon, color }) => (
  <span className={`border-base flex size-avatar-lg shrink-0 items-center justify-center rounded-full ${color}`}>
    <Icon className="size-icon-md" aria-hidden="true" />
  </span>
)

export const Point = ({ Icon, color, title, text }) => (
  <li className="flex items-start gap-2">
    <Icon className={`size-icon-md shrink-0 ${color}`} aria-hidden="true" />
    <p className="type-body-md"><strong className="font-semibold">{title}:</strong> {text}</p>
  </li>
)
