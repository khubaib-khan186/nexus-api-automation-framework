import { APIRequestContext } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { env } from '../config/env';
import { AuthManager } from './auth-manager';
import { ApiResponseWrapper } from './api-response';
import { logger } from '../utils/logger';

export interface RequestOptions {
  params?: Record<string, string | number | boolean>;
  auth?: AuthManager;
  skipAuth?: boolean;
}

export class ApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly auth: AuthManager,
    private readonly baseUrl: string = env.baseUrl,
  ) {}

  withAuth(auth: AuthManager): ApiClient {
    return new ApiClient(this.request, auth, this.baseUrl);
  }

  async get<T>(path: string, options?: RequestOptions): Promise<ApiResponseWrapper<T>> {
    return this.execute<T>('GET', path, undefined, options);
  }

  async post<T>(path: string, body?: unknown, options?: RequestOptions): Promise<ApiResponseWrapper<T>> {
    return this.execute<T>('POST', path, body, options);
  }

  async put<T>(path: string, body?: unknown, options?: RequestOptions): Promise<ApiResponseWrapper<T>> {
    return this.execute<T>('PUT', path, body, options);
  }

  async patch<T>(path: string, body?: unknown, options?: RequestOptions): Promise<ApiResponseWrapper<T>> {
    return this.execute<T>('PATCH', path, body, options);
  }

  async delete(path: string, options?: RequestOptions): Promise<ApiResponseWrapper<null>> {
    return this.execute<null>('DELETE', path, undefined, options);
  }

  private async execute<T>(
    method: string,
    path: string,
    body?: unknown,
    options?: RequestOptions,
  ): Promise<ApiResponseWrapper<T>> {
    const url = this.buildUrl(path, options?.params);
    const headers = options?.skipAuth
      ? { Accept: 'application/json', 'Content-Type': 'application/json' }
      : {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          ...(options?.auth ?? this.auth).getHeaders(),
        };

    logger.request(method, url, body);

    try {
      return await allure.step(`${method} ${path}`, async () => {
        await allure.attachment(
          'request',
          JSON.stringify({ method, url, body }, null, 2),
          'application/json',
        );

        const response = await this.request.fetch(url, {
          method,
          headers,
          data: body,
        });

        const status = response.status();
        const parsedBody = await this.parseBody<T>(response, status);

        logger.response(method, url, status, parsedBody);

        await allure.attachment(
          'response',
          JSON.stringify({ status, body: parsedBody }, null, 2),
          'application/json',
        );

        return new ApiResponseWrapper(response, parsedBody, status, url, method);
      });
    } catch (error) {
      logger.failure(method, url, error);
      throw error;
    }
  }

  private buildUrl(path: string, params?: Record<string, string | number | boolean>): string {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    const url = new URL(`${this.baseUrl}${normalized}`);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.set(key, String(value));
      });
    }

    return url.toString();
  }

  private async parseBody<T>(response: Awaited<ReturnType<APIRequestContext['fetch']>>, status: number): Promise<T> {
    if (status === 204) {
      return null as T;
    }

    const text = await response.text();
    if (!text) {
      return null as T;
    }

    return JSON.parse(text) as T;
  }
}
