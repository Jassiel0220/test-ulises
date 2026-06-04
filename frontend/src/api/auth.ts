import apiClient from './client';
import { User } from '@cr-claude/shared';

export async function getMe(): Promise<User> {
  const response = await apiClient.get('/api/auth/me');
  return response.data;
}

export async function logout(): Promise<void> {
  await apiClient.post('/api/auth/logout');
}

export function redirectToGitHubAuth(): void {
  window.location.href = '/api/auth/github';
}
