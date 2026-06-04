import { Router, Request, Response } from 'express';
import { initiateOAuth, handleCallback, verifyJWT, extractAccessToken } from './auth.service';
import { config } from '../../config';

const router = Router();

router.get('/github', (req: Request, res: Response) => {
  const { authUrl, state } = initiateOAuth();

  res.cookie('oauth_state', state, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 10 * 60 * 1000,
  });

  res.redirect(authUrl);
});

router.get('/github/callback', async (req: Request, res: Response) => {
  try {
    const { code, state } = req.query as { code?: string; state?: string };
    const savedState = req.cookies.oauth_state;

    if (!code || !state || !savedState) {
      return res.status(400).json({ error: 'Missing code or state' });
    }

    if (state !== savedState) {
      return res.status(403).json({ error: 'State mismatch' });
    }

    const { user, token } = await handleCallback(code, state);

    res.clearCookie('oauth_state');
    res.cookie('session', token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: config().nodeEnv === 'production',
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    const cfg = config();
    res.redirect(`${cfg.frontendUrl}/callback`);
  } catch (error) {
    console.error('OAuth callback error:', error);
    res.status(500).json({ error: 'Authentication failed' });
  }
});

router.get('/me', (req: Request, res: Response) => {
  const sessionToken = req.cookies.session;

  if (!sessionToken) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const payload = verifyJWT(sessionToken);

  if (!payload) {
    return res.status(401).json({ error: 'Invalid session' });
  }

  res.json({
    githubId: payload.githubId,
    username: payload.username,
    email: payload.email,
  });
});

router.post('/logout', (req: Request, res: Response) => {
  res.clearCookie('session');
  res.json({ ok: true });
});

export default router;
