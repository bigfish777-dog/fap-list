import Link from 'next/link'
import { ReactNode } from 'react'

interface LegalPadLayoutProps {
  children: ReactNode
  title?: string
  subtitle?: string
  nav?: ReactNode
}

export function LegalPadLayout({ children, title, subtitle, nav }: LegalPadLayoutProps) {
  return (
    <div className="min-h-screen" style={{ background: 'var(--paper)' }}>
      {/* Top binding strip */}
      <div style={{ height: '12px', background: '#e8c84a', borderBottom: '2px solid #c9a830' }} />

      {/* Header holes row */}
      <div className="flex items-center gap-0 px-4 py-2" style={{ borderBottom: '1px solid var(--rule)' }}>
        {[0,1,2].map(i => (
          <div key={i} style={{
            width: '20px', height: '20px',
            borderRadius: '50%',
            background: 'var(--paper)',
            border: '2px solid var(--rule)',
            boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.15)',
            marginRight: '40px',
          }} />
        ))}
        <div className="flex-1 flex items-center justify-between">
          <Link href="/" style={{ fontFamily: 'Fraunces, serif', fontSize: '22px', fontWeight: 700, color: 'var(--ink)', textDecoration: 'none' }}>
            FAP List
          </Link>
          {nav}
        </div>
      </div>

      {/* Main content area */}
      <div className="margined ruled" style={{ minHeight: 'calc(100vh - 80px)', paddingLeft: '72px', paddingRight: '24px', paddingTop: '24px', paddingBottom: '48px' }}>
        {(title || subtitle) && (
          <div style={{ marginBottom: '32px', paddingBottom: '8px', borderBottom: '2px solid var(--rule)' }}>
            {title && <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: '32px', fontWeight: 700, marginBottom: '4px', lineHeight: '1.2' }}>{title}</h1>}
            {subtitle && <p style={{ color: 'var(--ink-light)', fontSize: '15px' }}>{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </div>
  )
}
