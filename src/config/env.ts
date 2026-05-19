import dotenv from 'dotenv';

dotenv.config();

const PLACEHOLDER_TOKENS = new Set([
  'your_bearer_token_here',
  'changeme',
  'replace_me',
  'your_token_here',
]);

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value?.trim()) {
    throw new Error(
      `Missing required environment variable: ${name}. ` +
        `Copy .env.example to .env and set your GoRest token from https://gorest.co.in/my-account/access-tokens`,
    );
  }
  return value.trim();
}

export function getConfiguredToken(): string {
  const token = requireEnv('GOREST_TOKEN');

  if (PLACEHOLDER_TOKENS.has(token.toLowerCase())) {
    throw new Error(
      'GOREST_TOKEN is still the placeholder from .env.example.\n' +
        'Create a real token at https://gorest.co.in/my-account/access-tokens and paste it into .env',
    );
  }

  return token;
}

export const env = {
  baseUrl: process.env.GOREST_BASE_URL ?? 'https://gorest.co.in/public/v2',
  token: getConfiguredToken,
  secondaryToken: () => process.env.GOREST_TOKEN_SECONDARY?.trim() ?? undefined,
} as const;
