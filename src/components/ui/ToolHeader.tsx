import { Star } from 'lucide-react';
import type { ReactNode } from 'react';
import { IconButton } from './IconButton';

interface ToolHeaderProps {
  title: string;
  description: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  actions?: ReactNode;
}

export function ToolHeader({
  title,
  description,
  isFavorite,
  onToggleFavorite,
  actions,
}: ToolHeaderProps) {
  return (
    <header className="row-between" style={{ marginBottom: 'var(--space-5)' }}>
      <div className="stack-sm" style={{ gap: 4 }}>
        <div className="row">
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, letterSpacing: '-0.02em' }}>
            {title}
          </h1>
          <IconButton
            label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            active={isFavorite}
            onClick={onToggleFavorite}
          >
            <Star size={16} fill={isFavorite ? 'currentColor' : 'none'} />
          </IconButton>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>{description}</p>
      </div>
      {actions ? <div className="row-wrap">{actions}</div> : null}
    </header>
  );
}
