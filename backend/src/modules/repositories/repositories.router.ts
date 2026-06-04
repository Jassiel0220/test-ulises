import { Router, Request, Response } from 'express';
import { listRepositories, getRepository } from './repositories.service';
import { requireAuth } from '../../middleware/auth';

const router = Router();

// List user repositories
router.get('/', requireAuth, async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const repositories = await listRepositories(req.user.accessToken);
    res.json(repositories);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch repositories';
    res.status(500).json({ error: message });
  }
});

// Get specific repository details
router.get('/:owner/:repo', requireAuth, async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const { owner, repo } = req.params;

    // Validate owner and repo parameters
    const ownerRepo = /^[a-zA-Z0-9._-]+$/.test(owner) && /^[a-zA-Z0-9._-]+$/.test(repo);
    if (!ownerRepo) {
      return res.status(400).json({ error: 'Invalid owner or repo name' });
    }

    const repository = await getRepository(req.user.accessToken, owner, repo);
    res.json(repository);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch repository';
    res.status(500).json({ error: message });
  }
});

export default router;
