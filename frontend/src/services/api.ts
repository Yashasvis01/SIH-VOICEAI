import { BackendHealthStatus } from '../types/voxshield'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, '') || 'http://localhost:8000'

export const ALLOWED_AUDIO_EXTENSIONS = ['.wav', '.mp3', '.ogg', '.m4a', '.webm', '.flac']
export const MAX_AUDIO_SIZE_BYTES = 15 * 1024 * 1024 // 15 MB

export function validateAudioFile(file: File): string | null {
  const lower = file.name.toLowerCase()
  const validExt = ALLOWED_AUDIO_EXTENSIONS.some((ext) => lower.endsWith(ext))
  const validMime = file.type.startsWith('audio/') || file.type === 'video/webm'

  if (!validExt && !validMime) {
    return `Unsupported file format. Accepted formats: ${ALLOWED_AUDIO_EXTENSIONS.join(', ')}.`
  }

  if (file.size === 0) {
    return 'The selected file is empty. Please choose a valid audio recording.'
  }

  if (file.size > MAX_AUDIO_SIZE_BYTES) {
    return `File exceeds the ${(MAX_AUDIO_SIZE_BYTES / (1024 * 1024)).toFixed(0)} MB limit for this demo interface.`
  }

  return null
}

/**
 * Checks whether the optional local FastAPI backend is reachable and whether a real ML model is loaded.
 * Returns a transparent status object so the UI never fakes live AI inference.
 */
export async function checkBackendHealth(): Promise<BackendHealthStatus> {
  const endpoint = `${API_BASE_URL}/api/v1/health`
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 2500)
    const response = await fetch(endpoint, { signal: controller.signal })
    clearTimeout(timeoutId)

    if (!response.ok) {
      return {
        connected: false,
        modelLoaded: false,
        message: `Backend responded with HTTP ${response.status}. Operating in Illustrative Demo Mode.`,
        endpoint,
      }
    }

    const data = (await response.json()) as {
      status?: string
      model_loaded?: boolean
      mode?: string
    }

    return {
      connected: true,
      modelLoaded: Boolean(data.model_loaded),
      message: data.model_loaded
        ? 'Connected to FastAPI backend with model loaded.'
        : 'Connected to FastAPI backend scaffold (no trained model loaded yet — analysis returns 501 / Demo Mode).',
      endpoint,
    }
  } catch {
    return {
      connected: false,
      modelLoaded: false,
      message: 'Optional FastAPI backend not reachable locally. Using clearly labelled Illustrative Demo Mode.',
      endpoint,
    }
  }
}

export async function submitAudioToBackend(file: File): Promise<{
  ok: boolean
  status: number
  detail: string
}> {
  const formData = new FormData()
  formData.append('audio', file)

  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/analyze`, {
      method: 'POST',
      body: formData,
    })

    const body = await response.json().catch(() => ({}))
    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        detail:
          (body as { detail?: string; message?: string }).detail ||
          (body as { message?: string }).message ||
          `Server returned status ${response.status}.`,
      }
    }

    return {
      ok: true,
      status: response.status,
      detail: 'Audio validated by backend.',
    }
  } catch {
    return {
      ok: false,
      status: 0,
      detail: 'Unable to reach FastAPI server. Make sure the backend is running or use Illustrative Demo Mode.',
    }
  }
}
