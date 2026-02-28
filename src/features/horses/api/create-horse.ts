import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import type { MutationConfig } from '@/lib/react-query';
import type { UpdateHorseInput } from './update-horse';

export const createHorse = (data: UpdateHorseInput): Promise<string> => {
  return api.put<string>('/horse', {
    name: data.name,
    profile: {
      favouriteFood: data.favouriteFood,
      physical: { height: data.height, weight: data.weight },
    },
  });
};

type UseCreateHorseOptions = {
  mutationConfig?: MutationConfig<typeof createHorse>;
};

export const useCreateHorse = ({ mutationConfig }: UseCreateHorseOptions = {}) => {
  const queryClient = useQueryClient();

  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    onSuccess: (data, ...args) => {
      queryClient.invalidateQueries({ queryKey: ['horses'] });
      onSuccess?.(data, ...args);
    },
    ...restConfig,
    mutationFn: createHorse,
  });
};
