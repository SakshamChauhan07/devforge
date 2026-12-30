export interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

export interface PasswordStrength {
  entropyBits: number;
  label: 'Weak' | 'Fair' | 'Strong' | 'Very strong';
  tone: 'danger' | 'warning' | 'success' | 'accent';
}

const CHARSETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{}<>?/',
};

export function getCharsetPool(options: PasswordOptions): string {
  let pool = '';
  if (options.uppercase) pool += CHARSETS.uppercase;
  if (options.lowercase) pool += CHARSETS.lowercase;
  if (options.numbers) pool += CHARSETS.numbers;
  if (options.symbols) pool += CHARSETS.symbols;
  return pool;
}

export function generatePassword(options: PasswordOptions): string {
  const pool = getCharsetPool(options);
  if (!pool) return '';

  const length = Math.max(4, Math.min(128, Math.floor(options.length)));
  const bytes = new Uint32Array(length);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 0xffffffff);
    }
  }

  return Array.from(bytes, (value) => pool[value % pool.length]).join('');
}

export function estimatePasswordStrength(options: PasswordOptions): PasswordStrength {
  const pool = getCharsetPool(options);
  if (!pool || options.length <= 0) {
    return { entropyBits: 0, label: 'Weak', tone: 'danger' };
  }
  const entropyBits = Math.round(options.length * Math.log2(pool.length));
  if (entropyBits < 45) return { entropyBits, label: 'Weak', tone: 'danger' };
  if (entropyBits < 68) return { entropyBits, label: 'Fair', tone: 'warning' };
  if (entropyBits < 96) return { entropyBits, label: 'Strong', tone: 'success' };
  return { entropyBits, label: 'Very strong', tone: 'accent' };
}
