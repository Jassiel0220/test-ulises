import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMe, logout } from '../api/auth';
import { User } from '../types';

export function useAuth() {
  return useQuery<User, Error>({
    queryKey: ['auth', 'me'],
    queryFn: getMe,
    retry: false,
  });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auth'] });
    },
  });
}
