import { AlertTriangle, Inbox } from 'lucide-react';
import type { ReactNode } from 'react';

export function ErrorBanner({ message }: { message: string }) {
  return (
    <div className="error-banner" role="alert">
      <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
      <span>{message}</span>
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
}

export function EmptyState({ title, description, action, icon }: EmptyStateProps) {
  return (
    <div className="empty-state">
      {icon ?? <Inbox size={28} color="var(--text-muted)" />}
      <strong style={{ color: 'var(--text-primary)', fontSize: 'var(--text-sm)' }}>{title}</strong>
      {description ? <p style={{ fontSize: 'var(--text-xs)', maxWidth: 360 }}>{description}</p> : null}
      {action ? <div style={{ marginTop: 8 }}>{action}</div> : null}
    </div>
  );
}
