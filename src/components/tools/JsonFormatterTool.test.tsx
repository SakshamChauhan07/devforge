import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { JsonFormatterTool } from './JsonFormatterTool';

describe('JsonFormatterTool', () => {
  it('validates sample JSON and shows minify toggle', async () => {
    const user = userEvent.setup();
    render(<JsonFormatterTool />);

    expect(screen.getByText(/Valid object/i)).toBeInTheDocument();
    const output = screen.getByLabelText('Formatted JSON output') as HTMLTextAreaElement;
    expect(output.value).toContain('\n');

    await user.click(screen.getByRole('switch', { name: 'Minify' }));
    expect(output.value).not.toContain('\n');
  });

  it('displays error banner on malformed JSON', async () => {
    const user = userEvent.setup();
    render(<JsonFormatterTool />);

    const input = screen.getByLabelText('Input JSON');
    await user.clear(input);
    await user.type(input, '{{bad');
    expect(screen.getByRole('alert')).toHaveTextContent(/JSON Error/i);
  });
});
