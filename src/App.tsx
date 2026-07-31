import './i18n'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import AIWorkflow from './components/AIWorkflow'
import Projects from './components/Projects'
import Footer from './components/Footer'
import { useTheme } from './hooks/useTheme'

function App() {
  // Inicializa o tema no root (aplica data-theme no <html>)
  useTheme()

  return (
    <div className="relative min-h-screen">
      {/* Animated background orbs */}
      <div className="bg-orb bg-orb-1" aria-hidden="true" />
      <div className="bg-orb bg-orb-2" aria-hidden="true" />
      <div className="bg-orb bg-orb-3" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <AIWorkflow />
          <Projects />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
