import { useState } from 'react'
import { Link } from 'react-router'
import { Eye, EyeOff } from 'lucide-react'

const inputClass =
  'border-base focus-ring min-h-input w-full rounded-md bg-surface px-4 type-body-md text-ink'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: backend banne ke baad yahan login API call karna
    console.log('Login:', email)
  }

  return (
    <main className="grid min-h-dvh bg-card lg:grid-cols-2">
      {/* Animals: sirf laptop pe (1024px se upar) */}
      <div className="relative hidden lg:block">
        <img
          src="/visible.jpeg"
          alt="Puppy, kitten, rabbit and elephant"
          className="absolute inset-0 h-full w-full object-cover object-bottom"
        />
        <img
          src="/hide.jpeg"
          alt=""
          className={`absolute inset-0 h-full w-full object-cover object-bottom transition-opacity duration-200 ${
            showPassword ? 'opacity-0' : 'opacity-100'
          }`}
        />
      </div>

      {/* Form: right half ke beech mein */}
      <div className="flex items-center justify-center px-4 py-8 md:p-12">
        <div className="flex w-full max-w-form flex-col gap-6">
          <Link to="/" className="focus-ring flex min-h-tap w-fit items-center gap-2">
            <img src="/logo.svg" alt="" className="size-avatar-md" />
            <span className="type-headline-subheading">PULSE</span>
          </Link>

          <div className="flex flex-col gap-2">
            <h1 className="type-headline-section-mobile md:type-headline-section">
              WELCOME BACK
            </h1>
            <p className="type-body-md text-warm-brown">
              Sign in to report an animal in need or coordinate a rescue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1 type-label-md">
              Email
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </label>

            <div className="flex flex-col gap-1">
              <label htmlFor="password" className="type-label-md">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${inputClass} pr-20`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-pressed={showPassword}
                  className="focus-ring absolute inset-y-0 right-0 min-w-tap cursor-pointer rounded-md px-4 type-label-md"
                >
                  {showPassword ? <Eye className="size-icon-md" /> : <EyeOff className="size-icon-md" />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn mt-2 min-h-button-primary bg-primary text-on-primary">
              Login
            </button>
          </form>

          <p className="text-center type-body-md text-warm-brown">
            New here?{' '}
            <Link to="/registerinfo" className="focus-ring inline-flex min-h-tap items-center font-semibold text-ink">
              Register
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}

export default Login