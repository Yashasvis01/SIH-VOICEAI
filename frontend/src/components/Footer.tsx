import { Link } from 'react-router-dom'
import { ShieldAlert } from 'lucide-react'
import { VoxShieldLogo } from './VoxShieldLogo'
import { PROJECT_META } from '../data/siteContent'

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#04070D] text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <VoxShieldLogo />
            <p className="font-mono text-xs tracking-[0.2em] text-cyan-400 uppercase">
              {PROJECT_META.tagline}
            </p>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              {PROJECT_META.finalStatement} Built as a proposed real-time cybersecurity architecture by{' '}
              <span className="text-slate-200 font-medium">{PROJECT_META.team}</span>.
            </p>
            <div className="inline-flex flex-wrap gap-2 pt-1 font-mono text-[10px] uppercase tracking-wider">
              <span className="px-2.5 py-1 rounded border border-slate-800 bg-slate-900/60 text-slate-300">
                {PROJECT_META.team}
              </span>
              <span className="px-2.5 py-1 rounded border border-slate-800 bg-slate-900/60 text-slate-300">
                {PROJECT_META.department}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Contact:{' '}
              <span className="text-slate-200">{PROJECT_META.contactName}</span> ·{' '}
              <a
                href={`mailto:${PROJECT_META.contactEmail}`}
                className="text-cyan-400 hover:text-cyan-300 underline underline-offset-4 transition-colors"
              >
                {PROJECT_META.contactEmail}
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-200 mb-4">
              Product
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-cyan-300 transition-colors">Home</Link></li>
              <li><Link to="/platform" className="hover:text-cyan-300 transition-colors">Platform Dashboard</Link></li>
              <li><Link to="/demo" className="hover:text-cyan-300 transition-colors">Interactive Demo</Link></li>
              <li><Link to="/applications" className="hover:text-cyan-300 transition-colors">Applications</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-200 mb-4">
              Architecture
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/how-it-works" className="hover:text-cyan-300 transition-colors">How It Works</Link></li>
              <li><Link to="/technology" className="hover:text-cyan-300 transition-colors">Technology Stack</Link></li>
              <li><Link to="/research" className="hover:text-cyan-300 transition-colors">Research & Metrics</Link></li>
              <li><Link to="/security" className="hover:text-cyan-300 transition-colors">Security & Privacy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-200 mb-4">
              Project
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/team" className="hover:text-cyan-300 transition-colors">Team Alphax</Link></li>
              <li><Link to="/engineering" className="hover:text-cyan-300 transition-colors">Engineering Insights</Link></li>
              <li><Link to="/contact" className="hover:text-cyan-300 transition-colors">Contact & Feedback</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div className="flex items-start gap-2.5 max-w-2xl text-slate-500">
            <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400/80 mt-0.5" />
            <p>
              Transparency Notice: AI model inference is not connected in this web build. Dashboard metrics and
              demo scenarios are clearly labelled illustrative sample data — never real predictions or measured accuracy.
            </p>
          </div>
          <p className="text-slate-500 font-mono text-[11px] shrink-0">
            © {new Date().getFullYear()} {PROJECT_META.name} · {PROJECT_META.team}
          </p>
        </div>
      </div>
    </footer>
  )
}
