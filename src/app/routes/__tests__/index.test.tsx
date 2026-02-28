import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { api } from '@/lib/api-client';
import { renderRoute } from '@/test/render-route';

vi.mock('@/lib/api-client', () => ({
  api: { get: vi.fn(), put: vi.fn() },
}));

vi.mock('@tanstack/router-devtools', () => ({
  TanStackRouterDevtools: () => null,
}));

const mockHorses = [
  {
    id: '1',
    name: 'Thunder',
    profile: {
      favouriteFood: 'Carrots',
      physical: { height: 160, weight: 500 },
    },
  },
  {
    id: '2',
    name: 'Pepper',
    profile: { physical: { height: 120, weight: 200 } },
  },
];

describe('Home route (/)', () => {
  beforeEach(() => {
    vi.mocked(api.get).mockResolvedValue(mockHorses);
  });

  it('renders horse names from the API', async () => {
    renderRoute('/');
    expect(await screen.findByText('Thunder')).toBeInTheDocument();
    expect(screen.getByText('Pepper')).toBeInTheDocument();
  });

  it('renders an Add Horse button', async () => {
    renderRoute('/');
    expect(
      await screen.findByRole('link', { name: /add horse/i }),
    ).toBeInTheDocument();
  });

  it('classifies animals by weight', async () => {
    renderRoute('/');
    await screen.findByText('Thunder');
    // 'Horses' also appears in the page <h1>, so query within the table cells
    const cells = screen.getAllByRole('cell');
    const cellText = cells.map((c) => c.textContent);
    expect(cellText).toContain('Horses'); // Thunder 500 kg ≥ 400
    expect(cellText).toContain('Ponies'); // Pepper 200 kg < 400
  });

  it('disables remaining checkboxes after selecting two horses', async () => {
    vi.mocked(api.get).mockResolvedValue([
      ...mockHorses,
      { id: '3', name: 'Blaze', profile: { physical: { weight: 450 } } },
    ]);
    renderRoute('/');
    await screen.findByText('Thunder');
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);
    fireEvent.click(checkboxes[1]);
    expect(checkboxes[2]).toBeDisabled();
  });

  it('shows an error when the API fails', async () => {
    vi.mocked(api.get).mockRejectedValue(new Error('Network error'));
    renderRoute('/');
    expect(
      await screen.findByText(/failed to load horses/i),
    ).toBeInTheDocument();
  });

  it('enables the Compare button after selecting two horses', async () => {
    renderRoute('/');
    await screen.findByText('Thunder');
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);
    fireEvent.click(checkboxes[1]);
    expect(screen.getByRole('button', { name: /compare/i })).not.toBeDisabled();
  });

  it('keeps the Compare button disabled with fewer than two selected', async () => {
    renderRoute('/');
    await screen.findByText('Thunder');
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);
    expect(screen.getByRole('button', { name: /compare/i })).toBeDisabled();
  });
});
