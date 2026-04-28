import { useEffect, useRef, useState } from 'react'
import styles from './AnimatedChartCard.module.scss'

// ── useCountUp ─────────────────────────────────────────────────────────────
function useCountUp(target: number, decimals: number, triggered: boolean, duration = 2000) {
  const [value, setValue] = useState(0)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    if (!triggered) return
    const start = performance.now()
    function tick(now: number) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
      setValue(parseFloat((eased * target).toFixed(decimals)))
      if (progress < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [triggered, target, decimals, duration])

  return value
}

// ── AnimatedLineChart ──────────────────────────────────────────────────────
function AnimatedLineChart({
  points,
  color,
  progress,
}: {
  points: number[]
  color: string
  progress: number
}) {
  const W = 592
  const H = 185
  const pad = 8
  const totalPts = points.length
  const visibleCount = Math.max(2, Math.round(progress * totalPts))
  const visible = points.slice(0, visibleCount)

  function toX(i: number) {
    return pad + (i / (totalPts - 1)) * (W - pad * 2)
  }
  function toY(v: number) {
    return H - pad - v * (H - pad * 2)
  }

  let linePath = `M ${toX(0)} ${toY(visible[0])}`
  for (let i = 1; i < visible.length; i++) {
    const x0 = toX(i - 1), y0 = toY(visible[i - 1])
    const x1 = toX(i), y1 = toY(visible[i])
    const cpx = (x0 + x1) / 2
    linePath += ` C ${cpx} ${y0}, ${cpx} ${y1}, ${x1} ${y1}`
  }

  const lastX = toX(visible.length - 1)
  const lastY = toY(visible[visible.length - 1])
  const areaPath = `${linePath} L ${lastX} ${H} L ${toX(0)} ${H} Z`
  const gradId = `grad-${color.replace('#', '')}-${Math.round(progress * 100)}`

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      height="100%"
      aria-hidden="true"
      style={{ display: 'block', overflow: 'visible' }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.25 * progress} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {progress > 0.05 && (
        <circle
          cx={lastX}
          cy={lastY}
          r={4}
          fill={color}
          opacity={Math.min(1, progress * 3)}
        />
      )}
    </svg>
  )
}

// ── AnimatedChartCard ──────────────────────────────────────────────────────
export type AnimatedChartCardProps = {
  value: number
  prefix?: string
  suffix?: string
  decimals: number
  label: string
  color?: string
  points: number[]
  triggered: boolean
  cardClassName?: string
}

export function AnimatedChartCard({
  value,
  prefix = '',
  suffix = '',
  decimals,
  label,
  color = '#0066f6',
  points,
  triggered,
  cardClassName = '',
}: AnimatedChartCardProps) {
  const count = useCountUp(value, decimals, triggered)
  const progress = triggered ? Math.min(count / value, 1) : 0

  return (
    <div className={[styles.card, cardClassName].filter(Boolean).join(' ')}>
      <div className={styles.meta}>
        <span className={styles.value}>
          {prefix}{count.toFixed(decimals)}{suffix}
        </span>
        <span className={styles.label}>{label}</span>
      </div>
      <div className={styles.svgWrap}>
        <AnimatedLineChart points={points} color={color} progress={progress} />
      </div>
    </div>
  )
}

// ── useChartTrigger ────────────────────────────────────────────────────────
// Attach to a section ref — fires once when 25% of the element is visible
export function useChartTrigger() {
  const [triggered, setTriggered] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTriggered(true) },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, triggered }
}
