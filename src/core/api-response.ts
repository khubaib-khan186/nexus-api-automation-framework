import { APIResponse } from '@playwright/test';
import { ApiErrorBody } from '../models/api-error.model';

export class ApiResponseWrapper<T = unknown> {
  constructor(
    readonly raw: APIResponse,
    readonly body: T,
    readonly status: number,
    readonly url: string,
    readonly method: string,
  ) {}

  get ok(): boolean {
    return this.status >= 200 && this.status < 300;
  }

  async errorBody(): Promise<ApiErrorBody> {
    try {
      return (await this.raw.json()) as ApiErrorBody;
    } catch {
      return { message: 'Unable to parse error body' };
    }
  }
}
