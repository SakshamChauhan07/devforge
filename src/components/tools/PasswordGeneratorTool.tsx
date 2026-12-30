import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import {
  estimatePasswordStrength,
  generatePassword,
  type PasswordOptions,
} from '../../utils/password';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { CopyButton } from '../ui/CopyButton';
import { Panel } from '../ui/Panel';
import { Switch } from '../ui/Switch';

const DEFAULT_OPTIONS: PasswordOptions = {
  length: 20,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
};

export function PasswordGeneratorTool() {
  const [options, setOptions] = useState<PasswordOptions>(DEFAULT_OPTIONS);
  const [password, setPassword] = useState(() => generatePassword(DEFAULT_OPTIONS));

  const strength = useMemo(() => estimatePasswordStrength(options), [options]);

  const updateOption = <K extends keyof PasswordOptions>(key: K, value: PasswordOptions[K]) => {
    const next = { ...options, [key]: value };
    setOptions(next);
    setPassword(generatePassword(next));
  };

  return (
    <div className="stack-md">
      <Panel
        title="Generated Password"
        actions={
          <div className="row">
            <Badge tone={strength.tone}>
              {strength.label} ({strength.entropyBits} bits)
            </Badge>
            <CopyButton value={password} />
            <Button
              size="sm"
              variant="primary"
              icon={<RefreshCw size={14} />}
              onClick={() => setPassword(generatePassword(options))}
            >
              Regenerate
            </Button>
          </div>
        }
        padded
      >
        <div
          className="font-mono"
          style={{
            fontSize: 'var(--text-xl)',
            wordBreak: 'break-all',
            padding: 'var(--space-3)',
            background: 'var(--bg-code)',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {password || 'Enable at least one character set.'}
        </div>
      </Panel>

      <Panel title="Options" padded>
        <div className="stack-md">
          <div>
            <div className="row-between" style={{ marginBottom: 6 }}>
              <label className="label" htmlFor="pw-length" style={{ marginBottom: 0 }}>
                Length
              </label>
              <Badge tone="accent">{options.length}</Badge>
            </div>
            <input
              id="pw-length"
              type="range"
              min={8}
              max={64}
              value={options.length}
              style={{ width: '100%', accentColor: 'var(--accent-500)' }}
              onChange={(event) => updateOption('length', Number(event.target.value))}
            />
          </div>

          <div className="grid-2">
            <Switch
              id="pw-upper"
              label="Uppercase (A-Z)"
              checked={options.uppercase}
              onChange={(value) => updateOption('uppercase', value)}
            />
            <Switch
              id="pw-lower"
              label="Lowercase (a-z)"
              checked={options.lowercase}
              onChange={(value) => updateOption('lowercase', value)}
            />
            <Switch
              id="pw-num"
              label="Numbers (0-9)"
              checked={options.numbers}
              onChange={(value) => updateOption('numbers', value)}
            />
            <Switch
              id="pw-sym"
              label="Symbols (!@#$...)"
              checked={options.symbols}
              onChange={(value) => updateOption('symbols', value)}
            />
          </div>
        </div>
      </Panel>
    </div>
  );
}
