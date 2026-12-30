import {
  Binary,
  Braces,
  CalendarClock,
  CaseSensitive,
  Clock,
  Code2,
  FileCode2,
  FileDiff,
  FileText,
  Fingerprint,
  Hash,
  KeyRound,
  Link2,
  Palette,
  Regex,
  ShieldCheck,
  Timer,
  Wrench,
} from 'lucide-react';

interface ToolIconProps {
  name: string;
  size?: number;
}

export function ToolIcon({ name, size = 16 }: ToolIconProps) {
  switch (name) {
    case 'braces':
      return <Braces size={size} />;
    case 'file-code':
      return <FileCode2 size={size} />;
    case 'binary':
      return <Binary size={size} />;
    case 'link':
      return <Link2 size={size} />;
    case 'shield':
      return <ShieldCheck size={size} />;
    case 'regex':
      return <Regex size={size} />;
    case 'diff':
      return <FileDiff size={size} />;
    case 'fingerprint':
      return <Fingerprint size={size} />;
    case 'hash':
      return <Hash size={size} />;
    case 'key':
      return <KeyRound size={size} />;
    case 'palette':
      return <Palette size={size} />;
    case 'calendar-clock':
      return <CalendarClock size={size} />;
    case 'clock':
      return <Clock size={size} />;
    case 'case':
      return <CaseSensitive size={size} />;
    case 'file-text':
      return <FileText size={size} />;
    case 'code':
      return <Code2 size={size} />;
    case 'timer':
      return <Timer size={size} />;
    default:
      return <Wrench size={size} />;
  }
}
