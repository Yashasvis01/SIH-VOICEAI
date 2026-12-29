import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { VoxShieldLogo } from './VoxShieldLogo'

interface NavGroup {
  label: string
  items: { label: string; to: string; desc: string }[]
}

const ARCH_GROUP: NavGroup = {
  label: 'How It Works',
  items: [
    { label: 'How It Works', to: '/how-it-works', desc: '6-stage pipeline & system architecture' },
    { label: 'Technology Stack', to: '/technology', desc: 'Implemented vs planned stack overview' },
    { label: 'Security & Privacy', to: '/security', desc: 'Data handling, consent & AI limits' },
  ],
}

const EXPLORE_GROUP: NavGroup = {
  label: 'Research',
  items: [
    { label: 'Applications', to: '/applications', desc: 'Banking, enterprise, family & public use cases' },
    { label: 'Research & Metrics', to: '/research', desc: 'ASVspoof, FTC, FBI IC3, NIST & EER methodology' },
    { label: 'Engineering Insights', to: '/engineering', desc: 'Recruiter brief, decisions & lessons learned' },
  ],
}

const ALL_MOBILE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Platform', to: '/platform' },
  { label: 'Try Demo', to: '/demo' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Applications', to: '/applications' },
  { label: 'Technology', to: '/technology' },
  { label: 'Research', to: '/research' },
  { label: 'Security & Privacy', to: '/security' },
  { label: 'Team Alphax', to: '/team' },
  { label: 'Engineering Insights', to: '/engineering' },
  { label: 'Contact & Feedback', to: '/contact' },
]

function DropdownMenu({
  group,
  openKey,
  setOpenKey,
}: {
  group: NavGroup
  openKey: string | null
  setOpenKey: (key: string | null) => void
}) {
  const isOpen = openKey === group.label
  const { pathname } = useLocation()
  const isActive = group.items.some((item) => item.to === pathname)

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpenKey(group.label)}
      onMouseLeave={() => setOpenKey(null)}
    >
      <button
        type="button"
        onClick={() => setOpenKey(isOpen ? null : group.label)}
        aria-expanded={isOpen}
        className={`inline-flex items-center gap-1 px-2.5 py-2 text-[12px] font-medium uppercase tracking-[0.08em] transition-colors ${
          isActive || isOpen ? 'text-cyan-300' : 'text-slate-300 hover:text-white'
        }`}
      >
        {group.label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.16 }}
            className="absolute left-0 top-full pt-2 w-72 z-50"
          >
            <div className="glass-panel rounded-xl p-2 shadow-2xl shadow-black/60 border border-slate-700/70">
              {group.items.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpenKey(null)}
                  className={`block rounded-lg px-3 py-2.5 transition-colors ${
                    pathname === item.to
                      ? 'bg-cyan-500/12 text-cyan-200 border border-cyan-500/25'
                      : 'hover:bg-slate-800/70 text-slate-200 border border-transparent'
                  }`}
                >
                  <div className="text-xs font-semibold tracking-wide">{item.label}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">{item.desc}</div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenDropdown(null)
  }, [pathname])

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-2.5 py-2 text-[12px] font-medium uppercase tracking-[0.08em] transition-colors ${
      isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-white'
    }`

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#05080F]/90 backdrop-blur-xl border-b border-slate-800/80 shadow-lg shadow-black/40'
          : 'bg-[#05080F]/65 backdrop-blur-md border-b border-slate-800/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" aria-label="VoxShield AI Home" className="shrink-0">
          <VoxShieldLogo />
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/platform" className={navLinkClass}>
            Platform
          </NavLink>
          <DropdownMenu group={ARCH_GROUP} openKey={openDropdown} setOpenKey={setOpenDropdown} />
          <NavLink to="/applications" className={navLinkClass}>
            Applications
          </NavLink>
          <DropdownMenu group={EXPLORE_GROUP} openKey={openDropdown} setOpenKey={setOpenDropdown} />
          <NavLink to="/team" className={navLinkClass}>
            Team
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/demo"
            className="hidden sm:inline-flex btn-chamfer px-5 py-2 text-[11px] leading-none"
          >
            Try Demo
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg border border-slate-700/80 bg-slate-900/70 text-slate-200 hover:text-white hover:border-cyan-400/50 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile Navigation"
            className="lg:hidden overflow-hidden bg-[#070C17]/98 border-b border-slate-800 backdrop-blur-xl"
          >
            <div className="px-4 py-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-[80vh] overflow-y-auto">
              {ALL_MOBILE_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    pathname === item.to
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white border border-transparent'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="sm:col-span-2 pt-2">
                <Link to="/demo" className="btn-chamfer w-full py-3 text-xs">
                  Launch Interactive Demo
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
