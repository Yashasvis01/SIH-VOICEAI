import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  Github,
  Lightbulb,
  PlayCircle,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import { PROJECT_META } from '../data/siteContent'

const DECISIONS = [
  {
    title: 'Multi-Signal Risk vs Binary Classifier',
    rationale:
      'Pure deepfake classifiers fail unpredictably over compressed telephony. Fusing authenticity, optional speaker match, and requested action intent reduces reliance on a single brittle signal.',
  },
  {
    title: 'Explicit 501 Contract Over Fake AI Results',
    rationale:
      'Instead of returning randomized JSON from a stub backend and pretending it is ML inference, our FastAPI /api/v1/analyze endpoint validates audio and transparently reports 501 until real weights are mounted.',
  },
  {
    title: 'Client-Side Web Audio Decoding',
    rationale:
      'Users uploading clips in Demo Mode get real waveform visualization, duration, sample rate, and channel count computed locally via AudioContext without leaking audio to external servers.',
  },
  {
    title: 'Graceful N/A For Missing Reference Voice',
    rationale:
      'Real-world scams often come from unknown callers (e.g., family emergency scams). Our gauges render N/A instead of fabricating a synthetic speaker-match score.',
  },
]

const LESSONS = [
  {
    challenge: 'Audio Codec Diversity in Browsers',
    lesson:
      'Not every browser decodes every container identically (e.g., WebM/Opus vs M4A). Handling decode failures gracefully while preserving file metadata keeps the UX resilient.',
  },
  {
    challenge: 'Communicating Uncertainty Clearly',
    lesson:
      'Users often misinterpret percentages like "72% real" as certainty. Mapping risk into ALLOW / VERIFY / WARN / HOLD makes recommended human actions immediately clear.',
  },
  {
    challenge: 'Designing for Honest Evaluators',
    lesson:
      'Recruiters and hackathon judges quickly spot fake metrics or buzzword-heavy claims. Separating implemented scaffolds from planned ML pipelines builds far stronger technical credibility.',
  },
]

export function EngineeringPage() {
  return (
    <div className="min-h-screen bg-[#05080F] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <SectionHeader
          index="015"
          tag="For Recruiters & Evaluators"
          title="Explore the Engineering Behind VoxShield AI."
          description={`A concise technical brief covering VoxShield AI architecture, API design, honest implementation scope, and engineering lessons learned by ${PROJECT_META.team}.`}
        />

        {/* Quick 2-minute summary grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Frontend Stack', value: 'React 19 + TS + Tailwind v4', icon: Code2 },
            { label: 'Backend Scaffold', value: 'Python + FastAPI + Pydantic', icon: Cpu },
            { label: 'Audio Pipeline', value: 'Web Audio API + MediaRecorder', icon: PlayCircle },
            { label: 'Honesty Standard', value: 'Zero Fake AI / Zero Fake Stats', icon: ShieldCheck },
          ].map((item) => (
            <div key={item.label} className="glass-panel rounded-xl p-5 space-y-2">
              <item.icon className="h-5 w-5 text-cyan-400" />
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">{item.label}</p>
              <p className="text-sm font-semibold text-white">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Technical Decisions & Trade-offs */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-white">Key Architectural Decisions & Trade-Offs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {DECISIONS.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.05}>
                <div className="glass-panel rounded-xl p-6 h-full space-y-2.5">
                  <span className="font-mono text-[11px] text-cyan-400">DECISION 0{i + 1}</span>
                  <h3 className="font-display text-lg font-semibold text-white">{d.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{d.rationale}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* What We Learned */}
        <section className="glass-panel frame-corners rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2.5">
            <Lightbulb className="h-5 w-5 text-cyan-400" />
            <h2 className="font-display text-2xl font-bold text-white">
              What We Learned While Building VoxShield AI
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {LESSONS.map((item) => (
              <div key={item.challenge} className="rounded-xl bg-slate-950/75 border border-slate-800 p-5 space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-amber-300">Challenge</p>
                <h3 className="text-sm font-semibold text-white">{item.challenge}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.lesson}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Repository & Documentation CTAs */}
        <section className="glass-panel rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-display text-xl font-bold text-white">Project Artifacts & Next Steps</h2>
            <p className="text-xs text-slate-400 mt-1">
              External repository/video links below are marked as pending until published by Team Alphax. In-app routes work live right now.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <Link to="/how-it-works" className="btn-chamfer py-3 px-4 text-xs">
              <BookOpen className="h-4 w-4" />
              View Architecture
            </Link>
            <Link to="/demo" className="btn-bracket py-3 px-4 text-xs">
              <PlayCircle className="h-4 w-4" />
              Open Interactive Demo
            </Link>
            <Link to="/team" className="btn-bracket py-3 px-4 text-xs">
              <Users className="h-4 w-4" />
              Connect With Team
            </Link>
            <div className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded border border-dashed border-slate-700 bg-slate-950/60 text-xs font-mono text-slate-400">
              <Github className="h-4 w-4" />
              GitHub Link Pending
            </div>
          </div>
          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 text-xs text-slate-400">
            <span>Inspect README.md in the project root for full local setup commands and backend scaffold documentation.</span>
            <Link to="/contact" className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 font-medium">
              Send Feedback <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
