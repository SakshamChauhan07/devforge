import { useMemo, useState } from 'react';
import { ArrowRight, Clock, Search, Sparkles, Star } from 'lucide-react';
import { TOOL_CATEGORIES } from '../../constants/navigation';
import { TOOL_REGISTRY } from '../../data/toolRegistry';
import type { ToolHistoryEntry } from '../../types/app';
import type { RouteId, ToolCategory, ToolDefinition } from '../../types/tool';
import { Badge, Kbd } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ToolIcon } from './ToolIcon';

interface DashboardPageProps {
  favorites: ToolDefinition['id'][];
  history: ToolHistoryEntry[];
  onNavigate: (route: RouteId) => void;
  onOpenPalette: () => void;
}

export function DashboardPage({
  favorites,
  history,
  onNavigate,
  onOpenPalette,
}: DashboardPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ToolCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOL_REGISTRY.filter((tool) => {
      if (selectedCategory !== 'all' && tool.category !== selectedCategory) return false;
      if (!q) return true;
      return `${tool.name} ${tool.description} ${tool.keywords.join(' ')}`.toLowerCase().includes(q);
    });
  }, [selectedCategory, query]);

  const favoriteTools = favorites
    .map((id) => TOOL_REGISTRY.find((t) => t.id === id))
    .filter((t): t is ToolDefinition => Boolean(t));

  const recentTools = history
    .slice(0, 4)
    .map((entry) => TOOL_REGISTRY.find((t) => t.id === entry.toolId))
    .filter((t): t is ToolDefinition => Boolean(t));

  return (
    <div className="stack-lg animate-fade-in">
      <section className="hero-banner">
        <div className="row-between" style={{ alignItems: 'flex-start' }}>
          <div className="stack-sm" style={{ maxWidth: 660 }}>
            <Badge tone="accent">
              <Sparkles size={12} /> 100% Local-First · 18 Developer Tools
            </Badge>
            <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, letterSpacing: '-0.03em' }}>
              Your fast, private engineering workbench
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-base)' }}>
              Format JSON, inspect JWTs, test regexes, diff code, convert timestamps, and manage
              reusable snippets directly in your browser — nothing leaves your device.
            </p>
            <div className="row-wrap" style={{ marginTop: 8 }}>
              <Button variant="primary" icon={<Search size={15} />} onClick={onOpenPalette}>
                Quick Jump
                <Kbd>Ctrl+K</Kbd>
              </Button>
              <Button onClick={() => onNavigate('json-formatter')} icon={<ArrowRight size={15} />}>
                Open JSON Formatter
              </Button>
            </div>
          </div>
        </div>
      </section>

      {favoriteTools.length > 0 ? (
        <section className="stack-sm">
          <div className="row" style={{ gap: 6, color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
            <Star size={15} color="var(--accent-400)" />
            <strong style={{ color: 'var(--text-primary)' }}>Pinned Tools</strong>
          </div>
          <div className="grid-auto">
            {favoriteTools.map((tool) => (
              <button
                key={tool.id}
                type="button"
                className="tool-card"
                onClick={() => onNavigate(tool.id)}
              >
                <div className="row-between" style={{ width: '100%' }}>
                  <span className="tool-icon-box">
                    <ToolIcon name={tool.icon} size={18} />
                  </span>
                  {tool.badge ? <Badge tone="accent">{tool.badge}</Badge> : null}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>{tool.name}</div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-xs)', marginTop: 4 }}>
                    {tool.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {recentTools.length > 0 ? (
        <section className="stack-sm">
          <div className="row" style={{ gap: 6, color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
            <Clock size={15} />
            <strong style={{ color: 'var(--text-primary)' }}>Recently Used</strong>
          </div>
          <div className="row-wrap">
            {recentTools.map((tool) => (
              <Button
                key={tool.id}
                size="sm"
                icon={<ToolIcon name={tool.icon} size={14} />}
                onClick={() => onNavigate(tool.id)}
              >
                {tool.name}
              </Button>
            ))}
          </div>
        </section>
      ) : null}

      <section className="stack-md">
        <div className="row-between">
          <strong style={{ fontSize: 'var(--text-lg)' }}>All Utilities ({filtered.length})</strong>
          <div style={{ width: 260, maxWidth: '100%' }}>
            <input
              aria-label="Search dashboard tools"
              className="input"
              placeholder="Search by name or keyword..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>

        <div className="row-wrap">
          <button
            type="button"
            className={`btn btn-sm ${selectedCategory === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setSelectedCategory('all')}
          >
            All
          </button>
          {TOOL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`btn btn-sm ${selectedCategory === category.id ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="grid-auto">
          {filtered.map((tool) => (
            <button
              key={tool.id}
              type="button"
              className="tool-card"
              onClick={() => onNavigate(tool.id)}
            >
              <span className="tool-icon-box">
                <ToolIcon name={tool.icon} size={18} />
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>{tool.name}</div>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-xs)', marginTop: 4 }}>
                  {tool.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
