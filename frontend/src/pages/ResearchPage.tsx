import { BookOpen, ExternalLink, FlaskConical, ShieldAlert } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import { EVALUATION_METRICS, RESEARCH_REFERENCES } from '../data/siteContent'

export function ResearchPage() {
  return (
    <div className="min-h-screen bg-[#05080F] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <SectionHeader
          index="012"
          tag="Research & Performance"
          title="Grounded in Peer-Reviewed Standards."
          description="VoxShield AI aligns its planned evaluation methodology with established anti-spoofing benchmarks and government threat advisories — without inventing accuracy claims."
        />

        {/* Scientific Credibility Note */}
        <div className="rounded-xl border border-amber-500/35 bg-amber-500/8 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-100/90">
          <ShieldAlert className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
          <p>
            <strong className="text-amber-300">No Fabricated Benchmarks:</strong> Model training and formal cross-corpus benchmarking have not yet been executed in this repository. All metric slots below honestly display <em>Proposed</em> or <em>Not yet measured</em> until verified experimental logs exist.
          </p>
        </div>

        {/* Evaluation Dashboard (Honest empty/pending slots) */}
        <section className="space-y-6">
          <div className="flex items-center gap-2.5">
            <FlaskConical className="h-5 w-5 text-cyan-400" />
            <h2 className="font-display text-2xl font-bold text-white">Proposed Evaluation Methodology</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {EVALUATION_METRICS.map((metric, i) => (
              <Reveal key={metric.code} delay={i * 0.04}>
                <div className="glass-panel rounded-xl p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-sm font-bold text-cyan-400">{metric.code}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border ${
                          metric.statusLabel === 'Proposed Metric'
                            ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                            : metric.statusLabel === 'Pending Testing'
                              ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                              : 'bg-violet-500/10 text-violet-300 border-violet-500/30'
                        }`}
                      >
                        {metric.statusLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-white">{metric.name}</h3>
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed">{metric.definition}</p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-500">{metric.direction}</span>
                    <span className="text-slate-300">{metric.measuredValue}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Robustness Dimensions */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-white mb-4">
              Planned Stress-Test & Robustness Matrix
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300">
              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-1.5">
                <p className="font-mono uppercase text-cyan-400">Unseen TTS / VC Attacks</p>
                <p className="text-slate-400 leading-relaxed">
                  Hold out entire neural vocoders and voice-conversion architectures during training to evaluate real-world generalization beyond memorized artifacts.
                </p>
              </div>
              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-1.5">
                <p className="font-mono uppercase text-cyan-400">Noise & Channel Variation</p>
                <p className="text-slate-400 leading-relaxed">
                  Benchmark across narrowband telephony (8 kHz), Opus/VoIP compression, reverberation, and street/café background noise.
                </p>
              </div>
              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-1.5">
                <p className="font-mono uppercase text-cyan-400">Multilingual & Accent Equity</p>
                <p className="text-slate-400 leading-relaxed">
                  Monitor False Rejection Rate disparities across Indian English and regional languages to avoid penalizing legitimate speakers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Attributed References */}
        <section className="space-y-6">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-cyan-400" />
            <h2 className="font-display text-2xl font-bold text-white">Attributed Research & Advisory Sources</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {RESEARCH_REFERENCES.map((ref) => (
              <a
                key={ref.title}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover rounded-xl p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300">
                      {ref.category}
                    </span>
                    <ExternalLink className="h-4 w-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white group-hover:text-cyan-200 transition-colors">
                    {ref.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-400 mt-1">{ref.organization}</p>
                  <p className="mt-3 text-xs text-slate-300 leading-relaxed">{ref.summary}</p>
                </div>
                <p className="mt-4 text-[11px] font-mono text-cyan-400/90 truncate">{ref.url}</p>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
