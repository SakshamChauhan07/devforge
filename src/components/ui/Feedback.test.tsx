import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmptyState, ErrorBanner } from './Feedback';

describe('Feedback components', () => {
  it('renders ErrorBanner with alert role', () => {
    render(<ErrorBanner message="Something failed" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Something failed');
  });

  it('renders EmptyState title and description', () => {
    render(<EmptyState title="No items" description="Add one to begin." />);
    expect(screen.getByText('No items')).toBeInTheDocument();
    expect(screen.getByText('Add one to begin.')).toBeInTheDocument();
  });
});
