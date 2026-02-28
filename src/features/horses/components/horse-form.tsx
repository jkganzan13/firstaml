import { useForm, type RegisterOptions } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  updateHorseInputSchema,
  type UpdateHorseInput,
} from '../api/update-horse';

type HorseFormProps = {
  defaultValues?: Partial<UpdateHorseInput>;
  onSubmit: (values: UpdateHorseInput) => void;
  isPending?: boolean;
};

const fields = [
  {
    name: 'name',
    label: 'Name',
    type: 'text',
    required: true,
  },
  {
    name: 'favouriteFood',
    label: 'Favourite Food',
    type: 'text',
  },
  {
    name: 'height',
    label: 'Height (cm)',
    type: 'number',
  },
  {
    name: 'weight',
    label: 'Weight (kg)',
    type: 'number',
  },
];

export function HorseForm({
  defaultValues,
  onSubmit,
  isPending,
}: HorseFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateHorseInput>({
    resolver: zodResolver(updateHorseInputSchema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {fields.map((field) => {
        const name = field.name as keyof UpdateHorseInput;
        const opt: RegisterOptions<UpdateHorseInput> =
          field.type === 'number'
            ? { setValueAs: (v) => (v === '' ? undefined : parseInt(v, 10)) }
            : {};

        return (
          <div className="space-y-1 text-left" key={field.name}>
            <label className="text-sm font-medium" htmlFor={field.name}>
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </label>
            <Input id={field.name} type={field.type} {...register(name, opt)} />
            {errors[name] && (
              <p className="text-sm text-red-500">{errors[name].message}</p>
            )}
          </div>
        );
      })}

      <Button variant="outline" type="submit" disabled={isPending}>
        {isPending ? 'Saving…' : 'Save'}
      </Button>
    </form>
  );
}
