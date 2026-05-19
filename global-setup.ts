import { request } from '@playwright/test';
import dotenv from 'dotenv';
import { env, getConfiguredToken } from './src/config/env';

export default async function globalSetup(): Promise<void> {
  dotenv.config();

  const token = getConfiguredToken();
  const context = await request.newContext({
    baseURL: env.baseUrl,
    extraHTTPHeaders: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  });

  try {
    const response = await context.get('/users', { params: { page: 1 } });
    const status = response.status();

    if (status === 401) {
      throw new Error(buildTokenError('GoRest rejected the token (401 Unauthorized).'));
    }

    if (status >= 500) {
      throw new Error(`GoRest is unavailable (${status}). Retry when the service is back.`);
    }
  } finally {
    await context.dispose();
  }
}

function buildTokenError(reason: string): string {
  return `${reason}\nSet GOREST_TOKEN in .env — https://gorest.co.in/my-account/access-tokens`;
}
