import { test, expect } from '../fixtures/test-context';
import { buildUserPayload } from '../../src/fixtures/user.factory';
import { buildPostPayload } from '../../src/fixtures/post.factory';
import { assertErrorResponse, assertSuccessResponse } from '../../src/assertions/api.assertions';

test.describe('Post negatives', () => {
  test('post for missing user returns 422', async ({ postService }) => {
    const response = await postService.createForUser(999_999_999, buildPostPayload());
    assertErrorResponse(response, 422);
    expect(response.body).toEqual(
      expect.arrayContaining([expect.objectContaining({ field: 'user', message: 'must exist' })]),
    );
  });

  test('post without title/body returns 422', async ({ userService, postService }) => {
    const user = await userService.create(buildUserPayload());
    assertSuccessResponse(user, 201);

    const response = await postService.createForUser(user.body.id, {} as ReturnType<typeof buildPostPayload>);
    assertErrorResponse(response, 422);

    await userService.delete(user.body.id);
  });
});
