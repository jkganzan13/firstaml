import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { MoreHorizontalIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Spinner } from '@/components/ui/spinner';
import { useHorses } from '../api/get-horses';
import { getClassification } from '../utils';

const PAGE_SIZE = 10;

function getPageNumbers(current: number, total: number): (number | '...')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages: (number | '...')[] = [1];
  if (current > 3) pages.push('...');
  for (
    let i = Math.max(2, current - 1);
    i <= Math.min(total - 1, current + 1);
    i++
  ) {
    pages.push(i);
  }
  if (current < total - 2) pages.push('...');
  pages.push(total);
  return pages;
}

export function HorseList({ page }: { page: number }) {
  const navigate = useNavigate({ from: '/' });
  const { data: horses, isPending, isError } = useHorses();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  if (isPending) {
    return (
      <div className="flex justify-center p-10">
        <Spinner className="size-10" />
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-red-600">
        Failed to load horses. Check that the API is running.
      </p>
    );
  }

  const totalPages = Math.ceil(horses.length / PAGE_SIZE);
  const currentPage = Math.min(Math.max(page, 1), totalPages || 1);
  const pageHorses = horses.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  function goTo(nextPage: number) {
    navigate({ search: { page: nextPage } });
  }

  function toggleSelect(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < 2
          ? [...prev, id]
          : prev,
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Horses</h1>

        <div className="flex gap-2">
          <Link to="/horses/new">
            <Button variant="outline">Add Horse</Button>
          </Link>
          <Button
            variant="outline"
            disabled={selectedIds.length !== 2}
            onClick={() =>
              navigate({
                to: '/compare',
                search: { a: selectedIds[0], b: selectedIds[1] },
              })
            }
          >
            Compare
          </Button>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10" />
            <TableHead className="text-center">Name</TableHead>
            <TableHead className="text-center">Type</TableHead>
            <TableHead className="text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pageHorses.map((horse) => {
            const isSelected = selectedIds.includes(horse.id);
            const isDisabled = selectedIds.length === 2 && !isSelected;
            return (
              <TableRow key={horse.id}>
                <TableCell>
                  <input
                    type="checkbox"
                    aria-label={`Select ${horse.name}`}
                    checked={isSelected}
                    disabled={isDisabled}
                    onChange={() => toggleSelect(horse.id)}
                    className="size-4 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                  />
                </TableCell>
                <TableCell className="font-medium">
                  <Link to="/horses/$id" params={{ id: horse.id }}>
                    {horse.name}
                  </Link>
                </TableCell>
                <TableCell className="text-center">
                  {getClassification(horse.profile?.physical?.weight) ?? '-'}
                </TableCell>
                <TableCell className="text-center">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="size-8">
                        <MoreHorizontalIcon />
                        <span className="sr-only">Open menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() =>
                          navigate({
                            to: '/horses/$id',
                            params: { id: horse.id },
                          })
                        }
                      >
                        View
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() =>
                          navigate({
                            to: '/horses/$id/edit',
                            params: { id: horse.id },
                          })
                        }
                      >
                        Edit
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">
          {horses.length} horse{horses.length !== 1 ? 's' : ''}
        </span>
        <Pagination className="mx-0 w-auto">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => goTo(currentPage - 1)}
                aria-disabled={currentPage <= 1}
                className={
                  currentPage <= 1 ? 'pointer-events-none opacity-50' : ''
                }
              />
            </PaginationItem>
            {getPageNumbers(currentPage, totalPages).map((entry, i) => (
              <PaginationItem key={entry === '...' ? `ellipsis-${i}` : entry}>
                {entry === '...' ? (
                  <PaginationEllipsis />
                ) : (
                  <PaginationLink
                    isActive={entry === currentPage}
                    onClick={() => goTo(entry)}
                  >
                    {entry}
                  </PaginationLink>
                )}
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                onClick={() => goTo(currentPage + 1)}
                aria-disabled={currentPage >= totalPages}
                className={
                  currentPage >= totalPages
                    ? 'pointer-events-none opacity-50'
                    : ''
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}
