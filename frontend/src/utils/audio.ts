/**
 * Uses the browser's Web Audio API to decode an actual uploaded or recorded audio blob
 * into real metadata and normalized waveform peaks for visual preview.
 */
export async function decodeAudioForPreview(
  blob: Blob,
  barCount = 96
): Promise<{
  peaks: number[]
  durationSec: number
  sampleRate: number
  channels: number
}> {
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  if (!AudioCtx) {
    throw new Error('Web Audio API is not supported in this browser.')
  }

  const arrayBuffer = await blob.arrayBuffer()
  const audioCtx = new AudioCtx()
  try {
    const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer)
    const rawData = audioBuffer.getChannelData(0)
    const blockSize = Math.max(1, Math.floor(rawData.length / barCount))
    const peaks: number[] = []
    let maxPeak = 0

    for (let i = 0; i < barCount; i++) {
      const start = i * blockSize
      let sum = 0
      const end = Math.min(rawData.length, start + blockSize)
      for (let j = start; j < end; j++) {
        const val = Math.abs(rawData[j])
        if (val > sum) sum = val
      }
      peaks.push(sum)
      if (sum > maxPeak) maxPeak = sum
    }

    const normalized = maxPeak > 0 ? peaks.map((p) => p / maxPeak) : peaks
    return {
      peaks: normalized,
      durationSec: audioBuffer.duration,
      sampleRate: audioBuffer.sampleRate,
      channels: audioBuffer.numberOfChannels,
    }
  } finally {
    await audioCtx.close().catch(() => undefined)
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export function formatDuration(seconds: number | null): string {
  if (seconds === null || !Number.isFinite(seconds)) return 'Unknown'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}
