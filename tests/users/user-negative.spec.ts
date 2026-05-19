import { test } from '../fixtures/test-context';
import { buildUserPayload } from '../../src/fixtures/user.factory';
import { assertErrorResponse, assertSuccessResponse } from '../../src/assertions/api.assertions';
import { ApiClient } from '../../src/core/api-client';
import { AuthManager } from '../../src/core/auth-manager';
import { UserService } from '../../src/services/user.service';

test.describe('User negatives', () => {
  test('invalid token returns 401', async ({ request }) => {
    const client = new ApiClient(request, new AuthManager().invalidate());
    const response = await new UserService(client).create(buildUserPayload());
    assertErrorResponse(response, 401);
  });

  test('empty body returns 422', async ({ userService }) => {
    const response = await userService.create({} as ReturnType<typeof buildUserPayload>);
    assertErrorResponse(response, 422);
  });

  test('unknown user id returns 404', async ({ userService }) => {
    const response = await userService.getById(999_999_999);
    assertErrorResponse(response, 404);
  });

  test('deleted user returns 404 on GET', async ({ userService }) => {
    const created = await userService.create(buildUserPayload());
    assertSuccessResponse(created, 201);

    await userService.delete(created.body.id);

    const fetchDeleted = await userService.getById(created.body.id);
    assertErrorResponse(fetchDeleted, 404);
  });
});
