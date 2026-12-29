import { ImplementationStatus, SecurityDecision } from '../types/voxshield'

export const PROJECT_META = {
  name: 'VoxShield AI',
  title: 'AI-Powered Real-Time Detection and Prevention of Voice Cloning Impersonation Attacks',
  tagline: 'DETECT. VERIFY. PREVENT.',
  coreMessage: "Your Voice Can Be Cloned. Your Identity Shouldn't Be.",
  altHeadline: 'When Every Voice Can Sound Real, Trust Needs Verification.',
  finalStatement: 'VoxShield AI — When a Voice Can Be Cloned, Trust Must Be Verified.',
  team: 'Team Alphax',
  contactName: 'Yashasvi Singh',
  contactEmail: 'yashasvis274@gmail.com',
  department: 'Cyber Security',
  category: 'Software',
  theme: 'AI Cybersecurity',
}

export interface PipelineStage {
  step: string
  key: string
  title: string
  summary: string
  details: string[]
  status: ImplementationStatus
  latencyTargetNote: string
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: '01',
    key: 'INGEST',
    title: 'Voice Input',
    summary: 'Microphone capture, call recording ingestion, or uploaded audio stream validation.',
    details: [
      'Client-side MIME type, size, and duration validation',
      'Browser MediaRecorder capture & local Web Audio preview',
      'FastAPI multipart upload endpoint scaffold',
    ],
    status: 'implemented',
    latencyTargetNote: 'Planned budget: < 50 ms ingest overhead',
  },
  {
    step: '02',
    key: 'SIGNAL',
    title: 'Audio Processing',
    summary: 'Audio cleaning, resampling, segmentation, normalization, and Voice Activity Detection (VAD).',
    details: [
      'Resampling to consistent target rate (e.g., 16 kHz mono)',
      'Noise floor estimation and amplitude normalization',
      'VAD filtering to strip extended silence prior to inference',
    ],
    status: 'planned',
    latencyTargetNote: 'Proposed DSP preprocessing stage',
  },
  {
    step: '03',
    key: 'AI ENSEMBLE',
    title: 'AI Synthetic Detection',
    summary: 'Analyze spectrogram features and speech representations to flag possible synthetic generation.',
    details: [
      'Log-mel / LFCC / raw waveform acoustic feature extraction',
      'Multi-model ensemble planned via PyTorch & ONNX Runtime',
      'Output calibrated spoof-likelihood signal with uncertainty note',
    ],
    status: 'planned',
    latencyTargetNote: 'Requires trained & validated model weights',
  },
  {
    step: '04',
    key: 'SPEAKER',
    title: 'Speaker Verification',
    summary: 'Compare speaker embeddings against a consented reference voiceprint when available.',
    details: [
      'Optional identity consistency scoring via cosine distance',
      'Graceful N/A fallback when no reference voice is enrolled',
      'Resistant to presenting missing data as false confidence',
    ],
    status: 'planned',
    latencyTargetNote: 'Activated only with enrolled reference voice',
  },
  {
    step: '05',
    key: 'RISK ENGINE',
    title: 'Contextual Risk Engine',
    summary: 'Fuse authenticity signals, speaker consistency, conversation context, and action intent.',
    details: [
      'Weights requested action severity (e.g., wire transfer vs greeting)',
      'Flags coercion cues, urgency pressure, and channel mismatch',
      'Produces explainable component scores instead of opaque labels',
    ],
    status: 'demo-only',
    latencyTargetNote: 'Rule-based fusion demonstrated with sample data',
  },
  {
    step: '06',
    key: 'ACTION',
    title: 'Policy & Action Layer',
    summary: 'Convert fused risk assessment into clear, actionable security decisions.',
    details: [
      'ALLOW — low risk interaction proceeds with passive logging',
      'VERIFY — step-up out-of-band authentication requested',
      'WARN / HOLD — alert listener or pause high-risk transaction',
    ],
    status: 'demo-only',
    latencyTargetNote: 'Decision UI implemented; enterprise webhooks planned',
  },
]

export interface TechItem {
  name: string
  category: 'Programming & AI' | 'Audio Intelligence' | 'Backend' | 'Frontend'
  purpose: string
  status: ImplementationStatus
}

export const TECH_STACK: TechItem[] = [
  {
    name: 'Python',
    category: 'Programming & AI',
    purpose: 'Core language for backend API scaffold and planned ML training/inference pipelines.',
    status: 'implemented',
  },
  {
    name: 'PyTorch',
    category: 'Programming & AI',
    purpose: 'Planned framework for training and evaluating deepfake speech detection and speaker verification models.',
    status: 'planned',
  },
  {
    name: 'ONNX Runtime',
    category: 'Programming & AI',
    purpose: 'Planned model export and optimized inference runtime for lower latency on CPU/GPU deployments.',
    status: 'planned',
  },
  {
    name: 'Deep Learning Ensembles',
    category: 'Programming & AI',
    purpose: 'Proposed combination of complementary acoustic & self-supervised representations for unseen attack robustness.',
    status: 'planned',
  },
  {
    name: 'Web Audio API / DSP',
    category: 'Audio Intelligence',
    purpose: 'Client-side waveform decoding, metadata inspection, and live playback; backend DSP preprocessing planned.',
    status: 'implemented',
  },
  {
    name: 'Spectrogram Analysis',
    category: 'Audio Intelligence',
    purpose: 'Proposed time-frequency feature extraction (Mel, LFCC, CQT) to detect vocoder artifacts.',
    status: 'planned',
  },
  {
    name: 'Voice Activity Detection',
    category: 'Audio Intelligence',
    purpose: 'Planned segmentation step to isolate active speech from silence and background interference.',
    status: 'planned',
  },
  {
    name: 'Speaker Embeddings',
    category: 'Audio Intelligence',
    purpose: 'Planned identity consistency check comparing incoming speech against consented reference embeddings.',
    status: 'planned',
  },
  {
    name: 'FastAPI',
    category: 'Backend',
    purpose: 'Async REST API skeleton with Pydantic validation, CORS, health checks, and clean inference hooks.',
    status: 'implemented',
  },
  {
    name: 'REST APIs',
    category: 'Backend',
    purpose: 'Typed HTTP contract connecting frontend upload/demo flows to backend validation and future inference services.',
    status: 'implemented',
  },
  {
    name: 'PostgreSQL',
    category: 'Backend',
    purpose: 'Planned persistent store for audit logs, risk policy configurations, and consented metadata (never raw audio by default).',
    status: 'planned',
  },
  {
    name: 'Redis',
    category: 'Backend',
    purpose: 'Optional planned layer for rate limiting, short-lived session state, and async inference task queuing.',
    status: 'planned',
  },
  {
    name: 'React 19',
    category: 'Frontend',
    purpose: 'Component-based interactive UI powering all 11 pages, dashboards, and client-side demo flows.',
    status: 'implemented',
  },
  {
    name: 'TypeScript',
    category: 'Frontend',
    purpose: 'End-to-end type safety across scenarios, API contracts, audio metadata, and UI state.',
    status: 'implemented',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    purpose: 'Responsive dark cybersecurity design system with precision grids, glass panels, and accessible contrast.',
    status: 'implemented',
  },
  {
    name: 'Recharts & Framer Motion',
    category: 'Frontend',
    purpose: 'Interactive signal timelines, radial gauges, smooth section reveals, and reduced-motion-aware transitions.',
    status: 'implemented',
  },
]

export interface ApplicationScenario {
  id: string
  sector: string
  title: string
  problem: string
  attackScenario: string
  howVoxShieldHelps: string
  recommendedAction: SecurityDecision
  actionExplanation: string
}

export const APPLICATION_SCENARIOS: ApplicationScenario[] = [
  {
    id: 'banking-upi',
    sector: 'Financial Services',
    title: 'Banking & UPI Fraud Protection',
    problem: 'Voice-authorized payment instructions and social engineering calls exploit speed and user trust before traditional fraud checks trigger.',
    attackScenario: 'A caller imitates a bank representative or known business partner urging immediate transfer to a "verification account" via UPI or IMPS.',
    howVoxShieldHelps: 'Analyzes acoustic anomalies alongside transaction urgency and flags irreversible payment requests for independent confirmation.',
    recommendedAction: 'HOLD',
    actionExplanation: 'Pause high-value or abnormal payment approvals until verified via banking app MFA or official callback.',
  },
  {
    id: 'enterprise-bec',
    sector: 'Corporate Security',
    title: 'CEO / CFO Impersonation Prevention',
    problem: 'Executives have abundant public speech online (keynotes, podcasts, earnings calls), lowering the barrier to cloning their voices.',
    attackScenario: 'An attacker spoofs a CFO on VoIP instructing finance staff to clear an urgent confidential vendor invoice while bypassing ERP workflow.',
    howVoxShieldHelps: 'Fuses synthetic detection with executive speaker consistency (when enrolled) and high-severity approval-bypass intent cues.',
    recommendedAction: 'HOLD',
    actionExplanation: 'Block off-policy fund release and require dual authorization through pre-verified corporate channels.',
  },
  {
    id: 'family-scams',
    sector: 'Consumer Protection',
    title: 'Family Emergency Scams',
    problem: 'Emotional panic overrides rational scrutiny during fabricated distress, arrest, or accident calls using cloned relatives’ voices.',
    attackScenario: 'A distressed caller mimicking a student or relative pleads for immediate funds and tells the listener not to call other family members.',
    howVoxShieldHelps: 'Flags urgency + secrecy intent patterns alongside available audio signals, prompting a calm pause even when telephony quality limits AI confidence.',
    recommendedAction: 'WARN',
    actionExplanation: 'Display a prominent alert recommending hanging up and dialing the family member’s saved contact number.',
  },
  {
    id: 'customer-support',
    sector: 'Contact Centers',
    title: 'Customer Support Identity Verification',
    problem: 'Knowledge-based questions and familiar voices alone cannot defend account takeover requests targeting MFA resets or SIM swaps.',
    attackScenario: 'A fraudster attempts to pass telephone verification with a cloned customer voice under simulated background noise to change a recovery phone number.',
    howVoxShieldHelps: 'Provides agents with a risk-aware signal rather than a binary pass/fail, automatically recommending step-up authentication when confidence is borderline.',
    recommendedAction: 'VERIFY',
    actionExplanation: 'Require passkey, app-push confirmation, or alternate multi-factor check before changing account credentials.',
  },
  {
    id: 'public-services',
    sector: 'Civic & Institutional',
    title: 'Public Service Impersonation Prevention',
    problem: 'Scammers impersonate law enforcement, regulators, or civic officials using authoritative synthesized voices to intimidate citizens.',
    attackScenario: 'An automated or cloned voice claims a legal warrant or penalty requires immediate digital settlement over the phone.',
    howVoxShieldHelps: 'Supports public-awareness and hotline screening workflows by combining suspicious acoustic cues with coercive payment/threat context.',
    recommendedAction: 'WARN',
    actionExplanation: 'Notify the citizen that official agencies do not demand instant phone payments and advise verifying via official portals.',
  },
]

export interface ResearchReference {
  title: string
  organization: string
  url: string
  category: string
  summary: string
}

export const RESEARCH_REFERENCES: ResearchReference[] = [
  {
    title: 'ASVspoof 2021 Challenge',
    organization: 'ASVspoof Consortium',
    url: 'https://www.asvspoof.org',
    category: 'Benchmark Dataset',
    summary: 'Community challenge advancing countermeasures for logical access (LA), physical access (PA), and speech deepfake (DF) detection under realistic codecs and channels.',
  },
  {
    title: 'ASVspoof 5 Evaluation Plan & Series',
    organization: 'ASVspoof Consortium',
    url: 'https://www.asvspoof.org',
    category: 'Benchmark Dataset',
    summary: 'Next-generation benchmark evaluating spoof detection robustness against modern neural TTS, voice conversion, adversarial attacks, and crowdsourced acoustic conditions.',
  },
  {
    title: 'FTC Voice Cloning Challenge & Consumer Guidance',
    organization: 'Federal Trade Commission (USA)',
    url: 'https://www.ftc.gov',
    category: 'Policy & Prevention',
    summary: 'Public initiative highlighting technical and systemic defenses—upstream prevention, real-time monitoring, and post-use evaluation—against AI voice cloning harms.',
  },
  {
    title: 'FTC ReportFraud Consumer Resource',
    organization: 'Federal Trade Commission (USA)',
    url: 'https://reportfraud.ftc.gov',
    category: 'Incident Reporting',
    summary: 'Guidance and reporting portal tracking impersonation and emerging AI-assisted fraud scenarios affecting consumers.',
  },
  {
    title: 'FBI IC3 Advisories on Synthetic Media & Impersonation',
    organization: 'FBI Internet Crime Complaint Center',
    url: 'https://www.ic3.gov',
    category: 'Threat Advisory',
    summary: 'Public service announcements warning citizens and organizations about social engineering schemes using synthetic audio and cloned voices.',
  },
  {
    title: 'NIST Media Forensics & Deepfake Evaluation Initiatives',
    organization: 'National Institute of Standards and Technology',
    url: 'https://www.nist.gov',
    category: 'Standards & Forensics',
    summary: 'Measurement science, forensic benchmarking, and trustworthy evaluation frameworks for distinguishing authentic media from AI-generated content.',
  },
]

export interface EvaluationMetric {
  code: string
  name: string
  definition: string
  direction: string
  statusLabel: 'Proposed Metric' | 'Pending Testing' | 'Future Research Target'
  measuredValue: string
}

export const EVALUATION_METRICS: EvaluationMetric[] = [
  {
    code: 'EER',
    name: 'Equal Error Rate',
    definition: 'Threshold point where False Acceptance Rate (FAR) equals False Rejection Rate (FRR). Lower indicates stronger separation.',
    direction: 'Lower is better',
    statusLabel: 'Proposed Metric',
    measuredValue: 'Not yet measured',
  },
  {
    code: 'FAR',
    name: 'False Acceptance Rate',
    definition: 'Proportion of synthetic/spoofed utterances mistakenly classified as authentic human speech.',
    direction: 'Lower is better',
    statusLabel: 'Proposed Metric',
    measuredValue: 'Not yet measured',
  },
  {
    code: 'FRR',
    name: 'False Rejection Rate',
    definition: 'Proportion of genuine human speech mistakenly flagged as suspicious or synthetic.',
    direction: 'Lower is better',
    statusLabel: 'Proposed Metric',
    measuredValue: 'Not yet measured',
  },
  {
    code: 'min-DCF / t-DCF',
    name: 'Detection Cost Functions',
    definition: 'Cost-weighted evaluation reflecting real-world asymmetric consequences when integrated with speaker verification.',
    direction: 'Lower is better',
    statusLabel: 'Pending Testing',
    measuredValue: 'Planned for benchmark run',
  },
  {
    code: 'LATENCY',
    name: 'Inference Latency (p50 / p95)',
    definition: 'Wall-clock time per audio segment across preprocessing, acoustic inference, and risk policy fusion.',
    direction: 'Lower is better',
    statusLabel: 'Future Research Target',
    measuredValue: 'Target pending hardware baseline',
  },
  {
    code: 'OOD',
    name: 'Unseen TTS / VC Robustness',
    definition: 'Generalization against speech generators, codecs, and languages excluded from the training split.',
    direction: 'Higher stability',
    statusLabel: 'Future Research Target',
    measuredValue: 'Planned cross-corpus evaluation',
  },
]

export interface TeamMember {
  slot: string
  name: string
  isPlaceholder: boolean
  roleCategory: string
  responsibilities: string[]
  skills: string[]
  linkedinPlaceholder: string
  githubPlaceholder: string
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    slot: '01',
    name: '[Team Member Name — Placeholder]',
    isPlaceholder: true,
    roleCategory: 'Project Leadership & Integration',
    responsibilities: [
      'System architecture alignment & project scoping',
      'Cross-module integration across frontend, API, and research tracks',
      'Evaluation planning & technical presentation leadership',
    ],
    skills: ['System Architecture', 'Product Strategy', 'Python', 'API Design'],
    linkedinPlaceholder: 'LinkedIn URL pending',
    githubPlaceholder: 'GitHub URL pending',
  },
  {
    slot: '02',
    name: '[Team Member Name — Placeholder]',
    isPlaceholder: true,
    roleCategory: 'AI Voice Detection',
    responsibilities: [
      'Synthetic speech detection literature review (ASVspoof benchmarks)',
      'Model selection, training pipeline design, and calibration',
      'Generalization testing against unseen TTS/VC generators',
    ],
    skills: ['PyTorch', 'Deep Learning', 'ONNX', 'Model Evaluation'],
    linkedinPlaceholder: 'LinkedIn URL pending',
    githubPlaceholder: 'GitHub URL pending',
  },
  {
    slot: '03',
    name: '[Team Member Name — Placeholder]',
    isPlaceholder: true,
    roleCategory: 'Audio Processing & Speaker Verification',
    responsibilities: [
      'DSP preprocessing, resampling, normalization, and VAD pipelines',
      'Spectrogram feature engineering (Mel, LFCC)',
      'Speaker embedding verification workflow design',
    ],
    skills: ['Audio DSP', 'Spectrograms', 'VAD', 'Speaker Biometrics'],
    linkedinPlaceholder: 'LinkedIn URL pending',
    githubPlaceholder: 'GitHub URL pending',
  },
  {
    slot: '04',
    name: '[Team Member Name — Placeholder]',
    isPlaceholder: true,
    roleCategory: 'Backend & Risk Engine',
    responsibilities: [
      'FastAPI service architecture and upload validation',
      'Contextual risk fusion rules & ALLOW/VERIFY/WARN/HOLD policy layer',
      'Database schema planning & security controls',
    ],
    skills: ['FastAPI', 'REST APIs', 'PostgreSQL', 'Security Engineering'],
    linkedinPlaceholder: 'LinkedIn URL pending',
    githubPlaceholder: 'GitHub URL pending',
  },
  {
    slot: '05',
    name: '[Team Member Name — Placeholder]',
    isPlaceholder: true,
    roleCategory: 'Frontend & Dashboard',
    responsibilities: [
      'Responsive UI/UX design system and multi-page web platform',
      'Interactive demo dashboard & Web Audio API waveform integration',
      'Accessibility, motion preferences, and state handling',
    ],
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Data Visualization'],
    linkedinPlaceholder: 'LinkedIn URL pending',
    githubPlaceholder: 'GitHub URL pending',
  },
  {
    slot: '06',
    name: '[Team Member Name — Placeholder]',
    isPlaceholder: true,
    roleCategory: 'Testing, Research & Documentation',
    responsibilities: [
      'Threat modeling, privacy analysis, and limitations documentation',
      'Benchmark metric planning (EER, FAR, FRR, t-DCF)',
      'End-to-end QA testing and technical documentation',
    ],
    skills: ['QA Testing', 'Cybersecurity Research', 'Technical Writing', 'Compliance'],
    linkedinPlaceholder: 'LinkedIn URL pending',
    githubPlaceholder: 'GitHub URL pending',
  },
]
