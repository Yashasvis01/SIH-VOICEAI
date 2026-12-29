import { useEffect, useRef } from 'react'

interface HeroWaveformProps {
  className?: string
  intensity?: number
}

/**
 * Lightweight edge-to-edge animated symmetric audio waveform canvas
 * designed to sit directly behind the hero 3D VoxShield emblem.
 * Automatically renders a static frame when prefers-reduced-motion is enabled.
 */
export function HeroWaveform({ className = '', intensity = 1 }: HeroWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animationFrameId = 0
    let phase = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      const rect = canvas.getBoundingClientRect()
      const width = rect.width
      const height = rect.height
      const centerY = height / 2

      ctx.clearRect(0, 0, width, height)

      // Subtle center baseline
      const lineGrad = ctx.createLinearGradient(0, 0, width, 0)
      lineGrad.addColorStop(0, 'rgba(34, 211, 238, 0)')
      lineGrad.addColorStop(0.2, 'rgba(59, 130, 246, 0.25)')
      lineGrad.addColorStop(0.5, 'rgba(34, 211, 238, 0.55)')
      lineGrad.addColorStop(0.8, 'rgba(139, 92, 246, 0.25)')
      lineGrad.addColorStop(1, 'rgba(139, 92, 246, 0)')
      ctx.strokeStyle = lineGrad
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, centerY)
      ctx.lineTo(width, centerY)
      ctx.stroke()

      // Draw symmetric organic vertical waveform bars (inspired by crisp studio spectrograms)
      const barStep = width < 640 ? 4 : 5
      const barWidth = width < 640 ? 1.8 : 2.2
      const barCount = Math.floor(width / barStep)

      for (let i = 0; i < barCount; i++) {
        const x = i * barStep
        const norm = i / barCount // 0 -> 1
        // Smooth edge fade
        const edgeFade = Math.sin(norm * Math.PI)
        // Slight dip directly behind center shield so flanks glow dramatically
        const distFromCenter = Math.abs(norm - 0.5) * 2
        const centerWindow = 0.28 + 0.72 * Math.min(1, Math.pow(distFromCenter / 0.36, 1.3))

        const wave1 = Math.sin(norm * 24 + phase * 1.4)
        const wave2 = Math.sin(norm * 53 - phase * 2.1) * 0.55
        const wave3 = Math.cos(norm * 13 + phase * 0.8) * 0.45
        const pulse = Math.abs(wave1 + wave2 + wave3) / 2.0

        // Pseudo-random harmonic peaks for realistic speech cadence
        const cadence = 0.35 + 0.65 * Math.abs(Math.sin(i * 0.21 + phase * 0.65))
        const amp = Math.max(2, pulse * cadence * edgeFade * centerWindow * (height * 0.44) * intensity)

        // Color blend across width: cyan -> white/blue -> electric violet
        const barGrad = ctx.createLinearGradient(0, centerY - amp, 0, centerY + amp)
        if (norm < 0.45) {
          barGrad.addColorStop(0, 'rgba(34, 211, 238, 0.08)')
          barGrad.addColorStop(0.5, `rgba(186, 230, 253, ${0.28 + 0.48 * edgeFade * centerWindow})`)
          barGrad.addColorStop(1, 'rgba(59, 130, 246, 0.08)')
        } else if (norm > 0.55) {
          barGrad.addColorStop(0, 'rgba(139, 92, 246, 0.08)')
          barGrad.addColorStop(0.5, `rgba(191, 219, 254, ${0.28 + 0.48 * edgeFade * centerWindow})`)
          barGrad.addColorStop(1, 'rgba(34, 211, 238, 0.08)')
        } else {
          barGrad.addColorStop(0, 'rgba(34, 211, 238, 0.04)')
          barGrad.addColorStop(0.5, 'rgba(34, 211, 238, 0.32)')
          barGrad.addColorStop(1, 'rgba(34, 211, 238, 0.04)')
        }

        ctx.fillStyle = barGrad
        ctx.fillRect(x, centerY - amp, barWidth, amp * 2)
      }

      if (!reducedMotion) {
        phase += 0.018
        animationFrameId = requestAnimationFrame(draw)
      }
    }

    resize()
    draw()

    const handleResize = () => {
      resize()
      if (reducedMotion) draw()
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationFrameId) cancelAnimationFrame(animationFrameId)
    }
  }, [intensity])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block w-full h-full ${className}`}
    />
  )
}
