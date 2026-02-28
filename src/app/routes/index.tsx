import { createFileRoute } from '@tanstack/react-router';
import { HorseList } from '@/features/horses/components/horse-list';

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>) => ({
    page: typeof search.page === 'number' ? search.page : 1,
  }),
  component: HomePage,
});

function HomePage() {
  const { page } = Route.useSearch();
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 min-w-[600px]">
      <HorseList page={page} />
    </main>
  );
}
