import { X } from 'lucide-react';
import { SHORTCUT_REFERENCE } from '../../constants/navigation';
import { Kbd } from '../ui/Badge';
import { IconButton } from '../ui/IconButton';

interface ShortcutsModalProps {
  open: boolean;
  onClose: () => void;
}

export function ShortcutsModal({ open, onClose }: ShortcutsModalProps) {
  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard shortcuts"
    >
      <div className="modal-dialog animate-scale-in" onClick={(event) => event.stopPropagation()}>
        <div
          className="row-between"
          style={{
            padding: 'var(--space-4)',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <strong style={{ fontSize: 'var(--text-base)' }}>Keyboard Shortcuts</strong>
          <IconButton label="Close shortcuts modal" onClick={onClose}>
            <X size={16} />
          </IconButton>
        </div>
        <div className="stack-sm" style={{ padding: 'var(--space-4)' }}>
          {SHORTCUT_REFERENCE.map((item) => (
            <div
              key={item.description}
              className="row-between"
              style={{
                padding: 'var(--space-2) 0',
                borderBottom: '1px solid var(--border-subtle)',
                fontSize: 'var(--text-sm)',
              }}
            >
              <span style={{ color: 'var(--text-secondary)' }}>{item.description}</span>
              <span className="row" style={{ gap: 4 }}>
                {item.keys.map((key) => (
                  <Kbd key={key}>{key}</Kbd>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
