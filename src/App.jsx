import { useSummarizer } from './hooks/useSummarizer'
import InputPanel from './components/InputPanel'
import SummaryCard from './components/SummaryCard'
import LoadingSkeleton from './components/LoadingSkeleton'
import { Zap } from 'lucide-react'

export default function App() {
  const { loading, error, result, summarize, reset } = useSummarizer()

  return (
    <div style={{ minHeight: '100vh', padding: '64px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#0a0a0f' }}>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#a78bfa', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '16px' }}>
          <Zap size={12} />
          AI-Powered
        </div>
        <h1 style={{ fontSize: '56px', fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#ffffff', margin: '0 0 12px', letterSpacing: '-1px', lineHeight: 1 }}>
          Briefly
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '14px', maxWidth: '360px', margin: '0 auto', lineHeight: 1.7 }}>
          Paste any article URL or text. Get three formats instantly — bullets, summary, and a tweet.
        </p>
      </div>

      {/* Input */}
      <InputPanel onSubmit={summarize} onReset={reset} loading={loading} />

      {/* Error */}
      {error && (
        <div style={{ marginTop: '24px', width: '100%', maxWidth: '640px', background: '#2d1a1a', border: '1px solid #7f1d1d', borderRadius: '12px', padding: '12px 16px', fontSize: '14px', color: '#fca5a5' }}>
          {error}
        </div>
      )}

      {/* Loading */}
      {loading && <LoadingSkeleton />}

      {/* Results */}
      {result && !loading && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', width: '100%', maxWidth: '1100px', marginTop: '40px' }}>
          <SummaryCard type="bullets" data={result.bullets} />
          <SummaryCard type="paragraph" data={result.paragraph} />
          <SummaryCard type="tweet" data={result.tweet} />
        </div>
      )}

      {/* Footer */}
      <p style={{ marginTop: '64px', fontSize: '12px', color: '#334155', fontFamily: 'JetBrains Mono, monospace' }}>
        Built with Groq + LLaMA 3.3 70B
      </p>
    </div>
  )
}