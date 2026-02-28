export type AnimalClassification = 'Horses' | 'Ponies';

export function getClassification(
  weight?: number,
): AnimalClassification | null {
  if (weight === undefined) return null;
  return weight >= 400 ? 'Horses' : 'Ponies';
}
