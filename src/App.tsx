import { Suspense, useCallback, useEffect, useState } from 'react';
import { CommandPalette } from './components/shell/CommandPalette';
import { DashboardPage } from './components/shell/DashboardPage';
import { ErrorBoundary } from './components/shell/ErrorBoundary';
import { SettingsPage } from './components/shell/SettingsPage';
import { ShortcutsModal } from './components/shell/ShortcutsModal';
import { Sidebar } from './components/shell/Sidebar';
import { TopBar } from './components/shell/TopBar';
import { ToastContainer } from './components/ui/ToastContainer';
import { ToolHeader } from './components/ui/ToolHeader';
import { STORAGE_KEYS } from './constants/navigation';
import { TOOL_COMPONENTS } from './data/toolComponents';
import { getToolById } from './data/toolRegistry';
import { useDocumentTitle } from './hooks/useDocumentTitle';
import { useFavorites } from './hooks/useFavorites';
import { useKeyboardShortcut } from './hooks/useKeyboardShortcut';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTheme } from './hooks/useTheme';
import { ToastProvider, useToast } from './hooks/useToast';
import { useToolHistory } from './hooks/useToolHistory';
import type { AppSettings } from './types/app';
import type { RouteId } from './types/tool';

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  accent: 'indigo',
  editorFontSize: 'md',
  soundEnabled: false,
};

function parseHashRoute(): RouteId {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw || raw === 'home') return 'home';
  if (raw === 'settings') return 'settings';
  return getToolById(raw) ? (raw as RouteId) : 'home';
}

function DevForgeShell() {
  const [route, setRoute] = useState<RouteId>(() => parseHashRoute());
  const [settings, setSettings] = useLocalStorage<AppSettings>(
    STORAGE_KEYS.settings,
    DEFAULT_SETTINGS,
  );
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { history, recordVisit, clearHistory } = useToolHistory();
  const { pushToast } = useToast();

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useTheme(settings.theme, settings.accent, settings.editorFontSize);

  const activeTool = route !== 'home' && route !== 'settings' ? getToolById(route) : undefined;
  useDocumentTitle(
    route === 'home' ? 'Dashboard' : route === 'settings' ? 'Settings' : (activeTool?.name ?? ''),
  );

  const navigate = useCallback(
    (nextRoute: RouteId) => {
      setRoute(nextRoute);
      window.location.hash = nextRoute === 'home' ? '' : `#/${nextRoute}`;
      if (nextRoute !== 'home' && nextRoute !== 'settings') {
        recordVisit(nextRoute);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [recordVisit],
  );

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useKeyboardShortcut(
    'k',
    (event) => {
      event.preventDefault();
      setPaletteOpen((prev) => !prev);
    },
    { ctrlOrMeta: true, allowInInputs: true },
  );

  useKeyboardShortcut('?', () => setShortcutsOpen((prev) => !prev));
  useKeyboardShortcut(
    'Escape',
    () => {
      setPaletteOpen(false);
      setShortcutsOpen(false);
      setMobileMenuOpen(false);
    },
    { allowInInputs: true },
  );

  const updateSettings = (patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const resetAllData = () => {
    Object.values(STORAGE_KEYS).forEach((key) => window.localStorage.removeItem(key));
    setSettings(DEFAULT_SETTINGS);
    clearHistory();
    pushToast('Reset local settings and history', 'info');
  };

  const ActiveComponent = activeTool ? TOOL_COMPONENTS[activeTool.id] : null;

  return (
    <div className="app-shell">
      <a href="#main-content" className="sr-only">
        Skip to main content
      </a>

      <Sidebar
        activeRoute={route}
        favorites={favorites}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onNavigate={navigate}
      />

      <div className="app-main">
        <TopBar
          activeRoute={route}
          theme={settings.theme}
          onToggleTheme={() =>
            updateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })
          }
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenShortcuts={() => setShortcutsOpen(true)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main id="main-content" className="app-content">
          {route === 'home' ? (
            <DashboardPage
              favorites={favorites}
              history={history}
              onNavigate={navigate}
              onOpenPalette={() => setPaletteOpen(true)}
            />
          ) : route === 'settings' ? (
            <SettingsPage
              settings={settings}
              onUpdate={updateSettings}
              onResetAll={resetAllData}
            />
          ) : activeTool && ActiveComponent ? (
            <div className="animate-fade-in">
              <ToolHeader
                title={activeTool.name}
                description={activeTool.description}
                isFavorite={isFavorite(activeTool.id)}
                onToggleFavorite={() => toggleFavorite(activeTool.id)}
              />
              <ErrorBoundary key={activeTool.id}>
                <Suspense
                  fallback={
                    <div style={{ padding: 'var(--space-8)', color: 'var(--text-secondary)' }}>
                      Loading {activeTool.name}...
                    </div>
                  }
                >
                  <ActiveComponent />
                </Suspense>
              </ErrorBoundary>
            </div>
          ) : null}
        </main>
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelect={navigate}
      />
      <ShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
      <ToastContainer />
    </div>
  );
}

export function App() {
  return (
    <ToastProvider>
      <DevForgeShell />
    </ToastProvider>
  );
}
