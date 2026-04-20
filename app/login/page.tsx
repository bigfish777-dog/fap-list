'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { LegalPadLayout } from '@/components/LegalPadLayout'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      setSent(true)
      setLoading(false)
    }
  }

  return (
    <LegalPadLayout title="Sign in">
      <div style={{ maxWidth: '400px', paddingTop: '32px' }}>
        {sent ? (
          <div>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>✉️</div>
            <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: '24px', marginBottom: '12px' }}>
              Check your inbox
            </h2>
            <p style={{ color: 'var(--ink-light)', lineHeight: 1.6 }}>
              We sent a magic link to <strong>{email}</strong>.<br />
              Click it to sign in — no password needed.
            </p>
          </div>
        ) : (
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p style={{ color: 'var(--ink-light)', lineHeight: 1.6, marginBottom: '8px' }}>
              Enter your email and we&apos;ll send you a magic link.<br />
              No password. No bullshit.
            </p>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              style={{
                padding: '12px 14px',
                border: '1px solid var(--rule)',
                background: 'transparent',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '16px',
                color: 'var(--ink)',
                borderRadius: '2px',
                outline: 'none',
                width: '100%',
              }}
            />
            {error && <p style={{ color: '#c0392b', fontSize: '14px' }}>{error}</p>}
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '12px 24px',
                background: 'var(--ink)',
                color: 'var(--paper)',
                border: 'none',
                borderRadius: '2px',
                cursor: 'pointer',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '16px',
                fontWeight: 600,
              }}
            >
              {loading ? 'Sending…' : 'Send magic link →'}
            </button>
          </form>
        )}
      </div>
    </LegalPadLayout>
  )
}
