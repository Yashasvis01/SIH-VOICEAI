import {
  AlertTriangle,
  DatabaseZap,
  EyeOff,
  FileCheck2,
  KeyRound,
  Lock,
  ShieldAlert,
  Trash2,
} from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { ImplementationBadge } from '../components/StatusBadge'
import { ImplementationStatus } from '../types/voxshield'

const PRIVACY_PILLARS: {
  icon: typeof Lock
  title: string
  status: ImplementationStatus
  desc: string
}[] = [
  {
    icon: EyeOff,
    title: 'Client-Side Demo Processing',
    status: 'implemented',
    desc: 'In this web build, uploaded or recorded audio is decoded locally using your browser’s Web Audio API and is never transmitted to third-party servers.',
  },
  {
    icon: FileCheck2,
    title: 'Consent-Based Capture',
    status: 'implemented',
    desc: 'Microphone access requires explicit browser permission triggered by user click. Contact and feedback forms require explicit consent and store submissions in write-only (insert-only RLS) Supabase tables so visitors cannot read other users’ data.',
  },
  {
    icon: DatabaseZap,
    title: 'Minimal Data Retention Policy',
    status: 'planned',
    desc: 'Production design favors ephemeral in-memory inference — discarding raw audio immediately after extracting risk signals unless explicit audit retention is mandated.',
  },
  {
    icon: Lock,
    title: 'Secure Transmission (TLS 1.3)',
    status: 'planned',
    desc: 'Production deployments must enforce HTTPS/TLS 1.3 for REST/streaming ingestion and strict CORS allowlists (configured in FastAPI scaffold).',
  },
  {
    icon: KeyRound,
    title: 'Access Control & Encryption at Rest',
    status: 'planned',
    desc: 'Role-based access control (RBAC) and encrypted storage (e.g., AES-256) are planned for reference speaker embeddings and decision logs.',
  },
  {
    icon: Trash2,
    title: 'Right to Secure Deletion',
    status: 'planned',
    desc: 'Any user who enrolls a reference voiceprint in a future deployment should be able to revoke consent and purge stored embeddings on demand.',
  },
]

const LIMITATIONS = [
  'No AI model can guarantee 100% voice deepfake detection — VoxShield AI never promises complete immunity against impersonation.',
  'Heavy background noise, narrowband telephony codecs (e.g., 8 kHz AMR), and packet loss degrade acoustic certainty.',
  'Unseen text-to-speech (TTS) and real-time voice-conversion models can evade detectors trained only on older datasets.',
  'Voice authenticity must always be treated as a supporting security signal, NEVER a sole replacement for out-of-band identity verification (callbacks, passkeys, MFA, dual approval).',
  'Synthetic risk scores can still suffer from False Acceptances (missing an attack) and False Rejections (flagging a legitimate speaker).',
]

export function SecurityPage() {
  return (
    <div className="min-h-screen bg-[#05080F] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <SectionHeader
          index="013"
          tag="Security & Privacy"
          title="Trust Requires Honesty About Limits."
          description="Voice data is deeply personal biometric information. VoxShield AI is architected around privacy minimization, consent-first capture, and clear communication about what AI detection can and cannot guarantee."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRIVACY_PILLARS.map((pillar) => (
            <div key={pillar.title} className="glass-panel rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="h-10 w-10 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-300">
                    <pillar.icon className="h-5 w-5" />
                  </div>
                  <ImplementationBadge status={pillar.status} />
                </div>
                <h2 className="font-display text-lg font-semibold text-white">{pillar.title}</h2>
                <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">{pillar.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Limitations of AI Detection */}
        <section className="rounded-2xl border border-amber-500/35 bg-amber-500/8 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-amber-400 shrink-0" />
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Known Limitations of AI Voice Detection
              </h2>
              <p className="text-sm text-amber-100/80 mt-0.5">
                Responsible cybersecurity engineering acknowledges failure modes upfront.
              </p>
            </div>
          </div>

          <ul className="space-y-3">
            {LIMITATIONS.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-slate-200 leading-relaxed">
                <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
