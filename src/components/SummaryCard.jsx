import { useState } from 'react'
import { Copy, Check } from 'lucide-react'

const configs = {
  bullets: {
    label: 'TL;DR',
    sublabel: '3-Point Summary',
    accentColor: '#8b5cf6',
    borderColor: '#3b1f6e',
    topColor: '#7c3aed',
  },
  paragraph: {
    label: 'Executive Summary',
    sublabel: 'Full Paragraph',
    accentColor: '#6366f1',
    borderColor: '#1e2060',
    topColor: '#4f46e5',
  },
  tweet: {
    label: 'Tweet',
    sublabel: null,
    accentColor: '#0ea5e9',
    borderColor: '#0c3252',
    topColor: '#0284c7',
  },
}

export default function SummaryCard({ type, data }) {
  const [copied, setCopied] = useState(false)
  const config = configs[type]

  function getCopyText() {
    if (type === 'bullets') return data.map((b) => `• ${b}`).join('\n')
    return data
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(getCopyText())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{
      background: '#0f0f1a',
      border: `1px solid ${config.borderColor}`,
      borderRadius: '16px',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Top accent line */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: config.topColor, borderRadius: '16px 16px 0 0' }} />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: '4px' }}>
        <div>
          <p style={{ margin: 0, fontSize: '10px', fontFamily: 'JetBrains Mono, monospace', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
            {type === 'tweet' ? `${data?.length ?? 0} / 280 chars` : config.sublabel}
          </p>
          <h3 style={{ margin: '4px 0 0', fontSize: '16px', fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#f1f5f9' }}>
            {config.label}
          </h3>
        </div>
        <button onClick={handleCopy} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: copied ? '#4ade80' : '#64748b', background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      {/* Content */}
      <div>
        {type === 'bullets' && (
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {data.map((point, i) => (
              <li key={i} style={{ display: 'flex', gap: '10px', fontSize: '14px', color: '#cbd5e1', lineHeight: 1.6 }}>
                <span style={{ color: config.accentColor, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, fontSize: '12px', marginTop: '2px', flexShrink: 0 }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {point}
              </li>
            ))}
          </ul>
        )}

        {type === 'paragraph' && (
          <p style={{ margin: 0, fontSize: '14px', color: '#cbd5e1', lineHeight: 1.75 }}>{data}</p>
        )}

        {type === 'tweet' && (
          <div>
            <p style={{ margin: 0, fontSize: '14px', color: '#cbd5e1', lineHeight: 1.75 }}>{data}</p>
            <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ flex: 1, height: '1px', background: '#1e293b' }} />
              <span style={{ fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', color: data?.length > 260 ? '#fbbf24' : '#475569' }}>
                {data?.length}/280
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}