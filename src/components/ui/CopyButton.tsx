import { Check, Copy } from 'lucide-react';
import { useCopyFeedback } from '../../hooks/useCopyFeedback';
import { Button } from './Button';

interface CopyButtonProps {
  value: string;
  label?: string;
  size?: 'sm' | 'md';
  disabled?: boolean;
}

export function CopyButton({ value, label = 'Copy', size = 'sm', disabled }: CopyButtonProps) {
  const { copied, copy } = useCopyFeedback();

  return (
    <Button
      size={size}
      variant={copied ? 'primary' : 'secondary'}
      disabled={disabled || !value}
      onClick={() => void copy(value)}
      icon={copied ? <Check size={14} /> : <Copy size={14} />}
      aria-label={copied ? 'Copied to clipboard' : label}
    >
      {copied ? 'Copied' : label}
    </Button>
  );
}
