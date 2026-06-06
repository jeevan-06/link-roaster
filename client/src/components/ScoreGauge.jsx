import { useEffect, useState } from 'react'

const SCORE_CONFIGS = {
  hype: {
    label: 'HYPE',
    color: (v) => v > 70 ? '#E8420A' : v > 40 ? '#D4A017' : '#2C5F2E',
    description: (v) => v > 70 ? 'Dangerously Overhyped' : v > 40 ? 'Moderately Inflated' : 'Grounded',
  },
  credibility: {
    label: 'CRED',
    color: (v) => v > 70 ? '#2C5F2E' : v > 40 ? '#D4A017' : '#E8420A',
    description: (v) => v > 70 ? 'Trustworthy' : v > 40 ? 'Questionable' : 'Sketchy',
  },
  readability: {
    label: 'READ',
    color: (v) => v > 70 ? '#2C5F2E' : v > 40 ? '#D4A017' : '#E8420A',
    description: (v) => v > 70 ? 'Crystal Clear' : v > 40 ? 'Decent' : 'Dense',
  },
}

export default function ScoreGauge({ type, value }) {
  const [displayed, setDisplayed] = useState(0)
  const config = SCORE_CONFIGS[type]

  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayed(value)
    }, 300)
    return () => clearTimeout(timer)
  }, [value])

  const color = config.color(value)

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-ash/80 tracking-widest">{config.label}</span>
        <span className="font-mono text-xs font-bold" style={{ color }}>
          {value}
        </span>
      </div>
      <div className="score-bar">
        <div
          className="score-fill"
          style={{
            width: `${displayed}%`,
            background: color,
            transition: 'width 1s ease-out',
          }}
        />
      </div>
      <span className="font-mono text-xs text-ash/50">{config.description(value)}</span>
    </div>
  )
}
