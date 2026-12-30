export interface CronExplanation {
  valid: boolean;
  summary: string;
  parts?: {
    minute: string;
    hour: string;
    dayOfMonth: string;
    month: string;
    dayOfWeek: string;
  };
  error?: string;
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function describeField(
  token: string,
  unit: string,
  formatter?: (val: number) => string,
): string {
  const fmt = (n: string) => (formatter ? formatter(Number(n)) : n);
  if (token === '*') return `every ${unit}`;
  if (/^\*\/\d+$/.test(token)) return `every ${token.slice(2)} ${unit}s`;
  if (/^\d+-\d+$/.test(token)) {
    const [start, end] = token.split('-');
    return `between ${fmt(start)} and ${fmt(end)}`;
  }
  if (token.includes(',')) {
    return `at ${token.split(',').map(fmt).join(', ')}`;
  }
  if (/^\d+$/.test(token)) return `at ${fmt(token)}`;
  return token;
}

function isValidToken(token: string, min: number, max: number): boolean {
  if (token === '*') return true;
  if (/^\*\/(\d+)$/.test(token)) {
    const step = Number(token.slice(2));
    return step >= 1 && step <= max;
  }
  const chunks = token.split(',');
  return chunks.every((chunk) => {
    if (/^\d+$/.test(chunk)) {
      const n = Number(chunk);
      return n >= min && n <= max;
    }
    if (/^(\d+)-(\d+)$/.test(chunk)) {
      const [a, b] = chunk.split('-').map(Number);
      return a >= min && b <= max && a <= b;
    }
    return false;
  });
}

export function explainCron(expression: string): CronExplanation {
  const fields = expression.trim().split(/\s+/);
  if (fields.length !== 5) {
    return {
      valid: false,
      summary: '',
      error: 'Expected a standard 5-field cron expression (min hour dom month dow).',
    };
  }

  const [minute, hour, dayOfMonth, month, dayOfWeek] = fields;
  const checks = [
    isValidToken(minute, 0, 59),
    isValidToken(hour, 0, 23),
    isValidToken(dayOfMonth, 1, 31),
    isValidToken(month, 1, 12),
    isValidToken(dayOfWeek, 0, 7),
  ];

  if (checks.includes(false)) {
    return {
      valid: false,
      summary: '',
      error: 'One or more cron fields contain out-of-range values.',
    };
  }

  const parts = {
    minute: describeField(minute, 'minute'),
    hour: describeField(hour, 'hour'),
    dayOfMonth: describeField(dayOfMonth, 'day of month'),
    month: describeField(month, 'month', (v) => MONTH_NAMES[v - 1] ?? String(v)),
    dayOfWeek: describeField(dayOfWeek, 'day of week', (v) => WEEKDAY_NAMES[v % 7] ?? String(v)),
  };

  let summary = '';
  if (expression.trim() === '* * * * *') {
    summary = 'Runs every minute.';
  } else if (/^\*\/(\d+) \* \* \* \*$/.test(expression.trim())) {
    summary = `Runs every ${minute.slice(2)} minutes.`;
  } else if (/^\d+$/.test(minute) && /^\d+$/.test(hour) && dayOfMonth === '*' && month === '*') {
    const time = `${hour.padStart(2, '0')}:${minute.padStart(2, '0')}`;
    summary =
      dayOfWeek === '*'
        ? `Runs daily at ${time}.`
        : `Runs at ${time} on ${describeField(dayOfWeek, 'day', (v) => WEEKDAY_NAMES[v % 7] ?? String(v))}.`;
  } else {
    summary = `Minute: ${parts.minute}; Hour: ${parts.hour}; Day: ${parts.dayOfMonth}; Month: ${parts.month}; Weekday: ${parts.dayOfWeek}.`;
  }

  return { valid: true, summary, parts };
}
