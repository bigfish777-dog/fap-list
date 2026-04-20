'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import { LegalPadLayout } from '@/components/LegalPadLayout'

export default function OnboardingPage() {
  const [handle, setHandle] = useState('')
  const [contact, setContact] = useState('')
  const [checking, setChecking] = useState(false)
  const [available, setAvailable] = useState<boolean | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    // Redirect if already has profile
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) { router.push('/login'); return }
      const { data } = await supabase.from('profiles').select('handle').eq('id', user.id).single()
      if (data) router.push('/me')
    })
  }, [])

  const checkHandle = async (val: string) => {
    const clean = val.toLowerCase().replace(/[^a-z0-9_-]/g, '')
    setHandle(clean)
    setAvailable(null)
    if (clean.length < 2) return
    setChecking(true)
    const { data } = await supabase.from('profiles').select('handle').eq('handle', clean).single()
    setAvailable(!data)
    setChecking(false)
  }

  const handleClaim = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!available || handle.length < 2) return
    setSaving(true)
    setError('')
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login'); return }
    const { error } = await supabase.from('profiles').insert({ id: user.id, handle, contact })
    if (error) {
      setError(error.message)
      setSaving(false)
    } else {
      router.push('/me')
    }
  }

  return (
    <LegalPadLayout title="Claim your handle">
      <div style={{ maxWidth: '400px', paddingTop: '24px' }}>
        <p style={{ color: 'var(--ink-light)', lineHeight: 1.6, marginBottom: '24px' }}>
          Pick a handle. This is your public URL.<br />
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '14px' }}>faplist.app/yourhandle</span>
        </p>
        <form onSubmit={handleClaim} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--rule)', borderRadius: '2px', background: 'transparent' }}>
              <span style={{ padding: '12px', color: 'var(--ink-light)', fontFamily: 'DM Sans, sans-serif', fontSize: '15px', borderRight: '1px solid var(--rule)' }}>
                @
              </span>
              <input
                value={handle}
                onChange={e => checkHandle(e.target.value)}
                placeholder="yourhandle"
                maxLength={30}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: 'transparent',
                  border: 'none',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '16px',
                  color: 'var(--ink)',
                  outline: 'none',
                }}
              />
              {handle.length >= 2 && (
                <span style={{ padding: '12px', fontSize: '18px' }}>
                  {checking ? '…' : available ? '✓' : '✗'}
                </span>
              )}
            </div>
            {handle.length >= 2 && !checking && (
              <p style={{ fontSize: '13px', marginTop: '6px', color: available ? '#16a34a' : '#c0392b' }}>
                {available ? `@${handle} is available!` : `@${handle} is taken`}
              </p>
            )}
            <p style={{ fontSize: '12px', color: 'var(--ink-light)', marginTop: '4px' }}>
              2–30 chars. Letters, numbers, hyphens, underscores.
            </p>
          </div>
          <input
            value={contact}
            onChange={e => setContact(e.target.value)}
            placeholder="Contact / website (optional, public)"
            style={inputStyle}
          />
          {error && <p style={{ color: '#c0392b', fontSize: '14px' }}>{error}</p>}
          <button
            type="submit"
            disabled={saving || !available || handle.length < 2}
            style={{
              padding: '12px 24px',
              background: available ? 'var(--ink)' : '#ccc',
              color: 'var(--paper)',
              border: 'none',
              borderRadius: '2px',
              cursor: available ? 'pointer' : 'not-allowed',
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '16px',
              fontWeight: 600,
            }}
          >
            {saving ? 'Claiming…' : `Claim @${handle || 'handle'} →`}
          </button>
        </form>
      </div>
    </LegalPadLayout>
  )
}

const inputStyle: React.CSSProperties = {
  padding: '12px 14px',
  border: '1px solid var(--rule)',
  background: 'transparent',
  fontFamily: 'DM Sans, sans-serif',
  fontSize: '15px',
  color: 'var(--ink)',
  borderRadius: '2px',
  outline: 'none',
  width: '100%',
}
