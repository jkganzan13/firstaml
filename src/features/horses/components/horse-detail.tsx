import type { Horse } from '../types';
import { getClassification } from '../utils';

type Field = { label: string; value: string | number | undefined };

function DetailRow({ label, value }: Field) {
  return (
    <div className="grid grid-cols-2 gap-4 py-3 border-b border-border last:border-0">
      <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
      <dd className="text-sm">{value ?? '-'}</dd>
    </div>
  );
}

export function HorseDetail({ horse }: { horse: Horse }) {
  const fields: Field[] = [
    { label: 'Name', value: horse.name },
    { label: 'Type', value: getClassification(horse.profile?.physical?.weight) ?? undefined },
    { label: 'Favourite Food', value: horse.profile?.favouriteFood },
    { label: 'Height (cm)', value: horse.profile?.physical?.height },
    { label: 'Weight (kg)', value: horse.profile?.physical?.weight },
  ];

  return (
    <div>
      {fields.map((field) => (
        <DetailRow key={field.label} {...field} />
      ))}
    </div>
  );
}
