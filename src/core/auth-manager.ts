import { env } from '../config/env';

export class AuthManager {
  private token: string;
  private readonly tokenProvider: () => string;

  constructor(tokenProvider: () => string = env.token) {
    this.tokenProvider = tokenProvider;
    this.token = tokenProvider();
  }

  getHeaders(): Record<string, string> {
    return {
      Authorization: `Bearer ${this.token}`,
    };
  }

  refreshToken(): void {
    this.token = this.tokenProvider();
  }

  useSecondaryToken(): AuthManager {
    const secondary = env.secondaryToken();
    if (!secondary) {
      throw new Error('GOREST_TOKEN_SECONDARY is not configured');
    }
    return new AuthManager(() => secondary);
  }

  invalidate(): AuthManager {
    return new AuthManager(() => 'invalid-token-for-negative-tests');
  }
}
