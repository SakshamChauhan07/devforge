import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ColorConverterTool } from './ColorConverterTool';

describe('ColorConverterTool', () => {
  it('shows RGB, HSL, and WCAG badges for valid HEX input', async () => {
    const user = userEvent.setup();
    render(<ColorConverterTool />);

    const fgInput = screen.getByLabelText('Foreground HEX value');
    await user.clear(fgInput);
    await user.type(fgInput, '#ffffff');

    expect(screen.getByText('rgb(255, 255, 255)')).toBeInTheDocument();
    expect(screen.getByText('hsl(0, 0%, 100%)')).toBeInTheDocument();
    expect(screen.getByText(/^AA Pass$/i)).toBeInTheDocument();
  });
});
