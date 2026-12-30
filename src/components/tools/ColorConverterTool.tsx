import { useMemo, useState } from 'react';
import {
  contrastRatio,
  hexToRgb,
  normalizeHex,
  rgbToHsl,
  wcagRating,
} from '../../utils/color';
import { Badge } from '../ui/Badge';
import { CopyButton } from '../ui/CopyButton';
import { ErrorBanner } from '../ui/Feedback';
import { Panel } from '../ui/Panel';

export function ColorConverterTool() {
  const [foreground, setForeground] = useState('#6366f1');
  const [background, setBackground] = useState('#0b0f17');

  const normalizedFg = normalizeHex(foreground);
  const rgb = normalizedFg ? hexToRgb(normalizedFg) : null;
  const hsl = rgb ? rgbToHsl(rgb) : null;
  const ratio = contrastRatio(foreground, background);
  const rating = ratio !== null ? wcagRating(ratio) : null;

  const rgbText = rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : '';
  const hslText = hsl ? `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` : '';

  return (
    <div className="stack-md">
      <div className="grid-2">
        <Panel title="Foreground Color" padded>
          <div className="row">
            <input
              aria-label="Pick foreground color"
              type="color"
              value={normalizedFg ?? '#6366f1'}
              onChange={(event) => setForeground(event.target.value)}
              style={{ width: 44, height: 36, padding: 0, border: 'none', background: 'none' }}
            />
            <input
              aria-label="Foreground HEX value"
              className="input font-mono"
              value={foreground}
              onChange={(event) => setForeground(event.target.value)}
            />
          </div>
        </Panel>
        <Panel title="Background Color (for contrast)" padded>
          <div className="row">
            <input
              aria-label="Pick background color"
              type="color"
              value={normalizeHex(background) ?? '#0b0f17'}
              onChange={(event) => setBackground(event.target.value)}
              style={{ width: 44, height: 36, padding: 0, border: 'none', background: 'none' }}
            />
            <input
              aria-label="Background HEX value"
              className="input font-mono"
              value={background}
              onChange={(event) => setBackground(event.target.value)}
            />
          </div>
        </Panel>
      </div>

      {!normalizedFg ? <ErrorBanner message="Enter a valid 3-digit or 6-digit HEX color." /> : null}

      {normalizedFg && rgb && hsl ? (
        <div className="grid-3">
          <Panel title="HEX" actions={<CopyButton value={normalizedFg} />} padded>
            <code className="font-mono">{normalizedFg}</code>
          </Panel>
          <Panel title="RGB" actions={<CopyButton value={rgbText} />} padded>
            <code className="font-mono">{rgbText}</code>
          </Panel>
          <Panel title="HSL" actions={<CopyButton value={hslText} />} padded>
            <code className="font-mono">{hslText}</code>
          </Panel>
        </div>
      ) : null}

      {ratio !== null && rating ? (
        <Panel
          title="WCAG Contrast Preview"
          actions={
            <div className="row">
              <Badge tone="accent">{ratio.toFixed(2)}:1</Badge>
              <Badge tone={rating.aa ? 'success' : 'danger'}>AA {rating.aa ? 'Pass' : 'Fail'}</Badge>
              <Badge tone={rating.aaa ? 'success' : 'warning'}>AAA {rating.aaa ? 'Pass' : 'Fail'}</Badge>
              <Badge tone={rating.aaLarge ? 'success' : 'danger'}>
                Large AA {rating.aaLarge ? 'Pass' : 'Fail'}
              </Badge>
            </div>
          }
          padded
        >
          <div
            style={{
              background: normalizeHex(background) ?? '#0b0f17',
              color: normalizedFg ?? '#f8fafc',
              padding: 'var(--space-6)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, marginBottom: 4 }}>
              Readable Interface Typography
            </div>
            <p style={{ fontSize: 'var(--text-sm)' }}>
              The quick brown fox jumps over the lazy dog — 0123456789.
            </p>
          </div>
        </Panel>
      ) : null}
    </div>
  );
}
