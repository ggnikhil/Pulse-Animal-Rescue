import { useState } from 'react'
import { HeartHandshake, LogOut } from 'lucide-react'
import '../styles/Settings.scss'

const initialForm = { name: 'Paws Care Foundation', phone: '+91 22 2640 8120', email: 'dispatch@pawscare.org', address: '14 Chapel Road, Bandra West, Mumbai 400050', openTime: '08:00', closeTime: '22:00' }

export default function Settings() {
  const [form, setForm] = useState(initialForm)
  const [saved, setSaved] = useState(initialForm)
  const [isOpen, setIsOpen] = useState(true)
  const [passwordOpen, setPasswordOpen] = useState(false)
  const [pin, setPin] = useState({ x: 50, y: 48 })
  const [toast, setToast] = useState('')
  const dirty = JSON.stringify(form) !== JSON.stringify(saved)

  function updateField(event) { setForm((value) => ({ ...value, [event.target.name]: event.target.value })) }
  function showToast(message) { setToast(message); window.setTimeout(() => setToast(''), 2600) }
  function saveChanges(event) { event.preventDefault(); setSaved(form); showToast('Settings saved') }
  function movePin(event) {
    const bounds = event.currentTarget.getBoundingClientRect()
    setPin({ x: Math.max(6, Math.min(94, ((event.clientX - bounds.left) / bounds.width) * 100)), y: Math.max(14, Math.min(88, ((event.clientY - bounds.top) / bounds.height) * 100)) })
  }

  return (
    <section className="ngo-settings ngo-page" aria-labelledby="settings-title">
      <h1 className="ngo-page-title" id="settings-title">Settings</h1>
      <div className="settings-content">
        <form className="settings-form" onSubmit={saveChanges}>
          <section className="settings-card" aria-labelledby="profile-heading"><h2 id="profile-heading">NGO profile</h2><label>Name<input name="name" value={form.name} onChange={updateField} /></label><div className="settings-two-col"><label>Phone<input name="phone" type="tel" value={form.phone} onChange={updateField} /></label><label>Email<input name="email" type="email" value={form.email} onChange={updateField} /></label></div><label>Address<textarea name="address" rows="2" value={form.address} onChange={updateField} /></label></section>
          <section className="settings-card" aria-labelledby="location-heading"><div className="settings-section-head"><h2 id="location-heading">Location</h2><span className="ngo-tabular">19.0596° N, 72.8295° E</span></div><button type="button" className="settings-map" onClick={movePin} aria-label="Click to move the NGO location pin"><span className="settings-map-road road-one" /><span className="settings-map-road road-two" /><span className="settings-map-road road-three" /><span className="settings-map-pin" style={{ left: `${pin.x}%`, top: `${pin.y}%` }}><HeartHandshake size={17} /></span></button><p>Click the map to update your clinic location.</p></section>
          <section className="settings-card" aria-labelledby="availability-heading"><div className="settings-section-head"><div><h2 id="availability-heading">Availability</h2><p>Shown to people searching for a nearby NGO.</p></div><div className="settings-open"><span className={isOpen ? 'is-open' : ''}>{isOpen ? 'Open' : 'Closed'}</span><button type="button" role="switch" aria-checked={isOpen} aria-label="Toggle NGO availability" className={`settings-switch${isOpen ? ' is-on' : ''}`} onClick={() => setIsOpen((value) => !value)}><span /></button></div></div><div className="settings-two-col"><label>Opening time<input name="openTime" type="time" value={form.openTime} onChange={updateField} /></label><label>Closing time<input name="closeTime" type="time" value={form.closeTime} onChange={updateField} /></label></div></section>
          <div className="settings-save-row"><button type="submit" disabled={!dirty}>Save changes</button></div>
        </form>
        <section className="settings-card settings-account" aria-labelledby="account-heading"><h2 id="account-heading">Account</h2><div className="settings-account-row"><div><strong>Password</strong><p>Update the password for Priya S. (dispatch@pawscare.org).</p></div><button type="button" onClick={() => setPasswordOpen((value) => !value)}>Change password</button></div>{passwordOpen && <div className="settings-password"><label>Current password<input type="password" /></label><label>New password<input type="password" /></label><div><button type="button" onClick={() => setPasswordOpen(false)}>Cancel</button><button type="button" className="settings-primary" onClick={() => { setPasswordOpen(false); showToast('Password updated') }}>Update password</button></div></div>}<div className="settings-account-row settings-session"><div><strong>Session</strong><p>Sign out of the Pulse NGO portal on this browser.</p></div><button type="button" className="settings-logout" onClick={() => showToast('Logged out of Pulse NGO')}><LogOut size={17} />Log out</button></div></section>
      </div>
      {toast && <div className="settings-toast" role="status">{toast}</div>}
    </section>
  )
}
