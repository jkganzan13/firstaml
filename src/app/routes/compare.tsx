import { ChevronLeftIcon } from 'lucide-react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { Spinner } from '@/components/ui/spinner';
import { HorseCompare } from '@/features/horses/components/horse-compare';
import { useHorse } from '@/features/horses/api/get-horse';

export const Route = createFileRoute('/compare')({
  validateSearch: (search: Record<string, unknown>) => {
    console.log('===search', search);
    return {
      a: (search.a as string) || '',
      b: (search.b as string) || '',
    };
  },
  component: ComparePage,
});

function ComparePage() {
  const { a, b } = Route.useSearch();
  const horseA = useHorse({ id: a });
  const horseB = useHorse({ id: b });

  const isPending = horseA.isPending || horseB.isPending;
  const isError = horseA.isError || horseB.isError;

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Link
          to="/"
          search={{ page: 1 }}
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeftIcon />
        </Link>
        <h1 className="text-2xl font-semibold">Compare</h1>
      </div>

      {isPending && (
        <div className="flex justify-center p-10">
          <Spinner className="size-10" />
        </div>
      )}

      {isError && (
        <p className="text-red-600">
          Failed to load horses. Check that the API is running.
        </p>
      )}

      {horseA.data && horseB.data && (
        <HorseCompare horseA={horseA.data} horseB={horseB.data} />
      )}
    </main>
  );
}
