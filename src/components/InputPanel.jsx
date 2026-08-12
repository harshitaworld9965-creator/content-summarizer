import { useState } from 'react'
import { Link, FileText, Sparkles, X } from 'lucide-react'

export default function InputPanel({ onSubmit, onReset, loading }) {
  const [input, setInput] = useState('')
  const [mode, setMode] = useState('url')

  const isEmpty = !input.trim()

  function handleSubmit() {
    if (!isEmpty) onSubmit(input)
  }

  function handleClear() {
    setInput('')
    onReset()
  }

  const toggleStyle = (active) => ({
    display: 'flex', alignItems: 'center', gap: '6px',
    padding: '6px 12px', borderRadius: '8px', fontSize: '13px',
    fontWeight: 500, cursor: 'pointer', border: 'none', transition: 'all 0.15s',
    background: active ? '#7c3aed' : 'transparent',
    color: active ? '#ffffff' : '#94a3b8',
  })

  const inputStyle = {
    width: '100%', background: '#13131f', border: '1px solid #2d2d3d',
    borderRadius: '12px', padding: '12px 40px 12px 16px',
    fontSize: '13px', color: '#e2e8f0', outline: 'none',
    fontFamily: mode === 'url' ? 'JetBrains Mono, monospace' : 'Inter, sans-serif',
    transition: 'border-color 0.15s',
  }

  return (
    <div style={{ width: '100%', maxWidth: '640px' }}>
      {/* Mode toggle */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '12px', padding: '4px', background: '#13131f', borderRadius: '10px', width: 'fit-content', border: '1px solid #1e1e2e' }}>
        <button onClick={() => setMode('url')} style={toggleStyle(mode === 'url')}>
          <Link size={13} /> URL
        </button>
        <button onClick={() => setMode('text')} style={toggleStyle(mode === 'text')}>
          <FileText size={13} /> Paste text
        </button>
      </div>

      {/* Input */}
      <div style={{ position: 'relative' }}>
        {mode === 'url' ? (
          <input
            type="url"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="https://example.com/article"
            style={inputStyle}
          />
        ) : (
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your article text here..."
            rows={5}
            style={{ ...inputStyle, resize: 'none', lineHeight: 1.7 }}
          />
        )}
        {input && (
          <button onClick={handleClear} style={{ position: 'absolute', top: '12px', right: '12px', background: 'none', border: 'none', cursor: 'pointer', color: '#475569', padding: 0 }}>
            <X size={15} />
          </button>
        )}
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={isEmpty || loading}
        style={{
          marginTop: '12px', width: '100%', display: 'flex', alignItems: 'center',
          justifyContent: 'center', gap: '8px', background: isEmpty || loading ? '#4c1d95' : '#7c3aed',
          color: '#ffffff', fontWeight: 500, padding: '13px', borderRadius: '12px',
          border: 'none', cursor: isEmpty || loading ? 'not-allowed' : 'pointer',
          fontSize: '14px', opacity: isEmpty || loading ? 0.5 : 1, transition: 'all 0.15s',
        }}
      >
        <Sparkles size={15} />
        {loading ? 'Summarizing…' : 'Summarize'}
      </button>
    </div>
  )
}