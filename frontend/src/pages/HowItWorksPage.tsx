import { useState } from 'react'
import {
  ArrowRight,
  Cloud,
  Cpu,
  Database,
  Layers,
  Lock,
  Server,
  ShieldCheck,
} from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { ImplementationBadge } from '../components/StatusBadge'
import { Reveal } from '../components/Reveal'
import { PIPELINE_STAGES } from '../data/siteContent'

export function HowItWorksPage() {
  const [activeIdx, setActiveIdx] = useState(0)
  const activeStage = PIPELINE_STAGES[activeIdx]

  return (
    <div className="min-h-screen bg-[#05080F] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <SectionHeader
          index="009"
          tag="Technical Architecture"
          title="How VoxShield AI Works."
          description="A transparent six-stage architecture showing how incoming voice audio progresses through preprocessing, acoustic detection, speaker consistency, risk fusion, and policy action. Implemented UI/API scaffolds are explicitly distinguished from planned ML modules."
        />

        {/* Interactive 6-stage flow selector */}
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {PIPELINE_STAGES.map((stage, idx) => {
              const selected = idx === activeIdx
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={selected}
                  className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
                    selected
                      ? 'bg-cyan-500/12 border-cyan-400/55 shadow-lg shadow-cyan-500/10'
                      : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-bold text-cyan-400">{stage.step}</span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        stage.status === 'implemented'
                          ? 'bg-emerald-400'
                          : stage.status === 'demo-only'
                            ? 'bg-cyan-400'
                            : 'bg-violet-400'
                      }`}
                    />
                  </div>
                  <p className="font-display text-sm font-semibold text-white">{stage.title}</p>
                  <p className="font-mono text-[10px] text-slate-500 mt-1 uppercase">{stage.key}</p>
                </button>
              )
            })}
          </div>

          <div className="glass-panel frame-corners rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-slate-800/80">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-xs font-bold text-cyan-400">STAGE {activeStage.step}</span>
                  <ImplementationBadge status={activeStage.status} />
                </div>
                <h2 className="font-display text-2xl font-bold text-white">{activeStage.title}</h2>
                <p className="text-sm text-slate-300 mt-1 max-w-2xl">{activeStage.summary}</p>
              </div>
              <span className="font-mono text-[11px] px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700/80 text-slate-300">
                {activeStage.latencyTargetNote}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeStage.details.map((detail) => (
                <div key={detail} className="rounded-xl bg-slate-950/70 border border-slate-800/80 p-4 text-sm text-slate-300 leading-relaxed">
                  {detail}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* System Architecture Diagram (Clean structured visual) */}
        <Reveal>
          <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-400">
                  System & Data Flow Diagram
                </span>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  End-to-End Proposed Reference Architecture
                </h3>
              </div>
              <div className="flex flex-wrap gap-3 text-[11px] font-mono">
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /> Implemented
                </span>
                <span className="inline-flex items-center gap-1.5 text-cyan-300">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" /> Demo Mode
                </span>
                <span className="inline-flex items-center gap-1.5 text-violet-300">
                  <span className="w-2 h-2 rounded-full bg-violet-400" /> Planned
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-center">
              {/* Layer 1 */}
              <div className="rounded-xl bg-emerald-500/8 border border-emerald-500/30 p-4 space-y-2">
                <Layers className="h-5 w-5 text-emerald-400" />
                <p className="font-mono text-[10px] uppercase text-emerald-300">Client Layer</p>
                <p className="text-sm font-semibold text-white">React + Web Audio</p>
                <p className="text-xs text-slate-400">Upload, mic capture, waveform decoding & explainable UI.</p>
              </div>

              <div className="hidden lg:flex justify-center text-slate-600">
                <ArrowRight className="h-5 w-5" />
              </div>

              {/* Layer 2 */}
              <div className="rounded-xl bg-emerald-500/8 border border-emerald-500/30 p-4 space-y-2">
                <Server className="h-5 w-5 text-emerald-400" />
                <p className="font-mono text-[10px] uppercase text-emerald-300">API Gateway</p>
                <p className="text-sm font-semibold text-white">FastAPI Service</p>
                <p className="text-xs text-slate-400">File validation, size limits, CORS & typed REST contract.</p>
              </div>

              <div className="hidden lg:flex justify-center text-slate-600">
                <ArrowRight className="h-5 w-5" />
              </div>

              {/* Layer 3 */}
              <div className="rounded-xl bg-violet-500/10 border border-violet-500/35 p-4 space-y-2">
                <Cpu className="h-5 w-5 text-violet-300" />
                <p className="font-mono text-[10px] uppercase text-violet-300">ML Inference (Planned)</p>
                <p className="text-sm font-semibold text-white">PyTorch / ONNX</p>
                <p className="text-xs text-slate-400">DSP, VAD, spoof detection ensemble & speaker embeddings.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="rounded-xl bg-cyan-500/8 border border-cyan-500/30 p-4 space-y-1.5">
                <ShieldCheck className="h-5 w-5 text-cyan-400" />
                <p className="text-sm font-semibold text-white">Risk & Policy Engine</p>
                <p className="text-xs text-slate-400">Fuses acoustic signals + speaker match + intent into ALLOW / VERIFY / WARN / HOLD.</p>
              </div>
              <div className="rounded-xl bg-slate-900/70 border border-slate-700/80 p-4 space-y-1.5">
                <Database className="h-5 w-5 text-blue-400" />
                <p className="text-sm font-semibold text-white">Metadata Audit Store (Planned)</p>
                <p className="text-xs text-slate-400">PostgreSQL for decision logs & policies; ephemeral audio handling by default.</p>
              </div>
              <div className="rounded-xl bg-slate-900/70 border border-slate-700/80 p-4 space-y-1.5">
                <Lock className="h-5 w-5 text-emerald-400" />
                <p className="text-sm font-semibold text-white">Human Verification Fallback</p>
                <p className="text-xs text-slate-400">Out-of-band callback, app MFA, or dual approval for WARN / HOLD triggers.</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* API Integration Concept + Cloud/Edge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-400">
              API Integration Contract (Implemented Scaffold)
            </span>
            <h3 className="font-display text-xl font-bold text-white">
              Clean Separation Between UI & Future Model Weights
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              The FastAPI endpoint validates incoming audio uploads and explicitly returns HTTP <code className="font-mono text-amber-300">501 Not Implemented</code> when no trained model weights are configured, preventing deceptive fake predictions.
            </p>
            <pre className="rounded-xl bg-[#03060C] border border-slate-800 p-4 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed">
{`POST /api/v1/analyze  (multipart/form-data: audio)
GET  /api/v1/health   -> {
  "status": "ok",
  "model_loaded": false,
  "mode": "scaffold-demo-only",
  "supported_formats": [".wav",".mp3",".ogg",".m4a",".webm",".flac"]
}`}
            </pre>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="glass-panel rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-cyan-300">
                <Cloud className="h-5 w-5" />
                <h3 className="font-display text-base font-semibold text-white">Cloud Deployment Concept</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Suited for enterprise contact centers and banking APIs requiring centralized policy tuning, GPU batch inference, and audit observability with strict TLS and retention controls.
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-violet-300">
                <Cpu className="h-5 w-5" />
                <h3 className="font-display text-base font-semibold text-white">Edge / On-Device Concept</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Compact quantized ONNX models could run locally on mobile or gateway hardware to minimize latency and avoid transmitting sensitive private conversations over external networks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
