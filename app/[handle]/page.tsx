import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import { LegalPadLayout } from '@/components/LegalPadLayout'
import { ItemCard } from '@/components/ItemCard'
import { Item, ItemStatus } from '@/lib/types'

interface HandlePageProps {
  params: Promise<{ handle: string }>
}

export async function generateMetadata({ params }: HandlePageProps) {
  const { handle } = await params
  return {
    title: `@${handle} — FAP List`,
    description: `What @${handle} is fucking actually pursuing.`,
  }
}

export default async function HandlePage({ params }: HandlePageProps) {
  const { handle } = await params
  const supabase = await createServerSupabaseClient()

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('handle', handle)
    .single()

  if (!profile) notFound()

  const { data: { user } } = await supabase.auth.getUser()
  const isOwner = user?.id === profile.id

  const query = supabase
    .from('items')
    .select('*')
    .eq('user_id', profile.id)
    .order('created_at', { ascending: false })

  if (!isOwner) {
    query.eq('is_public', true)
  }

  const { data: items } = await query

  const counts = {
    idea: (items || []).filter(i => i.status === 'idea').length,
    doing: (items || []).filter(i => i.status === 'doing').length,
    done: (items || []).filter(i => i.status === 'done').length,
    abandoned: (items || []).filter(i => i.status === 'abandoned').length,
  }

  const nav = (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <Link href="/everyone" style={navLink}>Everyone</Link>
      {isOwner ? (
        <Link href="/me" style={navLink}>My List</Link>
      ) : (
        <Link href="/login" style={navLink}>Sign in</Link>
      )}
    </div>
  )

  return (
    <LegalPadLayout
      title={`@${profile.handle}`}
      subtitle={profile.contact || undefined}
      nav={nav}
    >
      {/* Stats row */}
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '32px', paddingBottom: '16px', borderBottom: '1px solid var(--rule)' }}>
        {Object.entries(counts).map(([status, count]) => (
          <div key={status} style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '28px', fontWeight: 700 }}>{count}</div>
            <div style={{ fontSize: '12px', color: 'var(--ink-light)', textTransform: 'capitalize' }}>{status}</div>
          </div>
        ))}
      </div>

      {isOwner && (
        <div style={{ marginBottom: '16px', padding: '10px 14px', background: 'rgba(0,0,0,0.04)', borderRadius: '2px', fontSize: '14px', color: 'var(--ink-light)' }}>
          This is your public profile. <Link href="/me" style={{ color: 'var(--ink)', fontWeight: 600 }}>Edit your list →</Link>
        </div>
      )}

      <div>
        {(items || []).length === 0 ? (
          <p style={{ color: 'var(--ink-light)', padding: '24px 0' }}>
            Nothing public yet.
          </p>
        ) : (
          (items || []).map((item: Item, i: number) => (
            <ItemCard
              key={item.id}
              item={item}
              isOwner={isOwner}
              index={i}
            />
          ))
        )}
      </div>
    </LegalPadLayout>
  )
}

const navLink: React.CSSProperties = {
  fontFamily: 'DM Sans, sans-serif',
  fontSize: '14px',
  color: 'var(--ink)',
  textDecoration: 'none',
}
