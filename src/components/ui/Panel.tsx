import type { ReactNode } from 'react';

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`card ${className}`.trim()}>{children}</div>;
}

interface PanelProps {
  title: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  padded?: boolean;
  className?: string;
}

export function Panel({ title, actions, children, padded = false, className = '' }: PanelProps) {
  return (
    <section className={`panel ${className}`.trim()}>
      <div className="panel-header">
        <div className="row">{title}</div>
        {actions ? <div className="row">{actions}</div> : null}
      </div>
      {padded ? <div className="panel-body">{children}</div> : children}
    </section>
  );
}
