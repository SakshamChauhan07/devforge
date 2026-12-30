import { lazy, type ComponentType } from 'react';
import type { ToolDefinition } from '../types/tool';

export const TOOL_COMPONENTS: Record<ToolDefinition['id'], ComponentType> = {
  'json-formatter': lazy(() =>
    import('../components/tools/JsonFormatterTool').then((m) => ({ default: m.JsonFormatterTool })),
  ),
  'json-to-ts': lazy(() =>
    import('../components/tools/JsonToTsTool').then((m) => ({ default: m.JsonToTsTool })),
  ),
  base64: lazy(() =>
    import('../components/tools/Base64Tool').then((m) => ({ default: m.Base64Tool })),
  ),
  'url-parser': lazy(() =>
    import('../components/tools/UrlParserTool').then((m) => ({ default: m.UrlParserTool })),
  ),
  'jwt-decoder': lazy(() =>
    import('../components/tools/JwtDecoderTool').then((m) => ({ default: m.JwtDecoderTool })),
  ),
  'regex-tester': lazy(() =>
    import('../components/tools/RegexTesterTool').then((m) => ({ default: m.RegexTesterTool })),
  ),
  'diff-checker': lazy(() =>
    import('../components/tools/DiffCheckerTool').then((m) => ({ default: m.DiffCheckerTool })),
  ),
  'uuid-generator': lazy(() =>
    import('../components/tools/UuidGeneratorTool').then((m) => ({ default: m.UuidGeneratorTool })),
  ),
  'hash-generator': lazy(() =>
    import('../components/tools/HashGeneratorTool').then((m) => ({ default: m.HashGeneratorTool })),
  ),
  'password-generator': lazy(() =>
    import('../components/tools/PasswordGeneratorTool').then((m) => ({
      default: m.PasswordGeneratorTool,
    })),
  ),
  'color-converter': lazy(() =>
    import('../components/tools/ColorConverterTool').then((m) => ({
      default: m.ColorConverterTool,
    })),
  ),
  'cron-explainer': lazy(() =>
    import('../components/tools/CronExplainerTool').then((m) => ({ default: m.CronExplainerTool })),
  ),
  'timestamp-converter': lazy(() =>
    import('../components/tools/TimestampConverterTool').then((m) => ({
      default: m.TimestampConverterTool,
    })),
  ),
  'case-converter': lazy(() =>
    import('../components/tools/CaseConverterTool').then((m) => ({ default: m.CaseConverterTool })),
  ),
  'markdown-preview': lazy(() =>
    import('../components/tools/MarkdownPreviewTool').then((m) => ({
      default: m.MarkdownPreviewTool,
    })),
  ),
  'number-base': lazy(() =>
    import('../components/tools/NumberBaseTool').then((m) => ({ default: m.NumberBaseTool })),
  ),
  'snippet-manager': lazy(() =>
    import('../components/tools/SnippetManagerTool').then((m) => ({
      default: m.SnippetManagerTool,
    })),
  ),
  'pomodoro-timer': lazy(() =>
    import('../components/tools/PomodoroTimerTool').then((m) => ({ default: m.PomodoroTimerTool })),
  ),
};
