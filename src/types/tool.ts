export type ToolCategory =
  | 'formatters'
  | 'encoders'
  | 'generators'
  | 'text'
  | 'time-color'
  | 'productivity';

export type RouteId =
  | 'home'
  | 'settings'
  | 'json-formatter'
  | 'json-to-ts'
  | 'base64'
  | 'url-parser'
  | 'jwt-decoder'
  | 'regex-tester'
  | 'diff-checker'
  | 'uuid-generator'
  | 'hash-generator'
  | 'password-generator'
  | 'color-converter'
  | 'cron-explainer'
  | 'timestamp-converter'
  | 'case-converter'
  | 'markdown-preview'
  | 'number-base'
  | 'snippet-manager'
  | 'pomodoro-timer';

export interface ToolDefinition {
  id: Exclude<RouteId, 'home' | 'settings'>;
  name: string;
  shortName: string;
  description: string;
  category: ToolCategory;
  icon: string;
  keywords: string[];
  badge?: string;
}

export interface CategoryMeta {
  id: ToolCategory;
  label: string;
  description: string;
}
