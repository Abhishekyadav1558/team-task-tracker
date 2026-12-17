
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { dataService } from '../services/dataService';

describe('Data Service', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(Math, 'random').mockReturnValue(0.9);
  });

  it('should load data from localStorage', async () => {
    const tasks = [{ id: 1, title: 'Test Task' }];

    localStorage.setItem('tasks', JSON.stringify(tasks));

    const result = await dataService.getData('tasks', []);

    expect(result).toEqual(tasks);
  });

  it('should return fallback data when storage is empty', async () => {
    const fallback = [{ id: 1, title: 'Default Task' }];

    const result = await dataService.getData('tasks', fallback);

    expect(result).toEqual(fallback);
  });

  it('should save data to localStorage', async () => {
    const tasks = [{ id: 1, title: 'New Task' }];

    const result = await dataService.saveData('tasks', tasks);

    expect(result).toEqual(tasks);
    expect(JSON.parse(localStorage.getItem('tasks'))).toEqual(tasks);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });
});
