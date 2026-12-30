import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Trash2 } from 'lucide-react';
import { STORAGE_KEYS } from '../../constants/navigation';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import type { PomodoroSession } from '../../types/app';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Panel } from '../ui/Panel';
import { SegmentedControl } from '../ui/SegmentedControl';

type TimerMode = 'focus' | 'short-break' | 'long-break';

const DURATIONS: Record<TimerMode, number> = {
  focus: 25,
  'short-break': 5,
  'long-break': 15,
};

const INITIAL_SESSIONS: PomodoroSession[] = [];

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, '0');
  const secs = (totalSeconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

export function PomodoroTimerTool() {
  const [mode, setMode] = useState<TimerMode>('focus');
  const [secondsLeft, setSecondsLeft] = useState(DURATIONS.focus * 60);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useLocalStorage<PomodoroSession[]>(
    STORAGE_KEYS.pomodoroSessions,
    INITIAL_SESSIONS,
  );

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setSessions((list) => [
            {
              id: `pom-${Date.now()}`,
              mode,
              durationMinutes: DURATIONS[mode],
              completedAt: Date.now(),
            },
            ...list,
          ].slice(0, 20));
          return DURATIONS[mode] * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, mode, setSessions]);

  const switchMode = (nextMode: TimerMode) => {
    setRunning(false);
    setMode(nextMode);
    setSecondsLeft(DURATIONS[nextMode] * 60);
  };

  const progress = 1 - secondsLeft / (DURATIONS[mode] * 60);
  const focusCount = sessions.filter((s) => s.mode === 'focus').length;

  return (
    <div className="split-pane">
      <Panel title="Focus Timer" padded>
        <div className="stack-md" style={{ alignItems: 'center', textAlign: 'center', padding: 'var(--space-4) 0' }}>
          <SegmentedControl
            ariaLabel="Timer mode"
            value={mode}
            onChange={switchMode}
            options={[
              { value: 'focus', label: 'Focus (25m)' },
              { value: 'short-break', label: 'Short (5m)' },
              { value: 'long-break', label: 'Long (15m)' },
            ]}
          />

          <div
            className="font-mono"
            style={{
              fontSize: '4.25rem',
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 1.1,
              margin: 'var(--space-4) 0 var(--space-2)',
            }}
          >
            {formatClock(secondsLeft)}
          </div>

          <div
            style={{
              width: '100%',
              maxWidth: 320,
              height: 6,
              borderRadius: 'var(--radius-full)',
              background: 'var(--bg-muted)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${Math.round(progress * 100)}%`,
                height: '100%',
                background: 'var(--accent-500)',
                transition: 'width 300ms linear',
              }}
            />
          </div>

          <div className="row" style={{ marginTop: 'var(--space-4)' }}>
            <Button
              variant="primary"
              size="lg"
              icon={running ? <Pause size={16} /> : <Play size={16} />}
              onClick={() => setRunning((prev) => !prev)}
            >
              {running ? 'Pause' : 'Start'}
            </Button>
            <Button
              size="lg"
              icon={<RotateCcw size={16} />}
              onClick={() => {
                setRunning(false);
                setSecondsLeft(DURATIONS[mode] * 60);
              }}
            >
              Reset
            </Button>
          </div>
        </div>
      </Panel>

      <Panel
        title={`Completed Sessions (${focusCount} focus)`}
        actions={
          sessions.length > 0 ? (
            <Button size="sm" variant="ghost" icon={<Trash2 size={14} />} onClick={() => setSessions([])}>
              Clear
            </Button>
          ) : null
        }
        padded
      >
        {sessions.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
            Completed intervals are stored locally in your browser.
          </p>
        ) : (
          <div className="stack-sm">
            {sessions.map((session) => (
              <div key={session.id} className="row-between" style={{ fontSize: 'var(--text-xs)' }}>
                <div className="row">
                  <Badge tone={session.mode === 'focus' ? 'accent' : 'success'}>{session.mode}</Badge>
                  <span>{session.durationMinutes} min</span>
                </div>
                <span style={{ color: 'var(--text-muted)' }}>
                  {new Date(session.completedAt).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}
