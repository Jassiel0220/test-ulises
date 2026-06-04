import { Octokit } from '@octokit/rest';
import { Repository } from '../../types';
import { createOctokitFromAccessToken } from '../github/github.client';

export async function listRepositories(accessToken: string): Promise<Repository[]> {
  const octokit = createOctokitFromAccessToken(accessToken);

  try {
    const repos = await octokit.paginate(octokit.rest.repos.listForAuthenticatedUser, {
      per_page: 100,
      sort: 'updated',
    });

    return repos.slice(0, 500).map((repo) => ({
      fullName: repo.full_name,
      name: repo.name,
      owner: repo.owner.login,
      private: repo.private,
      defaultBranch: repo.default_branch,
      updatedAt: repo.updated_at,
    }));
  } catch (error) {
    console.error('Error listing repositories:', error);
    throw new Error('Failed to fetch repositories');
  }
}

export async function getRepository(
  accessToken: string,
  owner: string,
  repo: string
): Promise<Repository> {
  const octokit = createOctokitFromAccessToken(accessToken);

  try {
    const response = await octokit.rest.repos.get({ owner, repo });
    const repository = response.data;

    // Verify user has push permissions
    if (!repository.permissions?.push) {
      throw new Error('You do not have push permissions for this repository');
    }

    return {
      fullName: repository.full_name,
      name: repository.name,
      owner: repository.owner.login,
      private: repository.private,
      defaultBranch: repository.default_branch,
      updatedAt: repository.updated_at,
    };
  } catch (error) {
    console.error('Error getting repository:', error);
    throw new Error('Failed to fetch repository details');
  }
}
