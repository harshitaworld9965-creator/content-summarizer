export default function LoadingSkeleton() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', width: '100%', maxWidth: '1100px', marginTop: '40px' }}>
      {[
        { label: 'TL;DR', lines: 3 },
        { label: 'Executive Summary', lines: 5 },
        { label: 'Tweet', lines: 2 },
      ].map(({ label, lines }) => (
        <div key={label} style={{ background: '#0f0f1a', border: '1px solid #1e1e2e', borderRadius: '16px', padding: '20px' }}>
          <div style={{ height: '10px', width: '60px', background: '#1e1e2e', borderRadius: '4px', marginBottom: '8px' }} />
          <div style={{ height: '18px', width: '120px', background: '#1e1e2e', borderRadius: '4px', marginBottom: '20px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {Array.from({ length: lines }).map((_, i) => (
              <div key={i} style={{ height: '12px', background: '#1e1e2e', borderRadius: '4px', width: i === lines - 1 ? '60%' : '100%' }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}