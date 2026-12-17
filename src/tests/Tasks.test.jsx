
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Tasks from '../pages/Tasks';
import { dataService } from '../services/dataService';

vi.mock('../services/dataService', () => ({
  dataService: {
    getData: vi.fn(),
    saveData: vi.fn().mockResolvedValue([]),
  },
}));

describe('Tasks Component', () => {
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
    ]);

    localStorage.clear();
  });

  it('should display tasks', async () => {
    render(<Tasks />);

    expect(
      await screen.findByText('Create Login Page')
    ).toBeInTheDocument();

    expect(screen.getByText('Design Dashboard')).toBeInTheDocument();
  });

  it('should search tasks by title', async () => {
    const user = userEvent.setup();

    render(<Tasks />);

    await screen.findByText('Create Login Page');

    await user.type(
      screen.getByRole('searchbox', { name: 'Search tasks' }),
      'Dashboard'
    );

    expect(screen.getByText('Design Dashboard')).toBeInTheDocument();

    expect(
      screen.queryByText('Create Login Page')
    ).not.toBeInTheDocument();
  });

  it('should filter tasks by status', async () => {
    const user = userEvent.setup();

    render(<Tasks />);

    await screen.findByText('Create Login Page');

    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Filter by status' }),
      'Completed'
    );

    expect(screen.getByText('Create Login Page')).toBeInTheDocument();

    expect(
      screen.queryByText('Design Dashboard')
    ).not.toBeInTheDocument();
  });

  it('should open Add Task form', async () => {
    const user = userEvent.setup();

    render(<Tasks />);

    await screen.findByText('Create Login Page');

    await user.click(screen.getByRole('button', { name: /Add Task/i }));

    expect(screen.getByText('Add New Task')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter task title')).toBeInTheDocument();
  });
});
