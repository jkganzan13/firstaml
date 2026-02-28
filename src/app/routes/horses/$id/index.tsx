import { ChevronLeftIcon } from 'lucide-react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { Spinner } from '@/components/ui/spinner';
import { HorseDetail } from '@/features/horses/components/horse-detail';
import { useHorse } from '@/features/horses/api/get-horse';

export const Route = createFileRoute('/horses/$id/')({
  component: HorsePage,
});

function HorsePage() {
  const { id } = Route.useParams();
  const { data: horse, isPending, isError } = useHorse({ id });

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      {isPending && (
        <div className="flex justify-center p-10">
          <Spinner className="size-10" />
        </div>
      )}

      {isError && (
        <p className="text-red-600">
          Failed to load horse. Check that the API is running.
        </p>
      )}

      {horse && (
        <>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
              search={{ page: 1 }}
            >
              <ChevronLeftIcon />
            </Link>
            <h1 className="mb-6 text-2xl font-semibold">{horse.name}</h1>
          </div>

          <HorseDetail horse={horse} />
        </>
      )}
    </main>
  );
}
