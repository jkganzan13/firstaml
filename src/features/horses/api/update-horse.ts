import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { api } from '@/lib/api-client';
import type { MutationConfig } from '@/lib/react-query';
import type { Horse } from '../types';
import { getHorseQueryOptions } from './get-horse';

export const updateHorseInputSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  favouriteFood: z.string().optional(),
  height: z.number().optional(),
  weight: z.number().optional(),
});

export type UpdateHorseInput = z.infer<typeof updateHorseInputSchema>;

export const updateHorse = ({
  id,
  data,
}: {
  id: string;
  data: UpdateHorseInput;
}): Promise<Horse> => {
  return api.put<Horse>(`/horse/${id}`, {
    name: data.name,
    profile: {
      favouriteFood: data.favouriteFood,
      physical: { height: data.height, weight: data.weight },
    },
  });
};

type UseUpdateHorseOptions = {
  mutationConfig?: MutationConfig<typeof updateHorse>;
};

export const useUpdateHorse = ({
  mutationConfig,
}: UseUpdateHorseOptions = {}) => {
  const queryClient = useQueryClient();

  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    onSuccess: (data, ...args) => {
      queryClient.refetchQueries({
        queryKey: getHorseQueryOptions(data.id).queryKey,
      });
      onSuccess?.(data, ...args);
    },
    ...restConfig,
    mutationFn: updateHorse,
  });
};
