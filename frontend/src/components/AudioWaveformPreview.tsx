import { useEffect, useRef } from 'react'

interface AudioWaveformPreviewProps {
  peaks: number[]
  progress?: number // 0 to 1 playback cursor
  accentColor?: string
  height?: number
}

/**
 * Renders decoded waveform peaks from an actual uploaded/recorded audio file
 * using Web Audio API peaks (never fabricated when real audio is loaded).
 */
export function AudioWaveformPreview({
  peaks,
  progress = 0,
  accentColor = '#22D3EE',
  height = 88,
}: AudioWaveformPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const rect = canvas.getBoundingClientRect()
    const w = Math.max(1, rect.width)
    const h = Math.max(1, height)
    canvas.width = Math.floor(w * dpr)
    canvas.height = Math.floor(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    ctx.clearRect(0, 0, w, h)
    const midY = h / 2

    // Center guide line
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(0, midY)
    ctx.lineTo(w, midY)
    ctx.stroke()

    if (!peaks.length) return

    const barGap = 2
    const barWidth = Math.max(2, (w - barGap * peaks.length) / peaks.length)

    peaks.forEach((peak, idx) => {
      const x = idx * (barWidth + barGap)
      const normalizedX = idx / peaks.length
      const barH = Math.max(3, Math.min(1, peak) * (h * 0.86))
      const played = normalizedX <= progress

      ctx.fillStyle = played ? accentColor : 'rgba(148, 163, 184, 0.38)'
      ctx.beginPath()
      ctx.roundRect(x, midY - barH / 2, barWidth, barH, 1.5)
      ctx.fill()
    })
  }, [peaks, progress, accentColor, height])

  return (
    <canvas
      ref={canvasRef}
      style={{ height }}
      className="w-full block rounded-lg"
      aria-label="Audio waveform visualization"
      role="img"
    />
  )
}
