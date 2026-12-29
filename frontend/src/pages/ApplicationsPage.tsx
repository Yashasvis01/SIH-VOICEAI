import { Link } from 'react-router-dom'
import { AlertCircle, ArrowRight } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { DecisionBadge } from '../components/StatusBadge'
import { Reveal } from '../components/Reveal'
import { APPLICATION_SCENARIOS } from '../data/siteContent'

export function ApplicationsPage() {
  return (
    <div className="min-h-screen bg-[#05080F] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          index="011"
          tag="Real-World Scenarios"
          title="Applications Across High-Trust Channels."
          description="Practical scenarios illustrating how multi-signal voice verification supports human judgment before irreversible actions occur."
        />

        <div className="rounded-xl border border-slate-700/80 bg-slate-900/60 p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-300">
          <AlertCircle className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
          <p>
            <strong className="text-white">Deployment Status Note:</strong> VoxShield AI is a proposed cybersecurity architecture and prototype developed by Team Alphax. It is <strong>not</strong> currently integrated with commercial banking, UPI, telecom, or government infrastructure.
          </p>
        </div>

        <div className="space-y-6">
          {APPLICATION_SCENARIOS.map((app, i) => (
            <Reveal key={app.id} delay={i * 0.04}>
              <article className="glass-panel frame-corners rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-800/80">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
                      {app.sector}
                    </span>
                    <h2 className="font-display text-2xl font-bold text-white mt-1">{app.title}</h2>
                  </div>
                  <DecisionBadge decision={app.recommendedAction} size="lg" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                  <div className="rounded-xl bg-slate-950/60 border border-slate-800/80 p-4">
                    <h3 className="font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-2">
                      The Problem
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{app.problem}</p>
                  </div>
                  <div className="rounded-xl bg-slate-950/60 border border-slate-800/80 p-4">
                    <h3 className="font-mono text-[10px] uppercase tracking-widest text-rose-400 mb-2">
                      Possible Attack Scenario
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{app.attackScenario}</p>
                  </div>
                  <div className="rounded-xl bg-slate-950/60 border border-slate-800/80 p-4">
                    <h3 className="font-mono text-[10px] uppercase tracking-widest text-cyan-400 mb-2">
                      How VoxShield AI Can Help
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{app.howVoxShieldHelps}</p>
                  </div>
                  <div className="rounded-xl bg-slate-950/60 border border-slate-800/80 p-4">
                    <h3 className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 mb-2">
                      Recommended Action
                    </h3>
                    <p className="text-xs text-slate-200 leading-relaxed font-medium">{app.actionExplanation}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="glass-panel rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-xl font-bold text-white">Explore an interactive scenario walkthrough</h3>
            <p className="text-sm text-slate-400 mt-1">
              Test how each sector translates signal uncertainty into clear policy decisions in our Demo console.
            </p>
          </div>
          <Link to="/demo" className="btn-chamfer px-6 py-3 text-xs shrink-0">
            Launch Demo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
