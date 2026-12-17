
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Dashboard from '../pages/Dashboard';
import { dataService } from '../services/dataService';

vi.mock('../services/dataService', () => ({
  dataService: {
    getData: vi.fn(),
  },
}));

describe('Dashboard Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    dataService.getData.mockResolvedValue([
      {
        id: 1,
        title: 'Create Login Page',
        project: 'Website Development',
        assignee: 'Admin',
        status: 'Completed',
        priority: 'High',
        dueDate: '2026-12-10',
      },
      {
        id: 2,
        title: 'Design Dashboard',
        project: 'Admin Dashboard',
        assignee: 'John',
        status: 'In Progress',
        priority: 'Medium',
        dueDate: '2026-12-20',
      },
      {
        id: 3,
        title: 'Create Homepage',
        project: 'Website Development',
        assignee: 'Sarah',
        status: 'Pending',
        priority: 'High',
        dueDate: '2026-12-22',
      },
    ]);
  });

  it('should display dashboard heading', async () => {
    render(<Dashboard />);

    expect(
      await screen.findByRole('heading', { name: 'Dashboard' })
    ).toBeInTheDocument();
  });

  it('should display task statistics', async () => {
    render(<Dashboard />);

    expect(
      await screen.findByText('Total Tasks')
    ).toBeInTheDocument();

    expect(screen.getAllByText('In Progress').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Completed').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Pending').length).toBeGreaterThan(0);
  });

  it('should display recent tasks', async () => {
    render(<Dashboard />);

    expect(
      await screen.findByText('Create Login Page')
    ).toBeInTheDocument();

    expect(
      screen.getAllByText('Design Dashboard').length
    ).toBeGreaterThan(0);

    expect(
      screen.getAllByText('Create Homepage').length
    ).toBeGreaterThan(0);
  });

  it('should display empty state when no tasks exist', async () => {
    dataService.getData.mockResolvedValue([]);

    render(<Dashboard />);

    expect(
      await screen.findByText('No tasks available. Add your first task!')
    ).toBeInTheDocument();
  });
});
