import { z } from 'zod';

const configSchema = z.object({
  nodeEnv: z.enum(['development', 'production', 'test']).default('development'),
  port: z.coerce.number().default(3001),
  frontendUrl: z.string().url().default('http://localhost:5173'),

  // GitHub OAuth
  githubClientId: z.string().min(1, 'GITHUB_CLIENT_ID is required'),
  githubClientSecret: z.string().min(1, 'GITHUB_CLIENT_SECRET is required'),
  githubRedirectUri: z.string().url().default('http://localhost:3001/auth/github/callback'),

  // Encryption
  encryptionKey: z.string().min(1, 'ENCRYPTION_KEY is required'),
  jwtSecret: z.string().min(1, 'JWT_SECRET is required'),
});

export type Config = z.infer<typeof configSchema>;

function validateEncryptionKey(key: string): void {
  try {
    const buffer = Buffer.from(key, 'hex');
    if (buffer.length !== 32) {
      throw new Error('must be exactly 32 bytes (64 hex characters)');
    }
  } catch (error) {
    throw new Error(`ENCRYPTION_KEY is invalid: ${error instanceof Error ? error.message : String(error)}`);
  }
}

export function getConfig(): Config {
  const raw = {
    nodeEnv: process.env.NODE_ENV,
    port: process.env.PORT,
    frontendUrl: process.env.FRONTEND_URL,
    githubClientId: process.env.GITHUB_CLIENT_ID,
    githubClientSecret: process.env.GITHUB_CLIENT_SECRET,
    githubRedirectUri: process.env.GITHUB_REDIRECT_URI,
    encryptionKey: process.env.ENCRYPTION_KEY,
    jwtSecret: process.env.JWT_SECRET,
  };

  const parsed = configSchema.parse(raw);

  validateEncryptionKey(parsed.encryptionKey);

  if (parsed.jwtSecret.length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters');
  }

  return parsed;
}

let cachedConfig: Config;

export function config(): Config {
  if (!cachedConfig) {
    cachedConfig = getConfig();
  }
  return cachedConfig;
}
