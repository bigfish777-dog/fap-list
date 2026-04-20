'use client'
import { useState } from 'react'
import { Item, ItemStatus } from '@/lib/types'
import { StatusIcon, STATUS_LABELS } from './StatusIcon'

interface ItemCardProps {
  item: Item
  isOwner?: boolean
  onUpdate?: (id: string, updates: Partial<Item>) => Promise<void>
  onDelete?: (id: string) => Promise<void>
  index?: number
}

export function ItemCard({ item, isOwner, onUpdate, onDelete, index = 0 }: ItemCardProps) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(item.title)
  const [description, setDescription] = useState(item.description || '')
  const [status, setStatus] = useState<ItemStatus>(item.status)
  const [link, setLink] = useState(item.link || '')
  const [prompt, setPrompt] = useState(item.prompt || '')
  const [isPublic, setIsPublic] = useState(item.is_public)
  const [promptOpen, setPromptOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const handleSave = async () => {
    if (!onUpdate) return
    setSaving(true)
    await onUpdate(item.id, { title, description, status, link, prompt, is_public: isPublic })
    setSaving(false)
    setEditing(false)
  }

  const handleDelete = async () => {
    if (!onDelete || !confirm('Delete this item?')) return
    setDeleting(true)
    await onDelete(item.id)
  }

  const titleStyle: React.CSSProperties = {
    fontFamily: 'DM Sans, sans-serif',
    fontSize: '16px',
    fontWeight: 500,
    color: 'var(--ink)',
    textDecoration: status === 'abandoned' ? 'line-through' : 'none',
    opacity: status === 'abandoned' ? 0.6 : 1,
  }

  return (
    <div
      className="stagger-item"
      style={{
        animationDelay: `${index * 60}ms`,
        padding: '12px 0',
        borderBottom: '1px solid var(--rule-faint)',
        opacity: deleting ? 0.4 : 1,
        transition: 'opacity 0.2s',
      }}
    >
      {editing ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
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
                  ...chipStyle,
                  background: status === s ? 'var(--ink)' : 'transparent',
                  color: status === s ? 'var(--paper)' : 'var(--ink)',
                  display: 'flex', alignItems: 'center', gap: '4px'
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
            placeholder="Prompt or note (optional) — shown on graph paper"
          />
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', cursor: 'pointer' }}>
            <input type="checkbox" checked={isPublic} onChange={e => setIsPublic(e.target.checked)} />
            Public
          </label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={handleSave} disabled={saving} style={btnStyle}>
              {saving ? 'Saving…' : 'Save'}
            </button>
            <button onClick={() => setEditing(false)} style={{ ...btnStyle, background: 'transparent', color: 'var(--ink)' }}>
              Cancel
            </button>
            <button onClick={handleDelete} style={{ ...btnStyle, background: 'transparent', color: '#c0392b', marginLeft: 'auto' }}>
              Delete
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <span style={{ marginTop: '2px', color: 'var(--ink-light)' }}>
              <StatusIcon status={item.status} />
            </span>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                <span style={titleStyle}>{item.title}</span>
                <span style={{ fontSize: '12px', color: 'var(--ink-light)', opacity: 0.7 }}>
                  {STATUS_LABELS[item.status]}
                </span>
                {!item.is_public && <span style={{ fontSize: '11px', color: 'var(--margin)', opacity: 0.8 }}>private</span>}
              </div>
              {item.description && (
                <p style={{ margin: '4px 0 0', fontSize: '14px', color: 'var(--ink-light)', lineHeight: '1.5' }}>
                  {item.description}
                </p>
              )}
              {item.link && (
                <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: '13px', color: '#2563eb', display: 'block', marginTop: '4px' }}>
                  ↗ {item.link.replace(/^https?:\/\//, '')}
                </a>
              )}
              {item.prompt && (
                <button
                  onClick={() => setPromptOpen(!promptOpen)}
                  style={{ fontSize: '12px', color: 'var(--ink-light)', background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0', fontFamily: 'DM Sans, sans-serif' }}
                >
                  {promptOpen ? '▲ hide prompt' : '▼ show prompt'}
                </button>
              )}
              {promptOpen && item.prompt && (
                <div className="graph-paper" style={{
                  marginTop: '8px',
                  padding: '12px',
                  borderRadius: '4px',
                  border: '1px solid var(--graph)',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '13px',
                  lineHeight: '1.6',
                  whiteSpace: 'pre-wrap',
                  color: 'var(--ink)',
                }}>
                  {item.prompt}
                </div>
              )}
            </div>
            {isOwner && (
              <button
                onClick={() => setEditing(true)}
                style={{ fontSize: '12px', color: 'var(--ink-light)', background: 'none', border: 'none', cursor: 'pointer', padding: '2px 6px', opacity: 0.6, flexShrink: 0 }}
              >
                edit
              </button>
            )}
          </div>
        </div>
      )}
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

const chipStyle: React.CSSProperties = {
  padding: '4px 10px',
  border: '1px solid var(--ink)',
  borderRadius: '20px',
  fontSize: '13px',
  cursor: 'pointer',
  fontFamily: 'DM Sans, sans-serif',
  transition: 'all 0.15s',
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
