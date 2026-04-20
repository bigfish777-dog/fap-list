'use client'
import { ItemStatus } from '@/lib/types'

interface StatusIconProps {
  status: ItemStatus
  size?: number
}

export function StatusIcon({ status, size = 18 }: StatusIconProps) {
  const s = size

  if (status === 'idea') {
    return (
      <svg width={s} height={s} viewBox="0 0 18 18" className="status-icon" fill="none">
        <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    )
  }

  if (status === 'doing') {
    return (
      <svg width={s} height={s} viewBox="0 0 18 18" className="status-icon" fill="none">
        <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M9 2 A7 7 0 0 1 9 16 Z" fill="currentColor"/>
      </svg>
    )
  }

  if (status === 'done') {
    return (
      <svg width={s} height={s} viewBox="0 0 18 18" className="status-icon ink-spread">
        <circle cx="9" cy="9" r="7" fill="currentColor"/>
        <path d="M5.5 9 L7.5 11.5 L12.5 6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }

  if (status === 'abandoned') {
    return (
      <svg width={s} height={s} viewBox="0 0 18 18" className="status-icon" fill="none">
        <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2"/>
        <line x1="5" y1="9" x2="13" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    )
  }

  return null
}

export const STATUS_LABELS: Record<ItemStatus, string> = {
  idea: 'Idea',
  doing: 'Doing',
  done: 'Done',
  abandoned: 'Abandoned',
}
