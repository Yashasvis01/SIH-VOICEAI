import { ChangeEvent, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Clock,
  FileAudio,
  Info,
  Mic,
  Play,
  ShieldAlert,
  Square,
  Upload,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { SectionHeader } from '../components/SectionHeader'
import { ScoreGauge } from '../components/ScoreGauge'
import { DecisionBadge } from '../components/StatusBadge'
import { AudioWaveformPreview } from '../components/AudioWaveformPreview'
import { DECISION_META, DEMO_SCENARIOS } from '../data/mockScenarios'
import { ALLOWED_AUDIO_EXTENSIONS, validateAudioFile } from '../services/api'
import { decodeAudioForPreview, formatBytes, formatDuration } from '../utils/audio'
import { AudioFileMetadata } from '../types/voxshield'

type AnalysisUIState = 'idle' | 'analyzing' | 'complete' | 'error'

export function PlatformPage() {
  const [scenarioId, setScenarioId] = useState(DEMO_SCENARIOS[1].id)
  const scenario = DEMO_SCENARIOS.find((s) => s.id === scenarioId) ?? DEMO_SCENARIOS[1]
  const decisionMeta = DECISION_META[scenario.decision]

  // Interactive audio upload / recording panel state
  const [audioMeta, setAudioMeta] = useState<AudioFileMetadata | null>(null)
  const [waveformPeaks, setWaveformPeaks] = useState<number[]>([])
  const [audioError, setAudioError] = useState<string | null>(null)
  const [analysisState, setAnalysisState] = useState<AnalysisUIState>('idle')
  const [isRecording, setIsRecording] = useState(false)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<BlobPart[]>([])
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
      mediaRecorderRef.current?.stream?.getTracks().forEach((t) => t.stop())
    }
  }, [])

  const loadAudioBlob = async (blob: Blob, name: string, source: 'upload' | 'microphone') => {
    setAudioError(null)
    setAnalysisState('idle')
    try {
      const decoded = await decodeAudioForPreview(blob, 72)
      setWaveformPeaks(decoded.peaks)
      setAudioMeta({
        name,
        sizeBytes: blob.size,
        type: blob.type || 'audio/unknown',
        durationSec: decoded.durationSec,
        sampleRate: decoded.sampleRate,
        channels: decoded.channels,
        source,
      })
    } catch {
      setWaveformPeaks([])
      setAudioMeta({
        name,
        sizeBytes: blob.size,
        type: blob.type || 'audio/unknown',
        durationSec: null,
        sampleRate: null,
        channels: null,
        source,
      })
      setAudioError('Browser could not decode waveform preview for this codec, though file metadata was read.')
    }
  }

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const validationError = validateAudioFile(file)
    if (validationError) {
      setAudioError(validationError)
      setAudioMeta(null)
      setWaveformPeaks([])
      setAnalysisState('error')
      return
    }
    await loadAudioBlob(file, file.name, 'upload')
  }

  const toggleRecording = async () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop()
      setIsRecording(false)
      return
    }
    setAudioError(null)
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setAudioError('Microphone recording is not supported in this browser. Please upload an audio file instead.')
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      chunksRef.current = []
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data)
      }
      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop())
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' })
        await loadAudioBlob(blob, `mic-capture-${Date.now()}.webm`, 'microphone')
      }
      recorder.start()
      mediaRecorderRef.current = recorder
      setIsRecording(true)
    } catch {
      setAudioError('Microphone permission was denied or no input device is available.')
    }
  }

  const runDemoAnalysis = () => {
    if (!audioMeta) {
      setAudioError('Upload an audio file or record a sample clip first, or switch between the illustrative scenarios below.')
      return
    }
    setAudioError(null)
    setAnalysisState('analyzing')
    timerRef.current = window.setTimeout(() => {
      setAnalysisState('complete')
    }, 1500)
  }

  const severityColor = (sev: string) => {
    if (sev === 'critical') return 'bg-rose-400'
    if (sev === 'warning') return 'bg-amber-400'
    if (sev === 'success') return 'bg-emerald-400'
    return 'bg-cyan-400'
  }

  return (
    <div className="min-h-screen bg-[#05080F] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header + Transparency Banner */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            index="007"
            tag="Product Console"
            title="VoxShield AI Security Platform."
            description="A multi-signal decision dashboard designed to show why an interaction is classified as ALLOW, VERIFY, WARN, or HOLD."
          />
          <Link to="/demo" className="btn-chamfer px-6 py-3 text-xs shrink-0 self-start lg:self-auto">
            Open Full Interactive Demo
          </Link>
        </div>

        <div
          role="note"
          className="rounded-xl border border-amber-500/35 bg-amber-500/8 px-4 py-3.5 flex items-start gap-3 text-sm text-amber-100/90"
        >
          <ShieldAlert className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-amber-300">Demonstration Mode — Illustrative Sample Data:</span>{' '}
            No live AI detection model is connected in this frontend build. All gauges, timelines, and decisions below use pre-authored sample scenarios strictly to demonstrate UX and system architecture.
          </div>
        </div>

        {/* Scenario Switcher */}
        <div className="space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
            Select Illustrative Scenario
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {DEMO_SCENARIOS.map((item) => {
              const active = item.id === scenario.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScenarioId(item.id)}
                  className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
                    active
                      ? 'bg-cyan-500/10 border-cyan-400/50 shadow-lg shadow-cyan-500/10'
                      : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 truncate">
                      {item.category}
                    </span>
                    <DecisionBadge decision={item.decision} />
                  </div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-[11px] text-slate-400 font-mono">{item.durationLabel} · {item.sampleRate}</p>
                </button>
              )
            })}
          </div>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Gauges + Timeline + Signal Breakdown */}
          <div className="lg:col-span-8 space-y-6">
            {/* KPI Gauge Panel */}
            <div className="glass-panel frame-corners rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h2 className="font-display text-lg font-semibold text-white">{scenario.title}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">{scenario.contextNote}</p>
                </div>
                <DecisionBadge decision={scenario.decision} size="lg" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <ScoreGauge
                  label="Voice Authenticity"
                  sublabel="Higher = natural"
                  value={scenario.scores.voiceAuthenticity}
                  color={scenario.scores.voiceAuthenticity >= 75 ? '#10B981' : scenario.scores.voiceAuthenticity >= 50 ? '#F59E0B' : '#F43F5E'}
                />
                <ScoreGauge
                  label="Speaker Consistency"
                  sublabel="vs reference profile"
                  value={scenario.scores.speakerConsistency}
                  color={
                    scenario.scores.speakerConsistency === null
                      ? '#64748B'
                      : scenario.scores.speakerConsistency >= 75
                        ? '#10B981'
                        : scenario.scores.speakerConsistency >= 55
                          ? '#38BDF8'
                          : '#F59E0B'
                  }
                />
                <ScoreGauge
                  label="Contextual Risk"
                  sublabel="Higher = riskier intent"
                  value={scenario.scores.contextualRisk}
                  color={scenario.scores.contextualRisk >= 70 ? '#F43F5E' : scenario.scores.contextualRisk >= 40 ? '#F59E0B' : '#10B981'}
                />
                <ScoreGauge
                  label="Overall Risk Score"
                  sublabel="Composite policy index"
                  value={scenario.scores.overallRisk}
                  color={decisionMeta.color}
                />
              </div>
            </div>

            {/* Interactive Recharts Timeline */}
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-cyan-400" />
                  <h3 className="font-display text-base font-semibold text-white">
                    Illustrative Signal & Risk Trajectory
                  </h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Sample values · Not live telemetry
                </span>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={scenario.timeline} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                    <defs>
                      <linearGradient id="authGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#F43F5E" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                    <XAxis dataKey="timeSec" stroke="#64748B" fontSize={11} />
                    <YAxis domain={[0, 100]} stroke="#64748B" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0B1221',
                        border: '1px solid rgba(148,163,184,0.25)',
                        borderRadius: '10px',
                        fontSize: '12px',
                        color: '#F1F5F9',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="authenticity"
                      name="Authenticity Index (Sample)"
                      stroke="#22D3EE"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#authGrad)"
                    />
                    <Area
                      type="monotone"
                      dataKey="risk"
                      name="Risk Index (Sample)"
                      stroke="#F43F5E"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#riskGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Signal Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {scenario.signals.map((sig) => (
                <div key={sig.label} className="glass-panel rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-white">{sig.label}</span>
                    <span className="font-mono text-xs text-slate-300">
                      {sig.status === 'unavailable' ? 'N/A' : `${sig.score}/100`}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden mb-3">
                    <div
                      className={`h-full rounded-full ${
                        sig.status === 'critical'
                          ? 'bg-rose-500'
                          : sig.status === 'caution'
                            ? 'bg-amber-400'
                            : sig.status === 'unavailable'
                              ? 'bg-slate-600'
                              : 'bg-emerald-400'
                      }`}
                      style={{ width: sig.status === 'unavailable' ? '0%' : `${sig.score}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{sig.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Decision Rationale + Activity Timeline + Quick Audio Upload */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass-panel rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-cyan-300">
                <Info className="h-4 w-4" />
                <h3 className="font-display text-base font-semibold text-white">Detection Explanation</h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{scenario.explanation}</p>
              <div className="pt-3 border-t border-slate-800/80">
                <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-1.5">
                  Recommended Security Action
                </p>
                <p className="text-sm font-medium text-white leading-relaxed">{scenario.recommendation}</p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {scenario.spectralFlags.map((flag) => (
                  <span
                    key={flag}
                    className="px-2 py-1 rounded text-[10px] font-mono bg-slate-900 border border-slate-700/80 text-slate-300"
                  >
                    {flag}
                  </span>
                ))}
              </div>
            </div>

            {/* Activity Timeline */}
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="h-4 w-4 text-cyan-400" />
                <h3 className="font-display text-base font-semibold text-white">Analysis Activity Timeline</h3>
              </div>
              <ol className="space-y-3.5 relative border-l border-slate-800 ml-2 pl-4">
                {scenario.events.map((ev) => (
                  <li key={ev.timestamp + ev.stage} className="relative">
                    <span
                      className={`absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-[#0B1221] ${severityColor(
                        ev.severity
                      )}`}
                    />
                    <div className="flex items-center gap-2 font-mono text-[10px] text-slate-400">
                      <span>{ev.timestamp}</span>
                      <span className="text-cyan-400">{ev.stage}</span>
                    </div>
                    <p className="text-xs text-slate-200 mt-0.5 leading-snug">{ev.message}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Quick Audio Input Interface */}
            <div className="glass-panel rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-semibold text-white">Audio Analysis Input</h3>
                <span className="font-mono text-[10px] text-slate-400">Local Preview</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Accepted formats: {ALLOWED_AUDIO_EXTENSIONS.join(', ')} (max 15 MB). Audio remains in your browser in demo mode.
              </p>

              <div className="grid grid-cols-2 gap-2.5">
                <label className="btn-bracket px-3 py-2.5 text-[11px] cursor-pointer text-center">
                  <Upload className="h-3.5 w-3.5" />
                  Upload File
                  <input
                    type="file"
                    accept="audio/*,.wav,.mp3,.ogg,.m4a,.webm,.flac"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
                <button
                  type="button"
                  onClick={toggleRecording}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded border text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    isRecording
                      ? 'bg-rose-500/20 border-rose-400/60 text-rose-300'
                      : 'bg-slate-900/70 border-slate-700 text-slate-200 hover:border-cyan-400/50'
                  }`}
                >
                  {isRecording ? <Square className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                  {isRecording ? 'Stop' : 'Record'}
                </button>
              </div>

              {/* Empty / loaded / error / loading / success states */}
              {audioError && (
                <div role="alert" className="rounded-lg bg-rose-500/10 border border-rose-500/35 p-3 text-xs text-rose-200 flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{audioError}</span>
                </div>
              )}

              {!audioMeta && !audioError && (
                <div className="rounded-lg border border-dashed border-slate-700/90 bg-slate-950/50 p-5 text-center">
                  <FileAudio className="h-6 w-6 text-slate-500 mx-auto mb-2" />
                  <p className="text-xs text-slate-400">No audio file loaded yet.</p>
                </div>
              )}

              {audioMeta && (
                <div className="rounded-lg bg-slate-950/75 border border-slate-800 p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-200 font-medium truncate">{audioMeta.name}</span>
                    <span className="font-mono text-[10px] text-slate-400 shrink-0">
                      {formatBytes(audioMeta.sizeBytes)}
                    </span>
                  </div>
                  <p className="font-mono text-[10px] text-slate-400">
                    {formatDuration(audioMeta.durationSec)} ·{' '}
                    {audioMeta.sampleRate ? `${audioMeta.sampleRate} Hz` : 'Rate unknown'} ·{' '}
                    {audioMeta.channels ? `${audioMeta.channels} ch` : 'Ch unknown'}
                  </p>
                  {waveformPeaks.length > 0 && (
                    <AudioWaveformPreview peaks={waveformPeaks} height={56} />
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={runDemoAnalysis}
                disabled={analysisState === 'analyzing'}
                className="btn-chamfer w-full py-3 text-xs disabled:opacity-60 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                {analysisState === 'analyzing' ? 'Running Demo Walkthrough...' : 'Start Demo Analysis'}
              </button>

              {analysisState === 'complete' && (
                <div className="rounded-lg bg-cyan-500/10 border border-cyan-500/35 p-3 text-xs text-cyan-100 flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>
                    Audio validated locally. Because no ML model is connected yet, the dashboard displays the selected illustrative sample scenario above rather than predicting on your file.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
