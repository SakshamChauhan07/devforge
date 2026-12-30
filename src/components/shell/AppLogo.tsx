export function AppLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="row" style={{ gap: 10 }}>
      <svg width="28" height="28" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="var(--bg-elevated)" />
        <rect x="2" y="2" width="60" height="60" rx="12" stroke="var(--accent-500)" strokeWidth="3" />
        <path
          d="M24 22L14 32L24 42"
          stroke="var(--accent-400)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M40 22L50 32L40 42"
          stroke="var(--info-500)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M35 18L29 46" stroke="var(--text-primary)" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
      {compact ? null : (
        <div style={{ lineHeight: 1.15 }}>
          <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', letterSpacing: '-0.02em' }}>
            DevForge
          </div>
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Developer Suite</div>
        </div>
      )}
    </div>
  );
}
