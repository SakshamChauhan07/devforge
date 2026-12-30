export interface RegexMatchEntry {
  index: number;
  match: string;
  groups: string[];
}

export interface RegexSegment {
  text: string;
  isMatch: boolean;
}

export interface RegexEvaluation {
  valid: boolean;
  matches: RegexMatchEntry[];
  segments: RegexSegment[];
  error?: string;
}

export function evaluateRegex(pattern: string, flags: string, text: string): RegexEvaluation {
  if (!pattern) {
    return {
      valid: true,
      matches: [],
      segments: text ? [{ text, isMatch: false }] : [],
    };
  }

  const normalizedFlags = Array.from(new Set(flags.replace(/[^dgimsuvy]/g, '').split(''))).join('');

  let regex: RegExp;
  try {
    regex = new RegExp(pattern, normalizedFlags);
  } catch (err) {
    return {
      valid: false,
      matches: [],
      segments: [{ text, isMatch: false }],
      error: err instanceof Error ? err.message : 'Invalid regular expression',
    };
  }

  const matches: RegexMatchEntry[] = [];
  const segments: RegexSegment[] = [];
  let cursor = 0;

  if (regex.global) {
    let safety = 0;
    let current = regex.exec(text);
    while (current !== null && safety < 500) {
      safety += 1;
      const start = current.index;
      const end = start + current[0].length;
      if (start > cursor) {
        segments.push({ text: text.slice(cursor, start), isMatch: false });
      }
      if (current[0].length > 0) {
        segments.push({ text: current[0], isMatch: true });
      }
      cursor = end;
      matches.push({
        index: start,
        match: current[0],
        groups: current.slice(1).map((group) => group ?? ''),
      });
      if (current[0].length === 0) {
        regex.lastIndex += 1;
      }
      current = regex.exec(text);
    }
  } else {
    const single = regex.exec(text);
    if (single) {
      if (single.index > 0) {
        segments.push({ text: text.slice(0, single.index), isMatch: false });
      }
      segments.push({ text: single[0], isMatch: true });
      cursor = single.index + single[0].length;
      matches.push({
        index: single.index,
        match: single[0],
        groups: single.slice(1).map((group) => group ?? ''),
      });
    }
  }

  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), isMatch: false });
  }

  return { valid: true, matches, segments };
}
