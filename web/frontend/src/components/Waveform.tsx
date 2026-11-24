const BAR_COUNT = 56

const heights = Array.from({ length: BAR_COUNT }, (_, index) => {
  const a = Math.sin(index * 0.55) * 0.5 + 0.5
  const b = Math.sin(index * 0.21 + 1.7) * 0.5 + 0.5
  const c = Math.sin(index * 1.31) * 0.2
  return Math.round(9 + (a * 0.55 + b * 0.35 + c * 0.2) * 36)
})

interface WaveformProps {
  progress?: number | null
  dragging?: boolean
  busy?: boolean
}

export function Waveform({ progress = null, dragging = false, busy = false }: WaveformProps) {
  return (
    <div
      className={`waveform${dragging ? ' is-dragging' : ''}${busy ? ' is-busy' : ''}`}
      aria-hidden="true"
    >
      {heights.map((height, index) => {
        const filled = progress !== null && (index + 1) / BAR_COUNT <= progress / 100
        return (
          <span
            key={index}
            className={`waveform-bar${filled ? ' is-filled' : ''}`}
            style={{
              height: `${height}px`,
              animationDelay: `${index * 11}ms`,
            }}
          />
        )
      })}
    </div>
  )
}
