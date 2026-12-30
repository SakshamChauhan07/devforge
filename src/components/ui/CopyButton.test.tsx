import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CopyButton } from './CopyButton';

describe('CopyButton', () => {
  it('copies text to clipboard and displays Copied feedback', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<CopyButton value="hello world" />);

    await user.click(screen.getByRole('button', { name: 'Copy' }));
    expect(writeText).toHaveBeenCalledWith('hello world');
    expect(await screen.findByText('Copied')).toBeInTheDocument();
  });

  it('disables itself when value is empty', () => {
    render(<CopyButton value="" />);
    expect(screen.getByRole('button', { name: 'Copy' })).toBeDisabled();
  });
});
