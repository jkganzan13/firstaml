import { ChevronLeftIcon } from 'lucide-react';
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { Spinner } from '@/components/ui/spinner';
import { HorseForm } from '@/features/horses/components/horse-form';
import { useHorse } from '@/features/horses/api/get-horse';
import { useUpdateHorse } from '@/features/horses/api/update-horse';
import type { UpdateHorseInput } from '@/features/horses/api/update-horse';

export const Route = createFileRoute('/horses/$id/edit')({
  component: EditHorsePage,
});

function EditHorsePage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { data: horse, isPending, isError } = useHorse({ id });
  const updateHorse = useUpdateHorse({
    mutationConfig: {
      onSuccess: () => navigate({ to: '/horses/$id', params: { id } }),
    },
  });

  if (isPending) {
    return (
      <div className="flex justify-center p-10">
        <Spinner className="size-10" />
      </div>
    );
  }

  if (isError || !horse) {
    return (
      <p className="text-red-600">
        Failed to load horse. Check that the API is running.
      </p>
    );
  }

  function handleSubmit(values: UpdateHorseInput) {
    updateHorse.mutate({ id, data: values });
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          search={{ page: 1 }}
        >
          <ChevronLeftIcon />
        </Link>
        <h1 className="text-2xl font-semibold">Edit {horse.name}</h1>
      </div>

      <HorseForm
        defaultValues={{
          name: horse.name,
          favouriteFood: horse.profile?.favouriteFood,
          height: horse.profile?.physical?.height ?? undefined,
          weight: horse.profile?.physical?.weight ?? undefined,
        }}
        onSubmit={handleSubmit}
        isPending={updateHorse.isPending}
      />
    </main>
  );
}
