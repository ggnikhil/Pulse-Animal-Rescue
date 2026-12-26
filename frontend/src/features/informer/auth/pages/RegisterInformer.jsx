import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react'
import AuthAnimals from '../../../shared/components/AuthAnimals'

const inputClass =
  'border-base focus-ring min-h-input w-full rounded-md bg-surface px-4 type-body-md text-ink'

const RegisterInformer = () => {
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)

  // ek hi function se saare inputs update
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: backend banne ke baad yahan register API call karna
    console.log('Register:', form.email)
  }

  return (
    <main className="grid min-h-dvh bg-card lg:grid-cols-2">
      {/* Animals: sirf laptop pe (1024px se upar) */}
      
      <AuthAnimals showPassword={showPassword} />

      <div className="flex items-center justify-center px-4 py-6 md:p-12">
        <div className="flex w-full max-w-form flex-col gap-4">
          <header className="flex items-center justify-between">
            <Link
              to="/registerinfo"
              aria-label="Back to account type"
              className="border-base focus-ring inline-flex size-tap items-center justify-center rounded-full bg-card text-ink shadow-button"
            >
              <ArrowLeft className="size-icon-lg" aria-hidden="true" />
            </Link>
            <Link to="/" className="focus-ring flex min-h-tap items-center gap-2">
              <img src="/logo.svg" alt="" className="size-avatar-md" />
              <span className="type-headline-subheading">PULSE</span>
            </Link>
          </header>

          <div className="flex flex-col gap-1">
            <h1 className="type-headline-section-mobile md:type-headline-section">
              CREATE ACCOUNT
            </h1>
            <p className="type-body-md text-warm-brown">
              Report an injured animal in minutes.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <label className="flex flex-col gap-1 type-label-md">
              Full name
              <input
                name="name"
                type="text"
                required
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
              />
            </label>

            <div className="flex flex-col gap-1">
              <label htmlFor="phone" className="type-label-md">Phone number</label>
              <div className="border-base flex min-h-input overflow-hidden rounded-md bg-surface focus-within:ring-2 focus-within:ring-ink">
                <span className="flex items-center border-r border-ink px-4 type-label-md">+91</span>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  title="10 digit ka number daalo"
                  required
                  autoComplete="tel-national"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full bg-transparent px-4 type-body-md text-ink outline-none"
                />
              </div>
            </div>

            <label className="flex flex-col gap-1 type-label-md">
              Email
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                className={inputClass}
              />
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

            <button type="submit" className="btn mt-2 min-h-button-primary bg-primary text-on-primary">
              Register
            </button>
          </form>

          <p className="text-center type-body-md text-warm-brown">
            Already have an account?{' '}
            <Link to="/login" className="focus-ring inline-flex min-h-tap items-center font-semibold text-ink">
              Login
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}

export default RegisterInformer