import Navbar from './components/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Teaser from './sections/Teaser.jsx'
import WhatsInside from './sections/WhatsInside.jsx'
import PortfolioStream from './sections/PortfolioStream.jsx'
import ContactThankYou from './sections/ContactThankYou.jsx'

function App() {
  return (
    <div className="min-h-screen bg-portfolio-bg text-slate-50 font-sans">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <About />
        <Teaser />
        <WhatsInside />
        <PortfolioStream />
        <ContactThankYou />
      </main>
    </div>
  )
}

export default App
