import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SegmentedControl } from './SegmentedControl';
import { Switch } from './Switch';

describe('SegmentedControl and Switch', () => {
  it('switches active radio option on click', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <SegmentedControl
        ariaLabel="Indent"
        value="2"
        onChange={onChange}
        options={[
          { value: '2', label: '2 spaces' },
          { value: '4', label: '4 spaces' },
        ]}
      />,
    );

    await user.click(screen.getByRole('radio', { name: '4 spaces' }));
    expect(onChange).toHaveBeenCalledWith('4');
  });

  it('toggles accessible switch state', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Switch id="s1" label="Minify" checked={false} onChange={onChange} />);

    const toggle = screen.getByRole('switch');
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    await user.click(toggle);
    expect(onChange).toHaveBeenCalledWith(true);
  });
});
