import { useEffect, useState } from 'react';
import { computeDigest, formatHashOutput, type HashAlgorithm } from '../../utils/hash';
import { CopyButton } from '../ui/CopyButton';
import { ErrorBanner } from '../ui/Feedback';
import { Panel } from '../ui/Panel';
import { Switch } from '../ui/Switch';

const ALGORITHMS: HashAlgorithm[] = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'];

export function HashGeneratorTool() {
  const [input, setInput] = useState('devforge');
  const [secretKey, setSecretKey] = useState('');
  const [uppercase, setUppercase] = useState(false);
  const [digests, setDigests] = useState<Partial<Record<HashAlgorithm, string>>>({});
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const run = async () => {
      try {
        const entries = await Promise.all(
          ALGORITHMS.map(async (alg) => {
            const hex = await computeDigest(input, alg, secretKey || undefined);
            return [alg, hex] as const;
          }),
        );
        if (!active) return;
        setError('');
        setDigests(Object.fromEntries(entries));
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to compute hash digest.');
      }
    };
    void run();
    return () => {
      active = false;
    };
  }, [input, secretKey]);

  return (
    <div className="stack-md">
      <Panel title="Message Input" padded>
        <div className="stack-sm">
          <textarea
            aria-label="Hash message input"
            className="textarea font-mono"
            rows={4}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Type text to hash..."
          />
          <div className="row-between">
            <div style={{ flex: 1, maxWidth: 360 }}>
              <label className="label" htmlFor="hmac-secret">
                Optional HMAC Secret Key
              </label>
              <input
                id="hmac-secret"
                className="input font-mono"
                value={secretKey}
                onChange={(event) => setSecretKey(event.target.value)}
                placeholder="Leave blank for plain digest"
              />
            </div>
            <Switch id="hash-upper" label="Uppercase hex" checked={uppercase} onChange={setUppercase} />
          </div>
        </div>
      </Panel>

      {error ? <ErrorBanner message={error} /> : null}

      <div className="stack-sm">
        {ALGORITHMS.map((alg) => {
          const formatted = digests[alg] ? formatHashOutput(digests[alg] ?? '', uppercase) : '';
          return (
            <Panel
              key={alg}
              title={secretKey ? `HMAC-${alg}` : alg}
              actions={<CopyButton value={formatted} />}
              padded
            >
              <code
                className="font-mono"
                style={{ wordBreak: 'break-all', fontSize: 'var(--text-xs)' }}
              >
                {formatted || 'Calculating...'}
              </code>
            </Panel>
          );
        })}
      </div>
    </div>
  );
}
