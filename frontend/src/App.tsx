import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { PlatformPage } from './pages/PlatformPage'
import { DemoPage } from './pages/DemoPage'
import { HowItWorksPage } from './pages/HowItWorksPage'
import { TechnologyPage } from './pages/TechnologyPage'
import { ApplicationsPage } from './pages/ApplicationsPage'
import { ResearchPage } from './pages/ResearchPage'
import { SecurityPage } from './pages/SecurityPage'
import { TeamPage } from './pages/TeamPage'
import { EngineeringPage } from './pages/EngineeringPage'
import { ContactPage } from './pages/ContactPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-cyan-400 mb-3">Error 404</p>
      <h1 className="font-display text-4xl font-bold text-white">Page Not Found</h1>
      <p className="mt-3 text-sm text-slate-400 max-w-md">
        The route you requested does not exist on VoxShield AI.
      </p>
      <Link to="/" className="btn-chamfer mt-7 px-6 py-3 text-xs">
        Return Home
      </Link>
    </div>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#05080F] text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded focus:bg-cyan-400 focus:text-slate-950 focus:font-semibold"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/platform" element={<PlatformPage />} />
            <Route path="/demo" element={<DemoPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/technology" element={<TechnologyPage />} />
            <Route path="/applications" element={<ApplicationsPage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/engineering" element={<EngineeringPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
