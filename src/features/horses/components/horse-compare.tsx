import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Horse } from '../types';
import { getClassification } from '../utils';

type CompareField = {
  label: string;
  getValue: (horse: Horse) => string | number | undefined;
};

const compareFields: CompareField[] = [
  { label: 'Name', getValue: (h) => h.name },
  {
    label: 'Type',
    getValue: (h) =>
      getClassification(h.profile?.physical?.weight) ?? undefined,
  },
  { label: 'Favourite Food', getValue: (h) => h.profile?.favouriteFood },
  { label: 'Height (cm)', getValue: (h) => h.profile?.physical?.height },
  { label: 'Weight (kg)', getValue: (h) => h.profile?.physical?.weight },
];

export function HorseCompare({
  horseA,
  horseB,
}: {
  horseA: Horse;
  horseB: Horse;
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-1/3" />
          <TableHead className="font-semibold">{horseA.name}</TableHead>
          <TableHead className="font-semibold">{horseB.name}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {compareFields.map((field) => (
          <TableRow key={field.label}>
            <TableCell className="text-muted-foreground font-medium">
              {field.label}
            </TableCell>
            <TableCell>{field.getValue(horseA) ?? '-'}</TableCell>
            <TableCell>{field.getValue(horseB) ?? '-'}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
