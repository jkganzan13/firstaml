import { createFileRoute, Link } from '@tanstack/react-router';
import { HorseList } from '@/features/horses/components/horse-list';
import { Button } from '@/components/ui/button';

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>) => ({
    page: typeof search.page === 'number' ? search.page : 1,
  }),
  component: HomePage,
});

function HomePage() {
  const { page } = Route.useSearch();
  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Horses</h1>
        <Link to="/horses/new">
          <Button variant="outline">Add Horse</Button>
        </Link>
      </div>
      <HorseList page={page} />
    </main>
  );
}
