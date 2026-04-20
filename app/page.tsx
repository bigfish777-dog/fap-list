import Link from 'next/link'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import { LegalPadLayout } from '@/components/LegalPadLayout'

export default async function HomePage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  const nav = (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <Link href="/everyone" style={navLink}>Everyone</Link>
      {user ? (
        <Link href="/me" style={{ ...navLink, fontWeight: 600 }}>My List →</Link>
      ) : (
        <Link href="/login" style={{ ...navLink, fontWeight: 600 }}>Sign in →</Link>
      )}
    </div>
  )

  return (
    <LegalPadLayout nav={nav}>
      <div style={{ maxWidth: '600px', margin: '0 auto', paddingTop: '48px' }}>
        <h1 style={{
          fontFamily: 'Fraunces, serif',
          fontSize: 'clamp(36px, 6vw, 64px)',
          fontWeight: 700,
          lineHeight: 1.1,
          marginBottom: '24px',
          color: 'var(--ink)',
        }}>
          What are you<br />
          <em style={{ color: 'var(--margin)' }}>fucking actually</em><br />
          pursuing?
        </h1>
        <p style={{ fontSize: '18px', color: 'var(--ink-light)', lineHeight: 1.7, marginBottom: '40px' }}>
          A public list of things you&apos;re working on, thinking about,<br />
          or have given up on. Honest. No dashboards.
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link href="/login" style={ctaStyle}>
            Claim your list →
          </Link>
          <Link href="/everyone" style={{ ...ctaStyle, background: 'transparent', color: 'var(--ink)', border: '2px solid var(--ink)' }}>
            See what others are doing
          </Link>
        </div>

        <div style={{ marginTop: '80px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {mockItems.map((item, i) => (
            <div key={i} style={{
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
              padding: '12px 0',
              borderBottom: '1px solid var(--rule-faint)',
              animationDelay: `${i * 80}ms`,
            }} className="stagger-item">
              <span style={{ fontSize: '18px', marginTop: '1px' }}>{item.icon}</span>
              <div>
                <div style={{ fontWeight: 500, color: item.status === 'abandoned' ? 'var(--ink-light)' : 'var(--ink)', textDecoration: item.status === 'abandoned' ? 'line-through' : 'none' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--ink-light)' }}>by @{item.handle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </LegalPadLayout>
  )
}

const mockItems = [
  { icon: '○', title: 'Launch a micro-SaaS in 30 days', handle: 'janedoe', status: 'idea' },
  { icon: '◑', title: 'Write a book about my father', handle: 'mrsmith', status: 'doing' },
  { icon: '●', title: 'Run a half marathon', handle: 'fitness_freak', status: 'done' },
  { icon: '—', title: 'Learn Japanese (for real this time)', handle: 'wanderer', status: 'abandoned' },
]

const navLink: React.CSSProperties = {
  fontFamily: 'DM Sans, sans-serif',
  fontSize: '15px',
  color: 'var(--ink)',
  textDecoration: 'none',
}

const ctaStyle: React.CSSProperties = {
  display: 'inline-block',
  padding: '12px 24px',
  background: 'var(--ink)',
  color: 'var(--paper)',
  fontFamily: 'DM Sans, sans-serif',
  fontSize: '16px',
  fontWeight: 600,
  textDecoration: 'none',
  borderRadius: '2px',
  border: '2px solid var(--ink)',
}
