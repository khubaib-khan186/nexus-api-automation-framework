import { expect } from '@playwright/test';
import { ApiResponseWrapper } from '../core/api-response';
import { validateSchema } from '../utils/schema-validator';
import { apiErrorMessageSchema, validationErrorSchema } from '../schemas/error.schema';

export function assertSuccessResponse<T>(
  response: ApiResponseWrapper<T>,
  expectedStatus: 200 | 201 | 204 = 200,
): void {
  expect(
    response.status,
    `Expected ${expectedStatus} but got ${response.status} for ${response.method} ${response.url}`,
  ).toBe(expectedStatus);

  if (expectedStatus !== 204) {
    expect(response.body, 'Success response should include a body').toBeTruthy();
  }
}

export function assertErrorResponse(
  response: ApiResponseWrapper<unknown>,
  expectedStatus: 401 | 403 | 404 | 422,
): void {
  expect(
    response.status,
    `Expected error ${expectedStatus} but got ${response.status} for ${response.method} ${response.url}`,
  ).toBe(expectedStatus);

  if (expectedStatus === 422) {
    validateSchema(response.body, validationErrorSchema);
  } else {
    validateSchema(response.body, apiErrorMessageSchema);
  }
}

export function assertEntityStructure<T extends object>(
  entity: T,
  schema: object,
  requiredFields: (keyof T)[],
): void {
  validateSchema(entity, schema);

  for (const field of requiredFields) {
    expect(entity[field], `Entity missing required field: ${String(field)}`).toBeDefined();
  }
}

export async function assertResourceDeleted(
  fetchFn: () => Promise<ApiResponseWrapper<unknown>>,
): Promise<void> {
  const response = await fetchFn();
  assertErrorResponse(response, 404);
}
