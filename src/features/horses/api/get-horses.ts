import { queryOptions, useQuery } from '@tanstack/react-query';

import { api } from '@/lib/api-client';
import type { QueryConfig } from '@/lib/react-query';
import type { Horse } from '../types';

export const getHorses = (): Promise<Horse[]> => {
  return api.get('/horse');
};

export const getHorsesQueryOptions = () => {
  return queryOptions({
    queryKey: ['horses'],
    queryFn: getHorses,
  });
};

type UseHorsesOptions = {
  queryConfig?: QueryConfig<typeof getHorsesQueryOptions>;
};

export const useHorses = ({ queryConfig }: UseHorsesOptions = {}) => {
  return useQuery({
    ...getHorsesQueryOptions(),
    ...queryConfig,
  });
};
