import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen } from '@testing-library/react';
import { api } from '@/lib/api-client';
import { renderRoute } from '@/test/render-route';

vi.mock('@/lib/api-client', () => ({
  api: { get: vi.fn(), put: vi.fn() },
}));

vi.mock('@tanstack/router-devtools', () => ({
  TanStackRouterDevtools: () => null,
}));

const mockHorse = {
  id: '1',
  name: 'Thunder',
  profile: {
    favouriteFood: 'Carrots',
    physical: { height: 160, weight: 500 },
  },
};

describe('Horse detail route (/horses/$id/)', () => {
  beforeEach(() => {
    vi.mocked(api.get).mockResolvedValue(mockHorse);
  });

  it('renders the horse name as a heading', async () => {
    renderRoute('/horses/1/');
    expect(
      await screen.findByRole('heading', { name: 'Thunder' }),
    ).toBeInTheDocument();
  });

  it('renders all horse fields', async () => {
    renderRoute('/horses/1/');
    // Wait for the heading, then check field values
    await screen.findByRole('heading', { name: 'Thunder' });
    // 'Thunder' appears in both the heading and the Name field row
    expect(screen.getAllByText('Thunder')).toHaveLength(2);
    expect(screen.getByText('Carrots')).toBeInTheDocument();
    expect(screen.getByText('160')).toBeInTheDocument();
    expect(screen.getByText('500')).toBeInTheDocument();
    expect(screen.getByText('Horses')).toBeInTheDocument(); // weight ≥ 400
  });

  it('shows an error when the API fails', async () => {
    vi.mocked(api.get).mockRejectedValue(new Error('Not found'));
    renderRoute('/horses/1/');
    expect(
      await screen.findByText(/failed to load horse/i),
    ).toBeInTheDocument();
  });
});
