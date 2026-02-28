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

const horseA = {
  id: '1',
  name: 'Thunder',
  profile: { favouriteFood: 'Carrots', physical: { height: 160, weight: 500 } },
};

const horseB = {
  id: '2',
  name: 'Pepper',
  profile: { physical: { height: 120, weight: 200 } },
};

describe('Compare route (/compare)', () => {
  beforeEach(() => {
    vi.mocked(api.get).mockImplementation((path: string) => {
      if (path === '/horse/1') return Promise.resolve(horseA);
      if (path === '/horse/2') return Promise.resolve(horseB);
      return Promise.reject(new Error('Not found'));
    });
  });

  it('shows both horse names as column headers', async () => {
    renderRoute('/compare?a=1&b=2');
    // Use selector:'th' — jsdom doesn't reliably expose columnheader role on plain <th>
    expect(
      await screen.findByText('Thunder', { selector: 'th' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Pepper', { selector: 'th' })).toBeInTheDocument();
  });

  it('shows field values for both horses', async () => {
    renderRoute('/compare?a=1&b=2');
    await screen.findByText('Thunder', { selector: 'th' });
    const cells = screen.getAllByRole('cell');
    const cellText = cells.map((c) => c.textContent);
    expect(cellText).toContain('Horses'); // Thunder ≥ 400 kg
    expect(cellText).toContain('Ponies'); // Pepper < 400 kg
    expect(cellText).toContain('Carrots');
    expect(cellText).toContain('160');
    expect(cellText).toContain('500');
  });

  it('shows an error when a horse fails to load', async () => {
    vi.mocked(api.get).mockRejectedValue(new Error('Not found'));
    renderRoute('/compare?a=1&b=2');
    expect(
      await screen.findByText(/failed to load horses/i),
    ).toBeInTheDocument();
  });
});
