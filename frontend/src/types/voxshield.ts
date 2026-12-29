export type SecurityDecision = 'ALLOW' | 'VERIFY' | 'WARN' | 'HOLD'

export type ImplementationStatus = 'implemented' | 'demo-only' | 'planned'

export interface SignalMetric {
  label: string
  score: number // 0 - 100
  status: 'normal' | 'caution' | 'critical' | 'unavailable'
  detail: string
}

export interface TimelinePoint {
  timeSec: string
  authenticity: number
  risk: number
  energy: number
}

export interface AnalysisEvent {
  timestamp: string
  stage: string
  message: string
  severity: 'info' | 'warning' | 'critical' | 'success'
}

export interface DemoScenario {
  id: string
  title: string
  category: string
  shortDescription: string
  durationLabel: string
  sampleRate: string
  channels: string
  codec: string
  contextNote: string
  decision: SecurityDecision
  isSampleData: true
  scores: {
    voiceAuthenticity: number // Higher = more likely human/natural
    speakerConsistency: number | null // null when no reference voice enrolled
    contextualRisk: number // Higher = riskier request/context
    overallRisk: number // Higher = overall risk
  }
  signals: SignalMetric[]
  timeline: TimelinePoint[]
  explanation: string
  recommendation: string
  events: AnalysisEvent[]
  spectralFlags: string[]
}

export interface AudioFileMetadata {
  name: string
  sizeBytes: number
  type: string
  durationSec: number | null
  sampleRate: number | null
  channels: number | null
  source: 'upload' | 'microphone'
}

export interface BackendHealthStatus {
  connected: boolean
  modelLoaded: boolean
  message: string
  endpoint: string
}
