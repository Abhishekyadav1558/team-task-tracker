
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import ErrorBoundary from '../components/ErrorBoundary';

function BrokenComponent() {
  throw new Error('Test application error');
}

describe('ErrorBoundary Component', () => {
  it('should display children when there is no error', () => {
    render(
      <ErrorBoundary>
        <h1>Dashboard Content</h1>
      </ErrorBoundary>
    );

    expect(
      screen.getByText('Dashboard Content')
    ).toBeInTheDocument();
  });

  it('should display fallback UI when an error occurs', () => {
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>
    );

    expect(
      screen.getByText('Something went wrong!')
    ).toBeInTheDocument();

    expect(
      screen.getByText('An unexpected error occurred.')
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: 'Reload Application' })
    ).toBeInTheDocument();

    consoleError.mockRestore();
  });
});
