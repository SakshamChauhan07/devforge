import { useState } from 'react';
import { ChevronDown, ChevronRight, Home, Search, Settings, Star, X } from 'lucide-react';
import { TOOL_CATEGORIES } from '../../constants/navigation';
import { TOOL_REGISTRY } from '../../data/toolRegistry';
import { useSearchFilter } from '../../hooks/useSearchFilter';
import type { RouteId, ToolCategory, ToolDefinition } from '../../types/tool';
import { IconButton } from '../ui/IconButton';
import { AppLogo } from './AppLogo';
import { ToolIcon } from './ToolIcon';

interface SidebarProps {
  activeRoute: RouteId;
  favorites: ToolDefinition['id'][];
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onNavigate: (route: RouteId) => void;
}

export function Sidebar({
  activeRoute,
  favorites,
  mobileOpen,
  onCloseMobile,
  onNavigate,
}: SidebarProps) {
  const [query, setQuery] = useState('');
  const [collapsed, setCollapsed] = useState<Partial<Record<ToolCategory, boolean>>>({});

  const filteredTools = useSearchFilter(
    TOOL_REGISTRY,
    query,
    (tool) => `${tool.name} ${tool.description} ${tool.keywords.join(' ')}`,
  );

  const navigate = (route: RouteId) => {
    onNavigate(route);
    onCloseMobile();
  };

  return (
    <>
      <div className={`sidebar-overlay ${mobileOpen ? 'open' : ''}`} onClick={onCloseMobile} />
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Primary navigation">
        <div className="sidebar-brand">
          <button type="button" onClick={() => navigate('home')}>
            <AppLogo />
          </button>
          <IconButton
            className="mobile-menu-btn"
            label="Close navigation menu"
            onClick={onCloseMobile}
          >
            <X size={18} />
          </IconButton>
        </div>

        <div className="sidebar-search">
          <div style={{ position: 'relative' }}>
            <Search
              size={14}
              color="var(--text-muted)"
              style={{ position: 'absolute', left: 10, top: 10 }}
            />
            <input
              aria-label="Filter tools"
              className="input"
              style={{ paddingLeft: 32, height: 34 }}
              placeholder="Filter tools..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>

        <nav className="sidebar-nav">
          <button
            type="button"
            className={`nav-item ${activeRoute === 'home' ? 'active' : ''}`}
            onClick={() => navigate('home')}
          >
            <Home size={16} />
            <span>Dashboard</span>
          </button>

          {!query && favorites.length > 0 ? (
            <div>
              <div className="nav-section-title">
                <span className="row" style={{ gap: 4 }}>
                  <Star size={11} /> Pinned
                </span>
              </div>
              {favorites.map((id) => {
                const tool = TOOL_REGISTRY.find((t) => t.id === id);
                if (!tool) return null;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    className={`nav-item ${activeRoute === tool.id ? 'active' : ''}`}
                    onClick={() => navigate(tool.id)}
                  >
                    <ToolIcon name={tool.icon} size={15} />
                    <span>{tool.shortName}</span>
                  </button>
                );
              })}
            </div>
          ) : null}

          {TOOL_CATEGORIES.map((category) => {
            const tools = filteredTools.filter((tool) => tool.category === category.id);
            if (tools.length === 0) return null;
            const isCollapsed = Boolean(collapsed[category.id]) && !query;

            return (
              <div key={category.id}>
                <button
                  type="button"
                  className="nav-section-title"
                  aria-expanded={!isCollapsed}
                  onClick={() =>
                    setCollapsed((prev) => ({ ...prev, [category.id]: !prev[category.id] }))
                  }
                >
                  <span>{category.label}</span>
                  {isCollapsed ? <ChevronRight size={13} /> : <ChevronDown size={13} />}
                </button>
                {!isCollapsed
                  ? tools.map((tool) => (
                      <button
                        key={tool.id}
                        type="button"
                        className={`nav-item ${activeRoute === tool.id ? 'active' : ''}`}
                        onClick={() => navigate(tool.id)}
                      >
                        <ToolIcon name={tool.icon} size={15} />
                        <span>{tool.name}</span>
                      </button>
                    ))
                  : null}
              </div>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className={`nav-item ${activeRoute === 'settings' ? 'active' : ''}`}
            onClick={() => navigate('settings')}
          >
            <Settings size={16} />
            <span>Settings & Data</span>
          </button>
        </div>
      </aside>
    </>
  );
}
