import { useEffect, useMemo, useRef, useState } from 'react';
import { Home, Search, Settings } from 'lucide-react';
import { TOOL_REGISTRY } from '../../data/toolRegistry';
import type { RouteId } from '../../types/tool';
import { Kbd } from '../ui/Badge';
import { ToolIcon } from './ToolIcon';

interface CommandItem {
  id: RouteId;
  title: string;
  subtitle: string;
  icon: string;
  keywords: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelect: (route: RouteId) => void;
}

const STATIC_ITEMS: CommandItem[] = [
  {
    id: 'home',
    title: 'Dashboard',
    subtitle: 'Overview, favorites, and recent tools',
    icon: 'home',
    keywords: 'home overview start',
  },
  {
    id: 'settings',
    title: 'Settings & Backup',
    subtitle: 'Theme, accents, editor font size, and data export',
    icon: 'settings',
    keywords: 'theme dark light accent export reset',
  },
];

export function CommandPalette({ open, onClose, onSelect }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const toolItems = TOOL_REGISTRY.map((tool) => ({
      id: tool.id,
      title: tool.name,
      subtitle: tool.description,
      icon: tool.icon,
      keywords: tool.keywords.join(' '),
    }));
    const all = [...toolItems, ...STATIC_ITEMS];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter((item) =>
      `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  if (!open) return null;

  const choose = (route: RouteId) => {
    onSelect(route);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="modal-dialog animate-scale-in" onClick={(event) => event.stopPropagation()}>
        <div
          className="row"
          style={{
            padding: 'var(--space-3) var(--space-4)',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <Search size={16} color="var(--text-muted)" />
          <input
            ref={inputRef}
            className="input"
            style={{ border: 'none', boxShadow: 'none', background: 'transparent' }}
            placeholder="Jump to any tool or page..."
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                setActiveIndex((prev) => Math.min(items.length - 1, prev + 1));
              } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                setActiveIndex((prev) => Math.max(0, prev - 1));
              } else if (event.key === 'Enter' && items[activeIndex]) {
                event.preventDefault();
                choose(items[activeIndex].id);
              } else if (event.key === 'Escape') {
                onClose();
              }
            }}
          />
          <Kbd>Esc</Kbd>
        </div>

        <div style={{ maxHeight: 380, overflowY: 'auto', padding: 'var(--space-2)' }}>
          {items.length === 0 ? (
            <div style={{ padding: 'var(--space-6)', textAlign: 'center', color: 'var(--text-muted)' }}>
              No tools match "{query}".
            </div>
          ) : (
            items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${idx === activeIndex ? 'active' : ''}`}
                style={{ padding: '10px 12px', gap: 12 }}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => choose(item.id)}
              >
                <span style={{ color: 'var(--accent-400)' }}>
                  {item.icon === 'home' ? (
                    <Home size={16} />
                  ) : item.icon === 'settings' ? (
                    <Settings size={16} />
                  ) : (
                    <ToolIcon name={item.icon} size={16} />
                  )}
                </span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{item.title}</div>
                  <div
                    style={{
                      fontSize: 'var(--text-xs)',
                      color: 'var(--text-muted)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.subtitle}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
