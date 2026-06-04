import { randomBytes, createHmac } from 'crypto';
import axios from 'axios';
import jwt from 'jsonwebtoken';
import { config } from '../../config';
import { encrypt, decrypt } from './crypto';
import { User } from '../../types';

const GITHUB_AUTH_URL = 'https://github.com/login/oauth/authorize';
const GITHUB_TOKEN_URL = 'https://github.com/login/oauth/access_token';
const GITHUB_USER_URL = 'https://api.github.com/user';

export interface JWTPayload {
  githubId: number;
  username: string;
  email?: string;
  enc: string;
  iv: string;
  tag: string;
}

export function initiateOAuth(): { authUrl: string; state: string } {
  const cfg = config();
  const state = randomBytes(16).toString('hex');

  const params = new URLSearchParams({
    client_id: cfg.githubClientId,
    redirect_uri: cfg.githubRedirectUri,
    scope: 'repo read:user user:email',
    state,
  });

  const authUrl = `${GITHUB_AUTH_URL}?${params.toString()}`;

  return { authUrl, state };
}

export async function handleCallback(code: string, state: string): Promise<{ user: User; token: string }> {
  const cfg = config();

  // Exchange code for access token
  const tokenResponse = await axios.post<{ access_token: string; token_type: string; scope: string }>(
    GITHUB_TOKEN_URL,
    {
      client_id: cfg.githubClientId,
      client_secret: cfg.githubClientSecret,
      code,
      redirect_uri: cfg.githubRedirectUri,
    },
    {
      headers: {
        Accept: 'application/json',
      },
    }
  );

  const accessToken = tokenResponse.data.access_token;

  // Fetch user info
  const userResponse = await axios.get<{
    id: number;
    login: string;
    email: string | null;
  }>(GITHUB_USER_URL, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: 'application/vnd.github.v3+json',
    },
  });

  const githubUser = userResponse.data;

  // Encrypt token
  const { ciphertext, iv, tag } = encrypt(accessToken);

  // Build JWT
  const payload: JWTPayload = {
    githubId: githubUser.id,
    username: githubUser.login,
    email: githubUser.email || undefined,
    enc: ciphertext,
    iv,
    tag,
  };

  const jwtToken = jwt.sign(payload, cfg.jwtSecret, {
    expiresIn: '30d',
  });

  return {
    user: {
      githubId: githubUser.id,
      username: githubUser.login,
      email: githubUser.email || undefined,
    },
    token: jwtToken,
  };
}

export function buildJWT(user: User, accessToken: string): string {
  const cfg = config();
  const { ciphertext, iv, tag } = encrypt(accessToken);

  const payload: JWTPayload = {
    githubId: user.githubId,
    username: user.username,
    email: user.email,
    enc: ciphertext,
    iv,
    tag,
  };

  return jwt.sign(payload, cfg.jwtSecret, {
    expiresIn: '30d',
  });
}

export function verifyJWT(token: string): JWTPayload | null {
  const cfg = config();

  try {
    const payload = jwt.verify(token, cfg.jwtSecret) as JWTPayload;
    return payload;
  } catch {
    return null;
  }
}

export function extractAccessToken(payload: JWTPayload): string {
  return decrypt(payload.enc, payload.iv, payload.tag);
}
