import { Link } from 'react-router'
import { Bike, Hospital, User } from 'lucide-react'
import { Heading, IconDot } from './ui'

const roles = [
  { Icon: User, color: 'bg-primary text-on-primary', title: 'Informer (You)', text: 'Reports injured or missing animals.' },
  { Icon: Hospital, color: 'bg-mustard text-on-mustard', title: 'Verified NGO', text: 'Accepts cases and assigns Scouts.' },
  { Icon: Bike, color: 'bg-teal text-on-teal', title: 'Assigned Scout', text: 'Reaches your pin and rescues.' },
]

const Roles = () => (
  <section id="ngos" className="card grid scroll-mt-24 gap-6 rounded-xl lg:grid-cols-12 lg:items-center lg:p-8">
    <img src="/images/scout_team.jpg" alt="NGO Scout beside a pet carrier" className="border-base h-44 w-full rounded-md object-cover lg:col-span-5 lg:h-72" />
    <div className="flex flex-col gap-4 lg:col-span-7">
      <Heading>INFORMERS, NGOS & SCOUTS</Heading>
      <p className="type-body-md text-warm-brown">Verified NGOs review reports, then create and assign their own trained Scouts.</p>
      <ul className="flex flex-col gap-2">
        {roles.map(({ title, text, ...icon }) => (
          <li key={title} className="border-base flex items-center gap-3 rounded-md bg-surface p-2">
            <IconDot {...icon} />
            <p className="type-body-md"><strong className="font-semibold">{title}:</strong> {text}</p>
          </li>
        ))}
      </ul>
      <Link to="/register/ngo" className="btn bg-mustard text-on-mustard lg:self-start">Register an NGO</Link>
    </div>
  </section>
)

export default Roles
