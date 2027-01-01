import { NavLink, Outlet } from 'react-router'
import {
  ClipboardList,
  HeartHandshake,
  History,
  Home,
  MoveRight,
  Settings,
  UsersRound,
} from 'lucide-react'

import '../styles/NgoLayout.scss'
import NgoNavbar from '../components/NgoNavbar'


const modules = [
  { label: 'Home', icon: Home, to: '/ngo', end: true },
  { label: 'Rescue Reports', icon: ClipboardList, to: '/ngo/reports' },
  { label: 'Receiving', icon: MoveRight, to: '/ngo/receiving' },
  { label: 'Scouts', icon: UsersRound, to: '/ngo/scouts' },
  { label: 'History', icon: History, to: '/ngo/history' },
  { label: 'Settings', icon: Settings, to: '/ngo/settings' },
]

export default function NgoLayout() {
  return (
    <div className="ngo-shell">

      <NgoNavbar />

      <div className="ngo-body">
        <aside className="ngo-sidebar" aria-label="NGO modules">
          <nav className="ngo-module-list">
            {modules.map(({ label, icon: Icon, to, end }) => (
              <NavLink
                key={label}
                to={to}
                end={end}
                className={({ isActive }) => `ngo-module${isActive ? ' is-active' : ''}`}
              >
                <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="ngo-main">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
