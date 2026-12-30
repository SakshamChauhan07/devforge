import { useMemo, useState } from 'react';
import { explainCron } from '../../utils/cron';
import { Button } from '../ui/Button';
import { CopyButton } from '../ui/CopyButton';
import { ErrorBanner } from '../ui/Feedback';
import { Panel } from '../ui/Panel';

const PRESETS = [
  { label: 'Every minute', value: '* * * * *' },
  { label: 'Every 15 min', value: '*/15 * * * *' },
  { label: 'Daily 09:00', value: '0 9 * * *' },
  { label: 'Weekdays 08:30', value: '30 8 * * 1-5' },
  { label: 'Monthly 1st', value: '0 0 1 * *' },
];

export function CronExplainerTool() {
  const [expression, setExpression] = useState('*/15 * * * *');
  const result = useMemo(() => explainCron(expression), [expression]);

  return (
    <div className="stack-md">
      <Panel title="5-Field Cron Expression" actions={<CopyButton value={expression} />} padded>
        <div className="stack-sm">
          <input
            aria-label="Cron expression"
            className="input font-mono"
            style={{ fontSize: 'var(--text-lg)' }}
            value={expression}
            onChange={(event) => setExpression(event.target.value)}
            placeholder="min hour day month weekday"
          />
          <div className="row-wrap">
            {PRESETS.map((preset) => (
              <Button key={preset.value} size="sm" onClick={() => setExpression(preset.value)}>
                {preset.label}
              </Button>
            ))}
          </div>
        </div>
      </Panel>

      {!result.valid && result.error ? <ErrorBanner message={result.error} /> : null}

      {result.valid && result.parts ? (
        <>
          <Panel title="Plain English Summary" padded>
            <strong style={{ fontSize: 'var(--text-lg)' }}>{result.summary}</strong>
          </Panel>
          <div className="grid-auto">
            <Panel title="Minute (0-59)" padded>
              {result.parts.minute}
            </Panel>
            <Panel title="Hour (0-23)" padded>
              {result.parts.hour}
            </Panel>
            <Panel title="Day of Month (1-31)" padded>
              {result.parts.dayOfMonth}
            </Panel>
            <Panel title="Month (1-12)" padded>
              {result.parts.month}
            </Panel>
            <Panel title="Day of Week (0-7)" padded>
              {result.parts.dayOfWeek}
            </Panel>
          </div>
        </>
      ) : null}
    </div>
  );
}
