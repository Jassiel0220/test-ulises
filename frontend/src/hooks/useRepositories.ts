import { useQuery } from '@tanstack/react-query';
import { getRepositories } from '../api/repositories';
import { Repository } from '../types';

export function useRepositories() {
  return useQuery<Repository[], Error>({
    queryKey: ['repositories'],
    queryFn: getRepositories,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
