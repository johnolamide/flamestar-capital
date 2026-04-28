import type { ReactNode } from 'react'
import styles from './Badge.module.scss'

type Props = {
  children: ReactNode
  className?: string
}

function Badge({ children, className = '' }: Props) {
  return (
    <span className={[styles.badge, className].filter(Boolean).join(' ')}>
      {children}
    </span>
  )
}

export default Badge
