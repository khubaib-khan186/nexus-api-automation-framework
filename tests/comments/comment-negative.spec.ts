import { test, expect } from '../fixtures/test-context';
import { buildUserPayload } from '../../src/fixtures/user.factory';
import { buildPostPayload } from '../../src/fixtures/post.factory';
import { buildCommentPayload } from '../../src/fixtures/comment.factory';
import { assertErrorResponse } from '../../src/assertions/api.assertions';
import { ApiClient } from '../../src/core/api-client';
import { AuthManager } from '../../src/core/auth-manager';
import { env } from '../../src/config/env';
import { PostService } from '../../src/services/post.service';

test.describe('Comment negatives', () => {
  test('comment on missing post returns 422', async ({ commentService }) => {
    const response = await commentService.createForPost(999_999_999, buildCommentPayload());
    assertErrorResponse(response, 422);
    expect(response.body).toEqual(
      expect.arrayContaining([expect.objectContaining({ field: 'post', message: 'must exist' })]),
    );
  });

  test('update post with another token returns 403', async ({ request, userService, postService }) => {
    test.skip(!env.secondaryToken(), 'needs GOREST_TOKEN_SECONDARY');

    const user = await userService.create(buildUserPayload());
    const post = await postService.createForUser(user.body.id, buildPostPayload());

    const otherClient = new ApiClient(request, new AuthManager().useSecondaryToken());
    const response = await new PostService(otherClient).update(post.body.id, { title: 'nope' });
    assertErrorResponse(response, 403);

    await postService.delete(post.body.id);
    await userService.delete(user.body.id);
  });
});
