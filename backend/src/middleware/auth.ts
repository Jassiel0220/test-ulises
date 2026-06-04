import { Request, Response, NextFunction } from 'express';
import { verifyJWT, extractAccessToken } from '../modules/auth/auth.service';

declare global {
  namespace Express {
    interface Request {
      user?: {
        githubId: number;
        username: string;
        email?: string;
        accessToken: string;
      };
    }
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const sessionToken = req.cookies.session;

  if (!sessionToken) {
    res.status(401).json({ error: 'Not authenticated' });
    return;
  }

  const payload = verifyJWT(sessionToken);

  if (!payload) {
    res.status(401).json({ error: 'Invalid session' });
    return;
  }

  const accessToken = extractAccessToken(payload);

  req.user = {
    githubId: payload.githubId,
    username: payload.username,
    email: payload.email,
    accessToken,
  };

  next();
}

export function optionalAuth(req: Request, res: Response, next: NextFunction): void {
  const sessionToken = req.cookies.session;

  if (sessionToken) {
    const payload = verifyJWT(sessionToken);
    if (payload) {
      const accessToken = extractAccessToken(payload);
      req.user = {
        githubId: payload.githubId,
        username: payload.username,
        email: payload.email,
        accessToken,
      };
    }
  }

  next();
}
