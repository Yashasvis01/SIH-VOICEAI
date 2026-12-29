import { ChangeEvent, DragEvent, useEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  FileAudio,
  Mic,
  Pause,
  Play,
  RefreshCw,
  Server,
  ShieldAlert,
  Square,
  Upload,
} from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { AudioWaveformPreview } from '../components/AudioWaveformPreview'
import { ScoreGauge } from '../components/ScoreGauge'
import { DecisionBadge } from '../components/StatusBadge'
import { DECISION_META, DEMO_SCENARIOS } from '../data/mockScenarios'
import {
  ALLOWED_AUDIO_EXTENSIONS,
  checkBackendHealth,
  submitAudioToBackend,
  validateAudioFile,
} from '../services/api'
import { decodeAudioForPreview, formatBytes, formatDuration } from '../utils/audio'
import { AudioFileMetadata, BackendHealthStatus } from '../types/voxshield'

const PIPELINE_STEPS = [
  'INGEST',
  'SIGNAL',
  'AI ENSEMBLE',
  'RISK ENGINE',
  'POLICY ENGINE',
  'ACTION',
] as const

export function DemoPage() {
  const [selectedScenarioId, setSelectedScenarioId] = useState(DEMO_SCENARIOS[1].id)
  const scenario = DEMO_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? DEMO_SCENARIOS[1]
  const decisionMeta = DECISION_META[scenario.decision]

  // Upload / record state
  const [dragActive, setDragActive] = useState(false)
  const [audioFile, setAudioFile] = useState<File | null>(null)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [audioMeta, setAudioMeta] = useState<AudioFileMetadata | null>(null)
  const [peaks, setPeaks] = useState<number[]>([])
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  // Playback
  const audioElRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [playbackProgress, setPlaybackProgress] = useState(0)

  // Recording
  const [isRecording, setIsRecording] = useState(false)
  const [recordingSec, setRecordingSec] = useState(0)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const recTimerRef = useRef<number | null>(null)
  const chunksRef = useRef<BlobPart[]>([])

  // Pipeline animation state
  const [running, setRunning] = useState(false)
  const [activeStageIdx, setActiveStageIdx] = useState<number>(5)
  const [completed, setCompleted] = useState(true)
  const [backendStatus, setBackendStatus] = useState<BackendHealthStatus | null>(null)
  const [backendTestMsg, setBackendTestMsg] = useState<string | null>(null)

  useEffect(() => {
    checkBackendHealth().then(setBackendStatus)
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl)
      if (recTimerRef.current) window.clearInterval(recTimerRef.current)
      recorderRef.current?.stream?.getTracks().forEach((t) => t.stop())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const ingestBlob = async (blob: Blob, name: string, source: 'upload' | 'microphone', rawFile?: File) => {
    setErrorMsg(null)
    setBackendTestMsg(null)
    if (audioUrl) URL.revokeObjectURL(audioUrl)
    const nextUrl = URL.createObjectURL(blob)
    setAudioUrl(nextUrl)
    setAudioFile(rawFile ?? new File([blob], name, { type: blob.type || 'audio/webm' }))
    setPlaybackProgress(0)
    setIsPlaying(false)

    try {
      const decoded = await decodeAudioForPreview(blob, 96)
      setPeaks(decoded.peaks)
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
      setPeaks([])
      setAudioMeta({
        name,
        sizeBytes: blob.size,
        type: blob.type || 'audio/unknown',
        durationSec: null,
        sampleRate: null,
        channels: null,
        source,
      })
      setErrorMsg('Audio loaded, but this browser could not decode waveform peaks for its codec.')
    }
  }

  const handleFile = async (file: File | undefined) => {
    if (!file) return
    const err = validateAudioFile(file)
    if (err) {
      setErrorMsg(err)
      return
    }
    await ingestBlob(file, file.name, 'upload', file)
  }

  const onFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    void handleFile(e.target.files?.[0])
  }

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragActive(false)
    void handleFile(e.dataTransfer.files?.[0])
  }

  const toggleRecording = async () => {
    if (isRecording) {
      recorderRef.current?.stop()
      setIsRecording(false)
      if (recTimerRef.current) window.clearInterval(recTimerRef.current)
      return
    }
    setErrorMsg(null)
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setErrorMsg('Microphone recording is unavailable in this browser. Upload an audio file instead.')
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
        await ingestBlob(blob, `recorded-sample-${Date.now()}.webm`, 'microphone')
      }
      recorder.start()
      recorderRef.current = recorder
      setRecordingSec(0)
      setIsRecording(true)
      recTimerRef.current = window.setInterval(() => setRecordingSec((s) => s + 1), 1000)
    } catch {
      setErrorMsg('Microphone permission denied or no audio device detected.')
    }
  }

  const togglePlay = () => {
    const el = audioElRef.current
    if (!el) return
    if (isPlaying) {
      el.pause()
      setIsPlaying(false)
    } else {
      void el.play()
      setIsPlaying(true)
    }
  }

  const runPipelineWalkthrough = () => {
    setRunning(true)
    setCompleted(false)
    setActiveStageIdx(0)
    let step = 0
    const interval = window.setInterval(() => {
      step += 1
      if (step >= PIPELINE_STEPS.length) {
        window.clearInterval(interval)
        setActiveStageIdx(PIPELINE_STEPS.length - 1)
        setRunning(false)
        setCompleted(true)
      } else {
        setActiveStageIdx(step)
      }
    }, 360)
  }

  const handleTestBackend = async () => {
    if (!audioFile) {
      setBackendTestMsg('Select or record an audio file first to test the FastAPI /api/v1/analyze endpoint.')
      return
    }
    setBackendTestMsg('Sending multipart audio payload to configured FastAPI endpoint...')
    const result = await submitAudioToBackend(audioFile)
    setBackendTestMsg(`HTTP ${result.status || 'ERR'} — ${result.detail}`)
  }

  return (
    <div className="min-h-screen bg-[#05080F] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeader
          index="008"
          tag="Interactive Demo"
          title="Try VoxShield AI."
          description="Explore how audio ingestion, real waveform decoding, multi-stage pipeline analysis, and risk-based policy recommendations work together."
        />

        {/* Clear Backend & Demo Mode Status Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl border border-amber-500/35 bg-amber-500/8 p-4 flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
              <strong className="text-amber-300">Client-Side Demo Mode (Sample Data):</strong>{' '}
              Uploaded audio is validated and decoded into waveforms locally in your browser — never sent to third-party servers. Displayed risk scores come from the selected illustrative scenario, <em>not</em> AI predictions on your uploaded voice.
            </div>
          </div>

          <div className="rounded-xl border border-slate-700/80 bg-slate-900/60 p-4 flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <Server
                className={`h-5 w-5 shrink-0 mt-0.5 ${
                  backendStatus?.connected ? 'text-emerald-400' : 'text-slate-400'
                }`}
              />
              <div className="text-xs text-slate-300 leading-relaxed">
                <span className="font-mono uppercase tracking-wider text-slate-200 block mb-0.5">
                  FastAPI Integration Status
                </span>
                {backendStatus ? backendStatus.message : 'Checking optional local backend...'}
              </div>
            </div>
            <button
              type="button"
              onClick={() => checkBackendHealth().then(setBackendStatus)}
              className="p-2 rounded-lg border border-slate-700 hover:border-cyan-400/50 text-slate-300 hover:text-white transition-colors shrink-0 cursor-pointer"
              aria-label="Re-check FastAPI backend status"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 6-Stage Pipeline Visualizer */}
        <div className="glass-panel rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-400">
              Analysis Pipeline Walkthrough
            </span>
            <button
              type="button"
              onClick={runPipelineWalkthrough}
              disabled={running}
              className="btn-chamfer px-4 py-2 text-[11px] disabled:opacity-60 cursor-pointer"
            >
              <Play className="h-3.5 w-3.5" />
              {running ? 'Running...' : 'Replay Pipeline'}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {PIPELINE_STEPS.map((step, idx) => {
              const isCurrent = running && idx === activeStageIdx
              const isDone = completed || idx < activeStageIdx
              return (
                <div
                  key={step}
                  className={`rounded-xl px-3 py-3 border text-center transition-all duration-300 ${
                    isCurrent
                      ? 'bg-cyan-500/20 border-cyan-400 shadow-lg shadow-cyan-500/20'
                      : isDone
                        ? 'bg-slate-900/90 border-cyan-500/35 text-cyan-200'
                        : 'bg-slate-950/60 border-slate-800/80 text-slate-500'
                  }`}
                >
                  <div className="font-mono text-[10px] text-slate-400 mb-1">0{idx + 1}</div>
                  <div className="font-mono text-[11px] font-semibold tracking-wider">{step}</div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Workspace Split: Audio Input + Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Real Audio Upload / Record / Waveform Preview */}
          <div className="lg:col-span-5 space-y-5">
            <div className="glass-panel frame-corners rounded-2xl p-6 space-y-5">
              <div>
                <h2 className="font-display text-lg font-semibold text-white">1. Load or Record Audio</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Supports {ALLOWED_AUDIO_EXTENSIONS.join(', ')} up to 15 MB. Waveform & metadata are decoded directly via Web Audio API.
                </p>
              </div>

              <div
                onDragOver={(e) => {
                  e.preventDefault()
                  setDragActive(true)
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={onDrop}
                className={`rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
                  dragActive
                    ? 'border-cyan-400 bg-cyan-500/10'
                    : 'border-slate-700/80 bg-slate-950/55 hover:border-slate-600'
                }`}
              >
                <Upload className="h-7 w-7 text-cyan-400 mx-auto mb-2.5" />
                <p className="text-sm font-medium text-slate-200">Drag & drop an audio file here</p>
                <p className="text-xs text-slate-400 mt-1 mb-4">or browse from your device</p>
                <label className="btn-bracket px-5 py-2.5 text-xs cursor-pointer">
                  Choose Audio File
                  <input
                    type="file"
                    accept="audio/*,.wav,.mp3,.ogg,.m4a,.webm,.flac"
                    onChange={onFileInput}
                    className="sr-only"
                  />
                </label>
              </div>

              <button
                type="button"
                onClick={toggleRecording}
                className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  isRecording
                    ? 'bg-rose-500/15 border-rose-400/60 text-rose-300'
                    : 'bg-slate-900/75 border-slate-700/80 text-slate-200 hover:border-cyan-400/50'
                }`}
              >
                {isRecording ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                {isRecording ? `Stop Recording (${formatDuration(recordingSec)})` : 'Record via Microphone (Optional)'}
              </button>

              {errorMsg && (
                <div role="alert" className="rounded-lg bg-rose-500/10 border border-rose-500/35 p-3 text-xs text-rose-200 flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {audioMeta ? (
                <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">{audioMeta.name}</p>
                      <p className="font-mono text-[10px] text-slate-400 mt-0.5 uppercase">
                        {audioMeta.source} · {formatBytes(audioMeta.sizeBytes)} · {audioMeta.type}
                      </p>
                    </div>
                    <FileAudio className="h-4 w-4 text-cyan-400 shrink-0" />
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-slate-900/80 p-2 border border-slate-800/70">
                      <span className="block font-mono text-[9px] text-slate-500 uppercase">Duration</span>
                      <span className="font-mono text-xs text-slate-200">{formatDuration(audioMeta.durationSec)}</span>
                    </div>
                    <div className="rounded-lg bg-slate-900/80 p-2 border border-slate-800/70">
                      <span className="block font-mono text-[9px] text-slate-500 uppercase">Sample Rate</span>
                      <span className="font-mono text-xs text-slate-200">
                        {audioMeta.sampleRate ? `${audioMeta.sampleRate} Hz` : 'N/A'}
                      </span>
                    </div>
                    <div className="rounded-lg bg-slate-900/80 p-2 border border-slate-800/70">
                      <span className="block font-mono text-[9px] text-slate-500 uppercase">Channels</span>
                      <span className="font-mono text-xs text-slate-200">{audioMeta.channels ?? 'N/A'}</span>
                    </div>
                  </div>

                  {peaks.length > 0 && (
                    <div className="pt-1">
                      <AudioWaveformPreview peaks={peaks} progress={playbackProgress} height={84} />
                    </div>
                  )}

                  {audioUrl && (
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <audio
                        ref={audioElRef}
                        src={audioUrl}
                        onTimeUpdate={(e) => {
                          const el = e.currentTarget
                          if (el.duration > 0) setPlaybackProgress(el.currentTime / el.duration)
                        }}
                        onEnded={() => {
                          setIsPlaying(false)
                          setPlaybackProgress(1)
                        }}
                      />
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="btn-bracket px-4 py-2 text-[11px] cursor-pointer"
                      >
                        {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                        {isPlaying ? 'Pause' : 'Play Clip'}
                      </button>
                      <button
                        type="button"
                        onClick={handleTestBackend}
                        className="text-[11px] font-mono text-cyan-300 hover:text-cyan-200 underline underline-offset-4 cursor-pointer"
                      >
                        Test API Endpoint
                      </button>
                    </div>
                  )}

                  {backendTestMsg && (
                    <div className="rounded-lg bg-slate-900 border border-slate-700 p-2.5 text-[11px] font-mono text-slate-300">
                      {backendTestMsg}
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl bg-slate-950/50 border border-slate-800/80 p-4 text-xs text-slate-400">
                  Tip: You can explore all four illustrative scenarios on the right even without uploading a file.
                </div>
              )}
            </div>

            {/* Scenario selector */}
            <div className="glass-panel rounded-2xl p-6 space-y-3">
              <h2 className="font-display text-base font-semibold text-white">2. Choose Illustrative Scenario</h2>
              <p className="text-xs text-slate-400">
                Inspect how the policy engine combines voice authenticity, speaker consistency, and request intent.
              </p>
              <div className="space-y-2">
                {DEMO_SCENARIOS.map((item) => {
                  const active = item.id === scenario.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedScenarioId(item.id)
                        runPipelineWalkthrough()
                      }}
                      className={`w-full text-left flex items-center justify-between gap-3 rounded-xl px-4 py-3 border transition-colors cursor-pointer ${
                        active
                          ? 'bg-cyan-500/12 border-cyan-400/45 text-white'
                          : 'bg-slate-950/50 border-slate-800/80 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-semibold">{item.title}</p>
                        <p className="text-[11px] text-slate-400">{item.category}</p>
                      </div>
                      <DecisionBadge decision={item.decision} />
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Explainable Output Panel */}
          <div className="lg:col-span-7 space-y-5">
            <div className="glass-panel frame-corners rounded-2xl p-6 sm:p-7 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-800/80">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-amber-300 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    Illustrative Output — Not Real AI Prediction
                  </span>
                  <h2 className="font-display text-2xl font-bold text-white">{scenario.title}</h2>
                  <p className="text-sm text-slate-400 mt-1">{scenario.shortDescription}</p>
                </div>
                <DecisionBadge decision={scenario.decision} size="lg" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                <ScoreGauge
                  label="Authenticity"
                  value={scenario.scores.voiceAuthenticity}
                  size={112}
                  color={scenario.scores.voiceAuthenticity >= 75 ? '#10B981' : scenario.scores.voiceAuthenticity >= 50 ? '#F59E0B' : '#F43F5E'}
                />
                <ScoreGauge
                  label="Speaker Match"
                  value={scenario.scores.speakerConsistency}
                  size={112}
                  color={scenario.scores.speakerConsistency === null ? '#64748B' : '#38BDF8'}
                />
                <ScoreGauge
                  label="Context Risk"
                  value={scenario.scores.contextualRisk}
                  size={112}
                  color={scenario.scores.contextualRisk >= 70 ? '#F43F5E' : '#F59E0B'}
                />
                <ScoreGauge
                  label="Overall Risk"
                  value={scenario.scores.overallRisk}
                  size={112}
                  color={decisionMeta.color}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4">
                  <h3 className="font-mono text-[11px] uppercase tracking-widest text-cyan-400 mb-2">
                    Why This Recommendation?
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{scenario.explanation}</p>
                </div>
                <div className={`rounded-xl border p-4 ${decisionMeta.bgClass} ${decisionMeta.borderClass}`}>
                  <h3 className={`font-mono text-[11px] uppercase tracking-widest mb-2 ${decisionMeta.textClass}`}>
                    Recommended Action: {scenario.decision}
                  </h3>
                  <p className="text-sm text-slate-100 leading-relaxed">{scenario.recommendation}</p>
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                  Illustrative Component Signal Breakdown
                </h3>
                {scenario.signals.map((sig) => (
                  <div
                    key={sig.label}
                    className="rounded-lg bg-slate-950/60 border border-slate-800/80 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white">{sig.label}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{sig.detail}</p>
                    </div>
                    <span className="font-mono text-xs px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-slate-200 shrink-0 self-start sm:self-center">
                      {sig.status === 'unavailable' ? 'N/A' : `${sig.score} / 100`}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2.5 rounded-lg bg-slate-900/70 border border-slate-800 p-3.5 text-xs text-slate-400">
                <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  Once trained PyTorch/ONNX models are integrated into{' '}
                  <code className="font-mono text-cyan-300">backend/app/services/inference_pipeline.py</code>, this interface switches transparently from sample walkthrough data to real backend inference responses.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
