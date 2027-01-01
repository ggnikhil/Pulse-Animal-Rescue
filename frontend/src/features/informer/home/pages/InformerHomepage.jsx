import Navbar from '../../informerLayout/components/Navbar'
import NavigationBar from '../../informerLayout/components/NavigationBar'
import Hero from '../components/Hero'
import ActiveRescue from '../components/ActiveRescue'
import HowItWorks from '../components/HowItWorks'
import Donate from '../components/Donate'
import Roles from '../components/Roles'
import Features from '../components/Features'
import Help from '../components/Help'
import Footer from '../components/Footer'

const InformerHomepage = () => {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <main
        id="top"
        className="mx-auto flex max-w-page flex-col gap-12 px-4 pt-4 pb-28 lg:gap-16 lg:px-6 lg:py-12"
      >
        <Hero />
        <ActiveRescue />
        <HowItWorks />
        <Donate />
        <Roles />
        <Features />
        <Help />
        <Footer />
      </main>

      <NavigationBar />
    </div>
  )
}

export default InformerHomepage
