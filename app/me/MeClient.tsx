'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import { LegalPadLayout } from '@/components/LegalPadLayout'
import { ItemCard } from '@/components/ItemCard'
import { AddItemForm } from '@/components/AddItemForm'
import { StatusIcon, STATUS_LABELS } from '@/components/StatusIcon'
import { Item, ItemStatus, Profile } from '@/lib/types'

const ALL_STATUSES: ItemStatus[] = ['idea', 'doing', 'done', 'abandoned']

interface MeClientProps {
  profile: Profile
  initialItems: Item[]
}

export function MeClient({ profile, initialItems }: MeClientProps) {
  const [items, setItems] = useState<Item[]>(initialItems)
  const [filter, setFilter] = useState<ItemStatus | 'all'>('all')
  const router = useRouter()
  const supabase = createClient()

  const filtered = filter === 'all' ? items : items.filter(i => i.status === filter)

  const counts = {
    all: items.length,
    ...Object.fromEntries(ALL_STATUSES.map(s => [s, items.filter(i => i.status === s).length]))
  }

  const handleAdd = async (data: { title: string; description: string; status: ItemStatus; link: string; prompt: string; is_public: boolean }) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data: newItem, error } = await supabase
      .from('items')
      .insert({ ...data, user_id: user.id })
      .select()
      .single()
    if (!error && newItem) {
      setItems(prev => [newItem, ...prev])
    }
  }

  const handleUpdate = async (id: string, updates: Partial<Item>) => {
    const { data: updated, error } = await supabase
      .from('items')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    if (!error && updated) {
      setItems(prev => prev.map(i => i.id === id ? updated : i))
    }
  }

  const handleDelete = async (id: string) => {
    await supabase.from('items').delete().eq('id', id)
    setItems(prev => prev.filter(i => i.id !== id))
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const nav = (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <Link href={`/${profile.handle}`} style={navLink}>/@{profile.handle}</Link>
      <Link href="/everyone" style={navLink}>Everyone</Link>
      <button onClick={handleSignOut} style={{ ...navLink, background: 'none', border: 'none', cursor: 'pointer' }}>Sign out</button>
    </div>
  )

  return (
    <LegalPadLayout
      title={`@${profile.handle}`}
      subtitle="Your list. What are you fucking actually pursuing?"
      nav={nav}
    >
      {/* Filter chips */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
        <FilterChip active={filter === 'all'} onClick={() => setFilter('all')} label={`All (${counts.all})`} />
        {ALL_STATUSES.map(s => (
          <FilterChip
            key={s}
            active={filter === s}
            onClick={() => setFilter(s)}
            label={`${STATUS_LABELS[s]} (${counts[s]})`}
            status={s}
          />
        ))}
      </div>

      <AddItemForm onAdd={handleAdd} />

      <div style={{ marginTop: '8px' }}>
        {filtered.length === 0 ? (
          <p style={{ color: 'var(--ink-light)', padding: '24px 0', fontSize: '15px' }}>
            Nothing here yet.{filter !== 'all' ? ' Try a different filter.' : ' Add something above.'}
          </p>
        ) : (
          filtered.map((item, i) => (
            <ItemCard
              key={item.id}
              item={item}
              isOwner={true}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
              index={i}
            />
          ))
        )}
      </div>
    </LegalPadLayout>
  )
}

function FilterChip({ active, onClick, label, status }: { active: boolean; onClick: () => void; label: string; status?: ItemStatus }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '5px',
        padding: '4px 12px',
        border: '1px solid var(--ink)',
        borderRadius: '20px',
        fontSize: '13px',
        cursor: 'pointer',
        fontFamily: 'DM Sans, sans-serif',
        background: active ? 'var(--ink)' : 'transparent',
        color: active ? 'var(--paper)' : 'var(--ink)',
        transition: 'all 0.15s',
      }}
    >
      {status && <StatusIcon status={status} size={13} />}
      {label}
    </button>
  )
}

const navLink: React.CSSProperties = {
  fontFamily: 'DM Sans, sans-serif',
  fontSize: '14px',
  color: 'var(--ink)',
  textDecoration: 'none',
}
