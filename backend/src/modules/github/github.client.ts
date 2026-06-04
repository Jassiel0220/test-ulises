import { Octokit } from '@octokit/rest';

export function createOctokitFromAccessToken(accessToken: string): Octokit {
  return new Octokit({
    auth: accessToken,
  });
}
