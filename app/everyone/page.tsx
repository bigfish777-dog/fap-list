import Link from 'next/link'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import { LegalPadLayout } from '@/components/LegalPadLayout'
import { StatusIcon } from '@/components/StatusIcon'
import { Item, ItemStatus } from '@/lib/types'

const PAGE_SIZE = 50

interface EveryonePageProps {
  searchParams: Promise<{ page?: string }>
}

export default async function EveryonePage({ searchParams }: EveryonePageProps) {
  const params = await searchParams
  const page = parseInt(params.page || '1', 10)
  const from = (page - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: items, count } = await supabase
    .from('items')
    .select('*, profiles(handle, contact)', { count: 'exact' })
    .eq('is_public', true)
    .order('created_at', { ascending: false })
    .range(from, to)

  const totalPages = Math.ceil((count || 0) / PAGE_SIZE)

  const nav = (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      {user ? (
        <Link href="/me" style={navLink}>My List</Link>
      ) : (
        <Link href="/login" style={navLink}>Sign in</Link>
      )}
    </div>
  )

  return (
    <LegalPadLayout
      title="Everyone"
      subtitle={`${count || 0} things being pursued, attempted, or abandoned`}
      nav={nav}
    >
      <div>
        {(items || []).map((item: Item & { profiles?: { handle: string } }, i: number) => (
          <div
            key={item.id}
            className="stagger-item"
            style={{
              animationDelay: `${Math.min(i, 20) * 40}ms`,
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start',
              padding: '12px 0',
              borderBottom: '1px solid var(--rule-faint)',
            }}
          >
            <span style={{ marginTop: '2px', color: 'var(--ink-light)', flexShrink: 0 }}>
              <StatusIcon status={item.status as ItemStatus} />
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontWeight: 500,
                color: 'var(--ink)',
                textDecoration: item.status === 'abandoned' ? 'line-through' : 'none',
                opacity: item.status === 'abandoned' ? 0.6 : 1,
              }}>
                {item.title}
              </div>
              {item.description && (
                <p style={{ margin: '2px 0 0', fontSize: '14px', color: 'var(--ink-light)', lineHeight: 1.5 }}>
                  {item.description}
                </p>
              )}
              <div style={{ marginTop: '4px', display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                {item.profiles?.handle && (
                  <Link href={`/${item.profiles.handle}`} style={{ fontSize: '13px', color: 'var(--ink-light)', textDecoration: 'none' }}>
                    @{item.profiles.handle}
                  </Link>
                )}
                {item.link && (
                  <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: '12px', color: '#2563eb' }}>
                    ↗ link
                  </a>
                )}
                <span style={{ fontSize: '12px', color: 'var(--ink-light)', opacity: 0.5 }}>
                  {new Date(item.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '32px', paddingTop: '16px', borderTop: '1px solid var(--rule)' }}>
          {page > 1 && (
            <Link href={`/everyone?page=${page - 1}`} style={pageBtn}>← Previous</Link>
          )}
          <span style={{ fontSize: '14px', color: 'var(--ink-light)' }}>
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Link href={`/everyone?page=${page + 1}`} style={pageBtn}>Next →</Link>
          )}
        </div>
      )}
    </LegalPadLayout>
  )
}

const navLink: React.CSSProperties = {
  fontFamily: 'DM Sans, sans-serif',
  fontSize: '14px',
  color: 'var(--ink)',
  textDecoration: 'none',
}

const pageBtn: React.CSSProperties = {
  padding: '6px 16px',
  border: '1px solid var(--ink)',
  borderRadius: '2px',
  fontFamily: 'DM Sans, sans-serif',
  fontSize: '14px',
  color: 'var(--ink)',
  textDecoration: 'none',
}
