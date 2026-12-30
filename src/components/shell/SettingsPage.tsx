import { Download, RotateCcw, Upload } from 'lucide-react';
import { useRef } from 'react';
import { STORAGE_KEYS } from '../../constants/navigation';
import { useToast } from '../../hooks/useToast';
import type { AccentColor, AppSettings, EditorFontSize, ThemeMode } from '../../types/app';
import { downloadTextFile } from '../../utils/browser';
import { Button } from '../ui/Button';
import { Panel } from '../ui/Panel';
import { SegmentedControl } from '../ui/SegmentedControl';

interface SettingsPageProps {
  settings: AppSettings;
  onUpdate: (patch: Partial<AppSettings>) => void;
  onResetAll: () => void;
}

const ACCENTS: { id: AccentColor; label: string; color: string }[] = [
  { id: 'indigo', label: 'Indigo', color: '#6366f1' },
  { id: 'emerald', label: 'Emerald', color: '#10b981' },
  { id: 'amber', label: 'Amber', color: '#f59e0b' },
  { id: 'rose', label: 'Rose', color: '#f43f5e' },
];

export function SettingsPage({ settings, onUpdate, onResetAll }: SettingsPageProps) {
  const { pushToast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);

  const exportBackup = () => {
    const payload = Object.values(STORAGE_KEYS).reduce<Record<string, unknown>>((acc, key) => {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        try {
          acc[key] = JSON.parse(raw);
        } catch {
          acc[key] = raw;
        }
      }
      return acc;
    }, {});
    downloadTextFile(
      'devforge-backup.json',
      JSON.stringify({ exportedAt: new Date().toISOString(), data: payload }, null, 2),
      'application/json',
    );
    pushToast('Exported DevForge backup', 'success');
  };

  const importBackup = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as { data?: Record<string, unknown> };
      const data = parsed.data;
      if (!data || typeof data !== 'object') {
        throw new Error('Invalid backup structure');
      }
      const allowedKeys = new Set<string>(Object.values(STORAGE_KEYS));
      Object.entries(data).forEach(([key, value]) => {
        if (allowedKeys.has(key)) {
          window.localStorage.setItem(key, JSON.stringify(value));
        }
      });
      pushToast('Backup imported — reload page to apply all data', 'success');
    } catch {
      pushToast('Failed to import backup file', 'error');
    }
  };

  return (
    <div className="stack-md animate-fade-in" style={{ maxWidth: 780 }}>
      <div>
        <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, letterSpacing: '-0.02em' }}>
          Settings & Local Data
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', marginTop: 4 }}>
          Customize your DevForge appearance and back up or reset locally stored state.
        </p>
      </div>

      <Panel title="Appearance" padded>
        <div className="stack-md">
          <div className="row-between">
            <span>Color Theme</span>
            <SegmentedControl<ThemeMode>
              ariaLabel="Color theme"
              value={settings.theme}
              onChange={(theme) => onUpdate({ theme })}
              options={[
                { value: 'dark', label: 'Dark' },
                { value: 'light', label: 'Light' },
              ]}
            />
          </div>

          <div className="row-between">
            <span>Accent Color</span>
            <div className="row-wrap">
              {ACCENTS.map((accent) => (
                <button
                  key={accent.id}
                  type="button"
                  className={`btn btn-sm ${settings.accent === accent.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => onUpdate({ accent: accent.id })}
                >
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: accent.color,
                    }}
                  />
                  {accent.label}
                </button>
              ))}
            </div>
          </div>

          <div className="row-between">
            <span>Editor Font Size</span>
            <SegmentedControl<EditorFontSize>
              ariaLabel="Editor font size"
              value={settings.editorFontSize}
              onChange={(editorFontSize) => onUpdate({ editorFontSize })}
              options={[
                { value: 'sm', label: 'Small' },
                { value: 'md', label: 'Medium' },
                { value: 'lg', label: 'Large' },
              ]}
            />
          </div>
        </div>
      </Panel>

      <Panel title="Local Backup & Reset" padded>
        <div className="stack-md">
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
            All preferences, pinned tools, snippets, and timer sessions live strictly in your
            browser&apos;s localStorage.
          </p>
          <div className="row-wrap">
            <Button icon={<Download size={15} />} onClick={exportBackup}>
              Export JSON Backup
            </Button>
            <Button icon={<Upload size={15} />} onClick={() => fileRef.current?.click()}>
              Import Backup
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              hidden
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void importBackup(file);
                event.target.value = '';
              }}
            />
            <Button variant="danger" icon={<RotateCcw size={15} />} onClick={onResetAll}>
              Reset Local Data
            </Button>
          </div>
        </div>
      </Panel>
    </div>
  );
}
