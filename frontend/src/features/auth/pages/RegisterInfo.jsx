import { Link } from 'react-router'
import { ArrowLeft, Camera, ChevronRight, Shield } from 'lucide-react'

const roles = [
    {
        to: '/informer/register',
        title: 'I’m an Informer',
        text: 'I want to report an injured animal',
        Icon: Camera,
        color: 'bg-primary text-on-primary',
    },
    {
        to: '/ngo/register',
        title: 'We’re an NGO',
        text: 'We rescue animals and manage scouts',
        Icon: Shield,
        color: 'bg-teal text-on-teal',
    },
]

const RegisterInfo = () => {
    return (
        <main className="flex min-h-dvh flex-col bg-surface px-4 py-6 md:p-8">
            <div className="mx-auto flex w-full max-w-page flex-1 flex-col">
                <header>
                    <Link
                        to="/login"
                        aria-label="Back to login"
                        className="border-base focus-ring inline-flex size-tap items-center justify-center rounded-full bg-card text-ink shadow-button"
                    >
                        <ArrowLeft className="size-icon-lg" aria-hidden="true" />
                    </Link>
                </header>

                
                <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 py-8">
                    <div className="flex flex-col items-center gap-2 text-center">
                        <h1 className="type-headline-section-mobile md:type-headline-section text-ink">
                            WHO ARE YOU?
                        </h1>
                        <p className="type-body-md max-w-text text-warm-brown">
                            Choose how you’ll use Pulse so we can set up the right account for you.
                        </p>
                    </div>


                    <div className="flex flex-col gap-4">
                        {roles.map(({ to, title, text, Icon, color }) => (
                            <Link
                                key={to}
                                to={to}
                                className="card focus-ring flex items-center gap-4 p-6 shadow-card"
                            >
                                <span className={`border-base flex size-tap shrink-0 items-center justify-center rounded-full ${color}`}>
                                    <Icon className="size-icon-lg" aria-hidden="true" />
                                </span>
                                <span className="flex flex-1 flex-col gap-1">
                                    <span className="type-title-lg text-ink">{title}</span>
                                    <span className="type-body-md text-muted">{text}</span>
                                </span>
                                <ChevronRight className="size-icon-lg shrink-0 text-ink" aria-hidden="true" />
                            </Link>
                        ))}
                    </div>
                </section>

                <footer className="text-center">
                    <p className="type-body-md text-muted">
                        Scouts don’t register. Ask your NGO for your login.
                    </p>
                </footer>
            </div>
        </main>
    )
}


export default RegisterInfo