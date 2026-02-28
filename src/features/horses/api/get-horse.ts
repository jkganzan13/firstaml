import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { Horse } from '../types';

export const getHorse = (id: string): Promise<Horse> => {
  return api.get(`/horse/${id}`);
};

export const getHorseQueryOptions = (id: string) => {
  return queryOptions({
    queryKey: ['horses', id],
    queryFn: () => getHorse(id),
  });
};

type UseHorseOptions = {
  id: string;
  queryConfig?: QueryConfig<typeof getHorseQueryOptions>;
};

export const useHorse = ({ id, queryConfig }: UseHorseOptions) => {
  return useQuery({
    ...getHorseQueryOptions(id),
    ...queryConfig,
  });
};
