export interface UrlParamEntry {
  key: string;
  value: string;
}

export interface ParsedUrlInfo {
  protocol: string;
  host: string;
  pathname: string;
  hash: string;
  params: UrlParamEntry[];
  error?: string;
}

export function parseUrlDetails(raw: string): ParsedUrlInfo {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { protocol: '', host: '', pathname: '', hash: '', params: [] };
  }

  try {
    const parsed = new URL(trimmed);
    const params: UrlParamEntry[] = [];
    parsed.searchParams.forEach((value, key) => {
      params.push({ key, value });
    });
    return {
      protocol: parsed.protocol,
      host: parsed.host,
      pathname: parsed.pathname,
      hash: parsed.hash,
      params,
    };
  } catch {
    return {
      protocol: '',
      host: '',
      pathname: '',
      hash: '',
      params: [],
      error: 'Enter a valid absolute URL (including https://).',
    };
  }
}

export function buildUrlFromParams(baseUrl: string, params: UrlParamEntry[]): string {
  try {
    const parsed = new URL(baseUrl.trim());
    parsed.search = '';
    for (const entry of params) {
      if (entry.key.trim()) {
        parsed.searchParams.append(entry.key, entry.value);
      }
    }
    return parsed.toString();
  } catch {
    return baseUrl;
  }
}
