import { NavLink } from 'react-router'
import { HeartHandshake } from 'lucide-react'
import '../styles/NgoNavbar.scss'

const NgoNavbar = () => {
    return (
        <header className="ngo-topbar">
            <div className="ngo-brand-group">
                <NavLink className="ngo-brand" to="/ngo" aria-label="Pulse NGO home">
                    <span className="ngo-brand-mark" aria-hidden="true"><HeartHandshake size={18} /></span>
                    <span>Pulse NGO</span>
                </NavLink>
                <span className="ngo-organization">Paws Care · Mumbai</span>
            </div>
            <div className="ngo-profile">
                <span className="ngo-avatar" aria-hidden="true">PS</span>
                <span>Priya S.</span>
            </div>
        </header>
    )
}

export default NgoNavbar
