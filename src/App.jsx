import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Problem from './components/sections/Problem'
import Services from './components/sections/Services'
import HowItWorks from './components/sections/HowItWorks'
import Stats from './components/sections/Stats'
import ContactCTA from './components/sections/ContactCTA'

function App() {
  return (
    <div className="min-h-screen bg-aptux-darker text-white">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Services />
        <HowItWorks />
        <Stats />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
