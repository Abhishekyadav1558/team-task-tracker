
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Projects from '../pages/Projects';
import { dataService } from '../services/dataService';

vi.mock('../services/dataService', () => ({
  dataService: {
    getData: vi.fn(),
    saveData: vi.fn().mockResolvedValue([]),
  },
}));

describe('Projects Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    dataService.getData.mockResolvedValue([
      {
        id: 1,
        name: 'Website Development',
        description: 'Create a responsive company website.',
        progress: 75,
        memberIds: [1, 2, 3],
      },
      {
        id: 2,
        name: 'Mobile App',
        description: 'Develop a mobile application.',
        progress: 45,
        memberIds: [1, 3],
      },
    ]);

    localStorage.clear();
  });

  it('should display projects', async () => {
    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>
    );

    expect(
      await screen.findByText('Website Development')
    ).toBeInTheDocument();

    expect(screen.getByText('Mobile App')).toBeInTheDocument();
  });

  it('should filter projects using search', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>
    );

    await screen.findByText('Website Development');

    await user.type(
      screen.getByRole('searchbox', {
        name: 'Search projects',
      }),
      'Mobile'
    );

    expect(screen.getByText('Mobile App')).toBeInTheDocument();

    expect(
      screen.queryByText('Website Development')
    ).not.toBeInTheDocument();
  });

  it('should show empty message when no project matches', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>
    );

    await screen.findByText('Website Development');

    await user.type(
      screen.getByRole('searchbox', {
        name: 'Search projects',
      }),
      'Unknown Project'
    );

    expect(screen.getByText('No Projects Found')).toBeInTheDocument();
  });
});
