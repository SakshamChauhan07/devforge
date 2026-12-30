import { useEffect } from 'react';

interface ShortcutOptions {
  ctrlOrMeta?: boolean;
  shift?: boolean;
  allowInInputs?: boolean;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

export function useKeyboardShortcut(
  key: string,
  handler: (event: KeyboardEvent) => void,
  options: ShortcutOptions = {},
) {
  const { ctrlOrMeta = false, shift = false, allowInInputs = false } = options;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (ctrlOrMeta && !(event.ctrlKey || event.metaKey)) return;
      if (!ctrlOrMeta && (event.ctrlKey || event.metaKey || event.altKey)) return;
      if (shift && !event.shiftKey) return;
      if (!allowInInputs && !ctrlOrMeta && isEditableTarget(event.target)) return;
      if (event.key.toLowerCase() !== key.toLowerCase()) return;

      handler(event);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [key, handler, ctrlOrMeta, shift, allowInInputs]);
}
