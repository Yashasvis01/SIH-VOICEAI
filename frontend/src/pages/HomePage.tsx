import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  Fingerprint,
  Headphones,
  Landmark,
  Lock,
  Mic,
  PhoneOff,
  Radio,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react'
import { HeroWaveform } from '../components/HeroWaveform'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import { DECISION_META, DEMO_SCENARIOS } from '../data/mockScenarios'
import { PROJECT_META } from '../data/siteContent'
import { SecurityDecision } from '../types/voxshield'

const PROBLEM_CARDS = [
  {
    icon: Wallet,
    title: 'Financial & Payment Fraud',
    desc: 'Cloned voices imitate trusted callers to pressure rapid UPI, IMPS, or wire transfers before verification occurs.',
  },
  {
    icon: Building2,
    title: 'Executive Impersonation',
    desc: 'Publicly available keynote audio lowers the barrier to mimicking CEOs or CFOs on urgent internal requests.',
  },
  {
    icon: PhoneOff,
    title: 'Family Emergency Scams',
    desc: 'Synthetic panic calls impersonate relatives to exploit emotional urgency and bypass normal skepticism.',
  },
  {
    icon: Lock,
    title: 'Enterprise Trust Breakdown',
    desc: 'Recognizing a familiar voice over VoIP or telephony is no longer sufficient assurance for sensitive actions.',
  },
]

const CAPABILITIES = [
  {
    num: '01',
    icon: Radio,
    title: 'Voice Authenticity',
    desc: 'Analyzes acoustic and spectrogram characteristics to surface potential synthetic generation or vocoder artifacts.',
    accent: 'text-cyan-400',
  },
  {
    num: '02',
    icon: Fingerprint,
    title: 'Speaker Consistency',
    desc: 'Compares incoming speech embeddings against a consented reference profile when one is available.',
    accent: 'text-blue-400',
  },
  {
    num: '03',
    icon: Cpu,
    title: 'Contextual Intelligence',
    desc: 'Evaluates action sensitivity, urgency framing, secrecy cues, and channel characteristics beyond raw audio.',
    accent: 'text-violet-400',
  },
  {
    num: '04',
    icon: ShieldCheck,
    title: 'Risk-Based Response',
    desc: 'Translates combined signals into clear policy actions — ALLOW, VERIFY, WARN, or HOLD — with plain explanations.',
    accent: 'text-emerald-400',
  },
]

const DECISION_LIST: {
  key: SecurityDecision
  icon: typeof CheckCircle2
  when: string
  example: string
}[] = [
  {
    key: 'ALLOW',
    icon: CheckCircle2,
    when: 'Acoustic signals appear consistent, reference matches (if enrolled), and requested action is low risk.',
    example: 'Routine meeting reschedule with an expected colleague.',
  },
  {
    key: 'VERIFY',
    icon: Shield,
    when: 'Signals are inconclusive due to noise/codecs, or the requested action warrants stronger identity assurance.',
    example: 'Customer requesting an account-recovery phone update from a noisy café.',
  },
  {
    key: 'WARN',
    icon: AlertTriangle,
    when: 'Suspicious acoustic cues or urgent social-engineering patterns are detected; human caution is advised.',
    example: 'Unknown caller sounding like a relative requesting an immediate UPI transfer.',
  },
  {
    key: 'HOLD',
    icon: ShieldAlert,
    when: 'Multiple high-risk signals align — synthetic cues, speaker drift, and high-impact financial or credential intent.',
    example: 'Urgent off-cycle CFO wire instruction asking staff to bypass approval.',
  },
]

const USE_CASES = [
  {
    icon: Landmark,
    title: 'Banking & UPI Protection',
    desc: 'Flag suspicious voice-initiated payment instructions before irreversible transfers are approved.',
  },
  {
    icon: Building2,
    title: 'CEO / CFO Impersonation',
    desc: 'Help finance teams pause abnormal executive requests lacking out-of-band confirmation.',
  },
  {
    icon: Users,
    title: 'Family Emergency Scams',
    desc: 'Encourage calm callback verification during high-stress impersonation attempts.',
  },
  {
    icon: Shield,
    title: 'Enterprise Communication',
    desc: 'Add a risk-aware trust layer to internal voice approvals and sensitive workflows.',
  },
  {
    icon: Headphones,
    title: 'Customer Support Security',
    desc: 'Trigger step-up MFA when account recovery requests carry borderline confidence.',
  },
  {
    icon: Mic,
    title: 'Public Service Defense',
    desc: 'Help protect citizens from authoritative impersonation calls demanding instant settlement.',
  },
]

export function HomePage() {
  const [selectedDecision, setSelectedDecision] = useState<SecurityDecision>('HOLD')
  const activeDecision = DECISION_LIST.find((d) => d.key === selectedDecision) ?? DECISION_LIST[3]
  const previewScenario = DEMO_SCENARIOS[1] // Illustrative CFO wire scenario

  return (
    <div className="relative">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden bg-[#05080F] surface-scanlines">
        {/* Ambient radial glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(34, 211, 238, 0.14) 0%, rgba(59, 130, 246, 0.08) 28%, rgba(124, 58, 237, 0.05) 48%, rgba(5, 8, 15, 0) 70%)',
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 surface-grid opacity-45" />

        {/* Top hairline framing bar inspired by precision interface */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-slate-400">
            <span className="inline-flex items-center gap-2 text-cyan-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              AI-Powered Voice Security
            </span>
            <span className="hidden md:inline text-slate-400">
              {PROJECT_META.tagline}
            </span>
            <span className="text-slate-500">
              {PROJECT_META.team}
            </span>
          </div>
        </div>

        {/* Center Dramatic Composition: Waveform + 3D Shield Emblem + Typography */}
        <div className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 lg:py-6">
          <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4 min-h-[420px] sm:min-h-[470px]">
            {/* Full-width glowing audio waveform behind the centerpiece */}
            <div className="pointer-events-none absolute inset-x-[-10%] top-1/2 -translate-y-1/2 h-48 sm:h-64 lg:h-72 z-0 opacity-95">
              <HeroWaveform />
            </div>

            {/* Left Headline Block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 lg:col-span-5 text-center lg:text-left"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-400 mb-3">
                {PROJECT_META.name} · {PROJECT_META.team}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl xl:text-[56px] font-bold tracking-tight text-white leading-[1.06]">
                Your Voice Can Be{' '}
                <span className="text-gradient-brand">Cloned.</span>
                <br />
                Your Identity Shouldn&apos;t Be.
              </h1>
              <p className="mt-5 text-sm sm:text-base text-slate-300/90 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                VoxShield AI combines synthetic voice detection, speaker verification and contextual risk analysis to help identify voice impersonation attacks before they cause real-world harm.
              </p>

              {/* Signature chamfered + bracketed action buttons */}
              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Link to="/platform" className="btn-chamfer w-full sm:w-auto px-7 py-3.5 text-xs">
                  Explore the Platform
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/demo" className="btn-bracket w-full sm:w-auto px-7 py-3.5 text-xs">
                  Experience the Demo
                </Link>
              </div>
            </motion.div>

            {/* Center / Right Bespoke 3D Shield Emblem */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 lg:col-span-4 flex items-center justify-center"
            >
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[340px] lg:h-[340px] flex items-center justify-center">
                {/* Subtle orbital ring */}
                <div
                  aria-hidden="true"
                  className="absolute inset-4 rounded-full border border-cyan-500/15"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-cyan-500/8 blur-3xl"
                />
                <img
                  src="/assets/voxshield-hero.jpg"
                  alt="VoxShield AI acoustic security shield core"
                  className="relative w-full h-full object-contain mix-blend-lighten select-none"
                  style={{
                    maskImage: 'radial-gradient(circle at center, black 58%, transparent 94%)',
                    WebkitMaskImage: 'radial-gradient(circle at center, black 58%, transparent 94%)',
                  }}
                />
              </div>
            </motion.div>

            {/* Right Minimal Telemetry Preview Card (Honest Proposed Indicators) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 lg:col-span-3"
            >
              <div className="glass-panel frame-corners rounded-xl p-4 sm:p-5 space-y-3.5 max-w-sm mx-auto lg:ml-auto">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    Proposed Decision Layer
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
                    Sample UI
                  </span>
                </div>

                <div className="space-y-2.5">
                  {[
                    { label: 'Voice Authenticity', val: '22 / 100', pct: 22, color: '#F43F5E' },
                    { label: 'Speaker Match', val: '41 / 100', pct: 41, color: '#F59E0B' },
                    { label: 'Contextual Risk', val: '94 / 100', pct: 94, color: '#F43F5E' },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-slate-300">{item.label}</span>
                        <span className="font-mono text-slate-200">{item.val}</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-800/90 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2.5 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">Action Policy</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-widest text-rose-400 px-2.5 py-0.5 rounded bg-rose-500/10 border border-rose-500/35">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                    HOLD
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 leading-snug">
                  Illustrative CFO wire scenario shown. No live AI inference is claimed.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom hero technical metadata strip echoing the reference layout */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-6">
          <div className="border-t border-slate-800/80 pt-3 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-slate-400">
            <div className="flex items-center gap-6">
              <span className="text-cyan-400">• 001</span>
              <span>• (Hero Section)</span>
              <span className="hidden sm:inline text-slate-500">• ({PROJECT_META.department})</span>
            </div>
            <span className="text-slate-300">{PROJECT_META.altHeadline}</span>
          </div>
        </div>
      </section>

      {/* ==================== CORE INNOVATION STATEMENT ==================== */}
      <section className="py-16 sm:py-20 bg-[#070C17] border-t border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              <div className="glass-panel rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                    Traditional Detection Asks
                  </span>
                  <p className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-slate-300 leading-snug">
                    &ldquo;Is this voice real or AI-generated?&rdquo;
                  </p>
                </div>
                <p className="mt-6 text-sm text-slate-400 leading-relaxed">
                  Binary deepfake classifiers struggle with noisy phone lines, unseen synthesis models, and high-stakes social engineering that happens even without obvious artifacts.
                </p>
              </div>
              <div className="relative rounded-2xl p-7 sm:p-8 bg-gradient-to-br from-cyan-500/12 via-blue-500/8 to-violet-500/12 border border-cyan-400/35 flex flex-col justify-between overflow-hidden">
                <div aria-hidden="true" className="absolute top-0 right-0 w-44 h-44 bg-cyan-400/10 rounded-full blur-3xl" />
                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-cyan-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    VoxShield AI Aims To Ask
                  </span>
                  <p className="mt-4 font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                    &ldquo;Should this voice and the requested action be trusted?&rdquo;
                  </p>
                </div>
                <p className="relative mt-6 text-sm text-slate-200/85 leading-relaxed">
                  By combining voice authenticity, speaker consistency, conversation context, and action intent, VoxShield AI proposes a practical, risk-aware decision architecture.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================== PROBLEM AWARENESS ==================== */}
      <section className="py-20 sm:py-24 bg-[#05080F] border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="002"
            tag="Threat Landscape"
            title="The New Face of Digital Impersonation."
            description="Artificial intelligence can now clone human voices with increasing realism. Trust built solely on recognizing a familiar voice over a phone or call is no longer enough for high-risk decisions."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROBLEM_CARDS.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.06}>
                <div className="glass-panel glass-panel-hover frame-corners rounded-xl p-6 h-full flex flex-col">
                  <div className="h-10 w-10 rounded-lg bg-slate-900 border border-slate-700/80 flex items-center justify-center text-cyan-400 mb-5">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{card.title}</h3>
                  <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">{card.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SOLUTION SECTION ==================== */}
      <section className="py-20 sm:py-24 bg-[#070C17] border-t border-slate-800/60 surface-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              index="003"
              tag="Proposed Architecture"
              title="Beyond Detection. Toward Decision Security."
              description="Four complementary intelligence pillars designed to convert uncertain audio signals into transparent, defensible security decisions."
            />
            <Link to="/how-it-works" className="btn-bracket px-5 py-3 text-xs shrink-0 self-start lg:self-auto">
              View Technical Architecture
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAPABILITIES.map((cap, i) => (
              <Reveal key={cap.num} delay={i * 0.06}>
                <div className="glass-panel glass-panel-hover rounded-xl p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <cap.icon className={`h-6 w-6 ${cap.accent}`} />
                      <span className="font-mono text-xs text-slate-500">{cap.num}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">{cap.title}</h3>
                    <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">{cap.desc}</p>
                  </div>
                  <div className="mt-6 pt-3 border-t border-slate-800/70 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Proposed System Module
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== INTERACTIVE 4-DECISION MATRIX ==================== */}
      <section className="py-20 sm:py-24 bg-[#05080F] border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="004"
            tag="Risk Policy Engine"
            title="Four Clear Security Decisions."
            description="Select a policy tier below to inspect how VoxShield AI translates multi-signal risk into human-readable actions."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DECISION_LIST.map((item) => {
              const meta = DECISION_META[item.key]
              const isSelected = selectedDecision === item.key
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSelectedDecision(item.key)}
                  aria-pressed={isSelected}
                  className={`text-left rounded-xl p-6 border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? `${meta.bgClass} ${meta.borderClass} shadow-xl ${meta.glowClass} -translate-y-0.5`
                      : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <item.icon className={`h-6 w-6 ${meta.textClass}`} />
                    <span className={`font-mono text-xs font-bold tracking-widest ${meta.textClass}`}>
                      {meta.label}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{meta.shortDesc}</h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">{meta.detail}</p>
                </button>
              )
            })}
          </div>

          {/* Detail panel for selected decision */}
          <div className="mt-6 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
                <span className={DECISION_META[activeDecision.key].textClass}>
                  POLICY: {activeDecision.key}
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-slate-400">Illustrative Decision Rule</span>
              </div>
              <p className="text-base text-slate-200 leading-relaxed">{activeDecision.when}</p>
              <p className="text-sm text-slate-400">
                <span className="text-slate-300 font-medium">Example scenario:</span> {activeDecision.example}
              </p>
            </div>
            <Link to="/demo" className="btn-chamfer px-6 py-3 text-xs shrink-0 self-start lg:self-auto">
              Test in Demo Mode
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== DASHBOARD PREVIEW STRIP ==================== */}
      <section className="py-20 bg-[#070C17] border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <SectionHeader
                index="005"
                tag="Product Preview"
                title="Explainable Voice Security Console."
                description="Inspect component signals, waveform structure, timeline escalation, and plain-language rationale — never a mysterious black-box percentage."
              />
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                {[
                  'Circular risk gauges with honest N/A state when reference voice is missing',
                  'Real Web Audio waveform preview for uploaded or recorded clips',
                  'Explicit Demo Mode labelling until trained ML weights are connected',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 mt-0.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/platform" className="btn-chamfer px-6 py-3 text-xs">
                  Open Platform Dashboard
                </Link>
                <Link to="/engineering" className="btn-bracket px-6 py-3 text-xs">
                  Recruiter Brief
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <div className="glass-panel frame-corners rounded-2xl p-5 sm:p-6 shadow-2xl shadow-black/50">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-800/80">
                    <div className="flex items-center gap-2.5">
                      <Activity className="h-4 w-4 text-cyan-400" />
                      <span className="font-mono text-xs uppercase tracking-wider text-slate-200">
                        {previewScenario.title}
                      </span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/30">
                      Illustrative Sample Data
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                    {[
                      { label: 'Authenticity', val: `${previewScenario.scores.voiceAuthenticity}`, color: 'text-rose-400' },
                      { label: 'Speaker Match', val: `${previewScenario.scores.speakerConsistency}`, color: 'text-amber-400' },
                      { label: 'Context Risk', val: `${previewScenario.scores.contextualRisk}`, color: 'text-rose-400' },
                      { label: 'Overall Risk', val: `${previewScenario.scores.overallRisk}`, color: 'text-rose-400' },
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-lg bg-slate-950/75 border border-slate-800/80 p-3">
                        <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">{stat.label}</p>
                        <p className={`mt-1 font-display text-2xl font-bold tabular-nums ${stat.color}`}>
                          {stat.val}
                          <span className="text-xs font-normal text-slate-500">/100</span>
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-lg bg-slate-950/70 border border-slate-800/80 p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Decision Rationale
                      </span>
                      <span className="font-mono text-[11px] font-bold text-rose-400">
                        ACTION: {previewScenario.decision}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {previewScenario.explanation}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== USE CASES ==================== */}
      <section className="py-20 sm:py-24 bg-[#05080F] border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              index="006"
              tag="Real-World Applications"
              title="Designed For High-Trust Voice Channels."
              description="Explore how multi-signal voice risk assessment applies across finance, enterprise operations, consumer safety, and public communications."
            />
            <Link to="/applications" className="btn-bracket px-5 py-3 text-xs shrink-0 self-start lg:self-auto">
              All Use Cases
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {USE_CASES.map((uc, i) => (
              <Reveal key={uc.title} delay={i * 0.05}>
                <Link
                  to="/applications"
                  className="glass-panel glass-panel-hover rounded-xl p-6 flex flex-col h-full group"
                >
                  <div className="h-10 w-10 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-300 mb-4 group-hover:border-cyan-400/50 transition-colors">
                    <uc.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white group-hover:text-cyan-200 transition-colors">
                    {uc.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{uc.desc}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FINAL CTA ==================== */}
      <section className="py-20 sm:py-24 bg-[#070C17] border-t border-slate-800/70 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(34, 211, 238, 0.12) 0%, rgba(59, 130, 246, 0.06) 35%, transparent 70%)',
          }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 mb-4">
            {PROJECT_META.tagline}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            Don&apos;t Just Trust the Voice. Verify the Identity.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Inspect the proposed platform architecture, test the interactive audio demo, or review our engineering decisions built by Team Alphax.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/platform" className="btn-chamfer w-full sm:w-auto px-8 py-4 text-xs">
              Explore VoxShield AI
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="btn-bracket w-full sm:w-auto px-8 py-4 text-xs">
              Connect With Team Alphax
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
