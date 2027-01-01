import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, Eye, EyeOff, LocateFixed } from 'lucide-react'
import AuthAnimals from '../../../shared/components/AuthAnimals'
import '../styles/RegisterNgo.scss'

const inputClass =
  'border-base focus-ring min-h-input w-full rounded-md bg-surface px-4 type-body-md text-ink'

const backClass =
  'border-base focus-ring inline-flex size-tap cursor-pointer items-center justify-center rounded-full bg-card text-ink shadow-button'


const PhoneInput = ({ label, name, value, onChange }) => (
  <div className="flex flex-col gap-1">
    <label htmlFor={name} className="type-label-md">{label}</label>
    <div className="border-base flex min-h-input overflow-hidden rounded-md bg-surface focus-within:ring-2 focus-within:ring-ink">
      <span className="flex items-center border-r border-ink px-4 type-label-md">+91</span>
      <input
        id={name}
        name={name}
        type="tel"
        inputMode="numeric"
        pattern="[0-9]{10}"
        maxLength={10}
        title="10 digit ka number daalo"
        required
        value={value}
        onChange={onChange}
        className="w-full bg-transparent px-4 type-body-md text-ink outline-none"
      />
    </div>
  </div>
)

const RegisterNgo = () => {
  const [step, setStep] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [locationError, setLocationError] = useState('')
  const [form, setForm] = useState({
    ownerName: '',
    ownerPhone: '',
    email: '',
    password: '',
    ngoName: '',
    registrationNo: '',
    contact: '',
    address: '',
    lat: '',
    lon: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const getLocation = () => {
    setLocationError('')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setForm((old) => ({
          ...old,
          lat: coords.latitude.toFixed(6),
          lon: coords.longitude.toFixed(6),
        }))
      },
      () => setLocationError('Location nahi mili. Permission allow karke dobara try karo.')
    )
  }

  // Step 1 ke fields sahi hon tabhi ye chalta hai
  const handleSubmit = (e) => {
    e.preventDefault()

    if (step === 1) {
      setShowPassword(false)
      setStep(2)
      return
    }

    if (!form.lat) {
      setLocationError('Pehle "Refresh location" dabao.')
      return
    }

    // TODO: backend banne ke baad yahan register API call karna
    console.log('Register NGO:', form.ngoName)
  }

  return (
    <main className="ngo-registration grid min-h-dvh bg-card lg:h-dvh lg:grid-cols-2 lg:grid-rows-1">
      
      
      <AuthAnimals showPassword={showPassword} />

      <div className="flex flex-col overflow-y-auto px-4 py-4 md:px-12">
        <div className="mx-auto my-auto flex w-full max-w-xl flex-col gap-3">
          <header className="flex items-center justify-between">
            {step === 1 ? (
              <Link to="/registerinfo" aria-label="Back to account type" className={backClass}>
                <ArrowLeft className="size-icon-lg" aria-hidden="true" />
              </Link>
            ) : (
              <button type="button" onClick={() => setStep(1)} aria-label="Back to step 1" className={backClass}>
                <ArrowLeft className="size-icon-lg" aria-hidden="true" />
              </button>
            )}
            <Link to="/" className="focus-ring flex min-h-tap items-center gap-2">
              <img src="/logo.svg" alt="" className="size-avatar-md" />
              <span className="type-headline-subheading">PULSE</span>
            </Link>
          </header>

          <h1 className="type-headline-section-mobile">REGISTER YOUR NGO</h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            {step === 1 ? (
              <>
                <label className="flex flex-col gap-1 type-label-md">
                  Owner name
                  <input name="ownerName" required autoComplete="name" value={form.ownerName} onChange={handleChange} className={inputClass} />
                </label>

                <PhoneInput label="Owner phone" name="ownerPhone" value={form.ownerPhone} onChange={handleChange} />

                <label className="flex flex-col gap-1 type-label-md">
                  Email
                  <input name="email" type="email" required autoComplete="email" value={form.email} onChange={handleChange} className={inputClass} />
                </label>

                <div className="flex flex-col gap-1">
                  <label htmlFor="password" className="type-label-md">Password</label>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="new-password"
                      value={form.password}
                      onChange={handleChange}
                      className={`${inputClass} pr-14`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="focus-ring absolute inset-y-0 right-0 flex min-w-tap cursor-pointer items-center justify-center rounded-md"
                    >
                      {showPassword ? (
                        <EyeOff className="size-icon-md" aria-hidden="true" />
                      ) : (
                        <Eye className="size-icon-md" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <label className="flex flex-col gap-1 type-label-md">
                  NGO name
                  <input name="ngoName" required value={form.ngoName} onChange={handleChange} className={inputClass} />
                </label>

                <label className="flex flex-col gap-1 type-label-md">
                  Registration number (optional)
                  <input name="registrationNo" value={form.registrationNo} onChange={handleChange} className={inputClass} />
                </label>

                <PhoneInput label="NGO contact number" name="contact" value={form.contact} onChange={handleChange} />

                <label className="flex flex-col gap-1 type-label-md">
                  Address
                  <input name="address" required value={form.address} onChange={handleChange} className={inputClass} />
                </label>

                <div className="border-base flex flex-col gap-2 rounded-md bg-surface p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="type-label-md">NGO location</span>
                    <button type="button" onClick={getLocation} className="border-base focus-ring inline-flex min-h-tap shrink-0 cursor-pointer items-center gap-2 rounded-full bg-card px-4 type-label-sm">
                      <LocateFixed className="size-icon-sm" aria-hidden="true" />
                      Refresh location
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1 type-label-sm text-muted">
                      Latitude
                      <input readOnly value={form.lat} placeholder="--" className="border-base focus-ring min-h-input w-full rounded-md bg-card px-4 type-body-md text-ink" />
                    </label>
                    <label className="flex flex-col gap-1 type-label-sm text-muted">
                      Longitude
                      <input readOnly value={form.lon} placeholder="--" className="border-base focus-ring min-h-input w-full rounded-md bg-card px-4 type-body-md text-ink" />
                    </label>
                  </div>
                </div>
                {locationError && (
                  <p role="alert" className="type-label-sm text-error">{locationError}</p>
                )}
              </>
            )}

            <button type="submit" className="btn min-h-button-primary bg-primary text-on-primary">
              {step === 1 ? 'Next' : 'Submit for approval'}
            </button>
          </form>

          {/* Neeche step badalne ke buttons */}
          <div className="flex justify-center gap-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className={`border-base focus-ring min-h-tap cursor-pointer rounded-full px-6 type-label-md ${
                step === 1 ? 'bg-primary text-on-primary' : 'bg-card text-ink'
              }`}
            >
              Step 1
            </button>
            <button
              type="button"
              onClick={(e) => {
                // step 1 ke fields check karke hi aage jaane do
                const mainForm = e.currentTarget.parentElement.previousElementSibling
                if (step === 1) mainForm.requestSubmit()
              }}
              className={`border-base focus-ring min-h-tap cursor-pointer rounded-full px-6 type-label-md ${
                step === 2 ? 'bg-primary text-on-primary' : 'bg-card text-ink'
              }`}
            >
              Step 2
            </button>
          </div>

          <p className="text-center type-body-md text-warm-brown">
            {step === 1 ? (
              <>
                Already have an account?{' '}
                <Link to="/login" className="focus-ring inline-flex min-h-tap items-center font-semibold text-ink">
                  Login
                </Link>
              </>
            ) : (
              'We verify every NGO before it can receive reports.'
            )}
          </p>
        </div>
      </div>
    </main>
  )
}

export default RegisterNgo
