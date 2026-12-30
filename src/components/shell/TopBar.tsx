import { Keyboard, Menu, Moon, Search, Sun } from 'lucide-react';
import { getToolById } from '../../data/toolRegistry';
import type { ThemeMode } from '../../types/app';
import type { RouteId } from '../../types/tool';
import { Kbd } from '../ui/Badge';
import { IconButton } from '../ui/IconButton';

interface TopBarProps {
  activeRoute: RouteId;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  onOpenShortcuts: () => void;
  onOpenMobileMenu: () => void;
}

export function TopBar({
  activeRoute,
  theme,
  onToggleTheme,
  onOpenPalette,
  onOpenShortcuts,
  onOpenMobileMenu,
}: TopBarProps) {
  const activeTool =
    activeRoute !== 'home' && activeRoute !== 'settings' ? getToolById(activeRoute) : undefined;
  const label =
    activeRoute === 'home' ? 'Dashboard' : activeRoute === 'settings' ? 'Settings' : activeTool?.name;

  return (
    <header className="topbar">
      <div className="row">
        <IconButton
          className="mobile-menu-btn"
          label="Open navigation menu"
          onClick={onOpenMobileMenu}
        >
          <Menu size={18} />
        </IconButton>
        <div className="row" style={{ fontSize: 'var(--text-sm)', gap: 6 }}>
          <span style={{ color: 'var(--text-muted)' }}>DevForge</span>
          <span style={{ color: 'var(--text-muted)' }}>/</span>
          <strong>{label ?? 'Tool'}</strong>
        </div>
      </div>

      <div className="row">
        <button type="button" className="cmd-trigger" onClick={onOpenPalette}>
          <span className="row" style={{ gap: 6 }}>
            <Search size={14} />
            <span>Search tools...</span>
          </span>
          <Kbd>Ctrl+K</Kbd>
        </button>

        <IconButton label="Keyboard shortcuts" onClick={onOpenShortcuts}>
          <Keyboard size={17} />
        </IconButton>

        <IconButton
          label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={onToggleTheme}
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </IconButton>
      </div>
    </header>
  );
}
