export type DiffKind = 'added' | 'removed' | 'unchanged';

export interface DiffLine {
  kind: DiffKind;
  value: string;
  lineNumber: number;
}

export interface DiffSummary {
  lines: DiffLine[];
  added: number;
  removed: number;
  unchanged: number;
}

export function computeLineDiff(leftText: string, rightText: string): DiffSummary {
  const left = leftText ? leftText.split('\n') : [];
  const right = rightText ? rightText.split('\n') : [];
  const m = left.length;
  const n = right.length;

  const dp: number[][] = Array.from({ length: m + 1 }, () => Array<number>(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i -= 1) {
    for (let j = n - 1; j >= 0; j -= 1) {
      dp[i][j] =
        left[i] === right[j] ? 1 + dp[i + 1][j + 1] : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const lines: DiffLine[] = [];
  let i = 0;
  let j = 0;
  let added = 0;
  let removed = 0;
  let unchanged = 0;

  while (i < m && j < n) {
    if (left[i] === right[j]) {
      lines.push({ kind: 'unchanged', value: left[i], lineNumber: j + 1 });
      unchanged += 1;
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      lines.push({ kind: 'removed', value: left[i], lineNumber: i + 1 });
      removed += 1;
      i += 1;
    } else {
      lines.push({ kind: 'added', value: right[j], lineNumber: j + 1 });
      added += 1;
      j += 1;
    }
  }

  while (i < m) {
    lines.push({ kind: 'removed', value: left[i], lineNumber: i + 1 });
    removed += 1;
    i += 1;
  }

  while (j < n) {
    lines.push({ kind: 'added', value: right[j], lineNumber: j + 1 });
    added += 1;
    j += 1;
  }

  return { lines, added, removed, unchanged };
}
