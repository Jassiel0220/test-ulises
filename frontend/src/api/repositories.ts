import apiClient from './client';
import { Repository } from '../types';

export async function getRepositories(): Promise<Repository[]> {
  const response = await apiClient.get('/api/repositories');
  return response.data;
}

export async function getRepository(owner: string, repo: string): Promise<Repository> {
  const response = await apiClient.get(`/api/repositories/${owner}/${repo}`);
  return response.data;
}
