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

describe('New horse route (/horses/new)', () => {
  beforeEach(() => {
    vi.mocked(api.put).mockResolvedValue('new-id');
  });

  it('renders the Add Horse heading', async () => {
    renderRoute('/horses/new');
    expect(
      await screen.findByRole('heading', { name: 'Add Horse' }),
    ).toBeInTheDocument();
  });

  it('renders an empty form', async () => {
    renderRoute('/horses/new');
    await screen.findByRole('heading', { name: 'Add Horse' });
    expect(screen.getByLabelText(/^name/i)).toHaveValue('');
    expect(screen.getByLabelText(/favourite food/i)).toHaveValue('');
  });

  it('shows a validation error when name is empty on submit', async () => {
    renderRoute('/horses/new');
    await screen.findByRole('heading', { name: 'Add Horse' });
    fireEvent.click(screen.getByRole('button', { name: /save/i }));
    expect(await screen.findByText('Name is required')).toBeInTheDocument();
  });

  it('calls the create API with the entered name', async () => {
    renderRoute('/horses/new');
    await screen.findByRole('heading', { name: 'Add Horse' });
    fireEvent.change(screen.getByLabelText(/^name/i), {
      target: { value: 'Blaze' },
    });
    fireEvent.click(screen.getByRole('button', { name: /save/i }));
    await waitFor(() => {
      expect(vi.mocked(api.put)).toHaveBeenCalledWith(
        '/horse',
        expect.objectContaining({ name: 'Blaze' }),
      );
    });
  });
});
