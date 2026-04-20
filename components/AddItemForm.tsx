'use client'
import { useState } from 'react'
import { ItemStatus } from '@/lib/types'
import { StatusIcon, STATUS_LABELS } from './StatusIcon'

interface AddItemFormProps {
  onAdd: (item: { title: string; description: string; status: ItemStatus; link: string; prompt: string; is_public: boolean }) => Promise<void>
}

export function AddItemForm({ onAdd }: AddItemFormProps) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState<ItemStatus>('idea')
  const [link, setLink] = useState('')
  const [prompt, setPrompt] = useState('')
  const [isPublic, setIsPublic] = useState(true)
  const [saving, setSaving] = useState(false)

  const handleAdd = async () => {
    if (!title.trim()) return
    setSaving(true)
    await onAdd({ title: title.trim(), description, status, link, prompt, is_public: isPublic })
    setTitle(''); setDescription(''); setStatus('idea'); setLink(''); setPrompt('')
    setSaving(false)
    setOpen(false)
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '12px 0',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'DM Sans, sans-serif',
          fontSize: '15px',
          color: 'var(--ink-light)',
          borderBottom: '1px dashed var(--rule)',
          width: '100%',
          textAlign: 'left',
        }}
      >
        <span style={{ fontSize: '20px', lineHeight: 1 }}>+</span>
        Add something you&apos;re fucking actually pursuing
      </button>
    )
  }

  return (
    <div style={{ padding: '16px 0', borderBottom: '2px solid var(--rule)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <input
        autoFocus
        value={title}
        onChange={e => setTitle(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleAdd()}
        style={inputStyle}
        placeholder="What are you fucking actually pursuing?"
      />
      <textarea
        value={description}
        onChange={e => setDescription(e.target.value)}
        rows={2}
        style={{ ...inputStyle, resize: 'vertical' }}
        placeholder="Description (optional)"
      />
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {(['idea','doing','done','abandoned'] as ItemStatus[]).map(s => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            style={{
              padding: '4px 10px',
              border: '1px solid var(--ink)',
              borderRadius: '20px',
              fontSize: '13px',
              cursor: 'pointer',
              fontFamily: 'DM Sans, sans-serif',
              background: status === s ? 'var(--ink)' : 'transparent',
              color: status === s ? 'var(--paper)' : 'var(--ink)',
              display: 'flex', alignItems: 'center', gap: '4px',
            }}
          >
            <StatusIcon status={s} size={14} />
            {STATUS_LABELS[s]}
          </button>
        ))}
      </div>
      <input
        value={link}
        onChange={e => setLink(e.target.value)}
        style={inputStyle}
        placeholder="Link (optional)"
      />
      <textarea
        value={prompt}
        onChange={e => setPrompt(e.target.value)}
        rows={3}
        style={{ ...inputStyle, fontFamily: 'JetBrains Mono, monospace', fontSize: '13px' }}
        placeholder="Prompt or note (shown on graph paper)"
      />
      <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', cursor: 'pointer' }}>
        <input type="checkbox" checked={isPublic} onChange={e => setIsPublic(e.target.checked)} />
        Make public
      </label>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button onClick={handleAdd} disabled={saving || !title.trim()} style={btnStyle}>
          {saving ? 'Adding…' : 'Add'}
        </button>
        <button onClick={() => setOpen(false)} style={{ ...btnStyle, background: 'transparent', color: 'var(--ink)' }}>
          Cancel
        </button>
      </div>
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '8px 10px',
  border: '1px solid var(--rule)',
  background: 'transparent',
  fontFamily: 'DM Sans, sans-serif',
  fontSize: '15px',
  color: 'var(--ink)',
  borderRadius: '2px',
  outline: 'none',
}

const btnStyle: React.CSSProperties = {
  padding: '6px 16px',
  background: 'var(--ink)',
  color: 'var(--paper)',
  border: '1px solid var(--ink)',
  borderRadius: '2px',
  cursor: 'pointer',
  fontFamily: 'DM Sans, sans-serif',
  fontSize: '14px',
}
