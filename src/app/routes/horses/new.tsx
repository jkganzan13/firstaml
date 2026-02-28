import { ChevronLeftIcon } from 'lucide-react';
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { HorseForm } from '@/features/horses/components/horse-form';
import { useCreateHorse } from '@/features/horses/api/create-horse';
import type { UpdateHorseInput } from '@/features/horses/api/update-horse';

export const Route = createFileRoute('/horses/new')({
  component: NewHorsePage,
});

function NewHorsePage() {
  const navigate = useNavigate();
  const createHorse = useCreateHorse({
    mutationConfig: {
      onSuccess: () => navigate({ to: '/', search: { page: 1 } }),
    },
  });

  function handleSubmit(values: UpdateHorseInput) {
    createHorse.mutate(values);
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Link
          to="/"
          search={{ page: 1 }}
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeftIcon />
        </Link>
        <h1 className="text-2xl font-semibold">Add Horse</h1>
      </div>

      <HorseForm onSubmit={handleSubmit} isPending={createHorse.isPending} />
    </main>
  );
}
