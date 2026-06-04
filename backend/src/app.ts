import express from 'express';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { config } from './config';
import authRouter from './modules/auth/auth.router';
import repositoriesRouter from './modules/repositories/repositories.router';

export function createApp(): express.Express {
  const app = express();
  const cfg = config();

  app.use(helmet());
  app.use(
    cors({
      origin: cfg.frontendUrl,
      credentials: true,
    })
  );
  app.use(express.json());
  app.use(cookieParser());

  app.use(
    express.static('public', {
      maxAge: '1h',
      etag: false,
    })
  );

  if (cfg.nodeEnv === 'development') {
    app.use((req, res, next) => {
      console.log(`${req.method} ${req.path}`);
      next();
    });
  }

  // Rate limiting on auth endpoints (only in production)
  if (cfg.nodeEnv === 'production') {
    const authLimiter = rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 10,
      message: 'Too many authentication attempts',
      standardHeaders: true,
      legacyHeaders: false,
    });
    app.use('/api/auth', authLimiter);
  }

  app.use('/api/auth', authRouter);
  app.use('/api/repositories', repositoriesRouter);

  // Health check
  app.get('/health', (req, res) => {
    res.json({ ok: true });
  });

  // Error handler
  app.use((err: unknown, req: express.Request, res: express.Response, next: express.NextFunction) => {
    const message = err instanceof Error ? err.message : 'Internal Server Error';
    console.error('Error:', message);
    res.status(500).json({ error: message });
  });

  return app;
}
