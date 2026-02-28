import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, fireEvent, waitFor } from '@testing-library/react';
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

describe('Horse edit route (/horses/$id/edit)', () => {
  beforeEach(() => {
    vi.mocked(api.get).mockResolvedValue(mockHorse);
    vi.mocked(api.put).mockResolvedValue(mockHorse);
  });

  it('pre-populates the form with horse data', async () => {
    renderRoute('/horses/1/edit');
    expect(await screen.findByDisplayValue('Thunder')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Carrots')).toBeInTheDocument();
    expect(screen.getByDisplayValue('160')).toBeInTheDocument();
    expect(screen.getByDisplayValue('500')).toBeInTheDocument();
  });

  it('shows a validation error when name is cleared', async () => {
    renderRoute('/horses/1/edit');
    const nameInput = await screen.findByLabelText(/^name/i);
    fireEvent.change(nameInput, { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: /save/i }));
    expect(await screen.findByText('Name is required')).toBeInTheDocument();
  });

  it('calls the update API on valid submission', async () => {
    renderRoute('/horses/1/edit');
    await screen.findByDisplayValue('Thunder');
    fireEvent.click(screen.getByRole('button', { name: /save/i }));
    await waitFor(() => {
      expect(vi.mocked(api.put)).toHaveBeenCalledWith(
        '/horse/1',
        expect.objectContaining({ name: 'Thunder' }),
      );
    });
  });
});
