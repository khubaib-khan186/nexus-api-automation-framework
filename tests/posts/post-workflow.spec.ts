import * as allure from 'allure-js-commons';
import { test, expect } from '../fixtures/test-context';
import { buildUserPayload } from '../../src/fixtures/user.factory';
import { buildPostPayload } from '../../src/fixtures/post.factory';
import {
  assertEntityStructure,
  assertResourceDeleted,
  assertSuccessResponse,
} from '../../src/assertions/api.assertions';
import { postSchema } from '../../src/schemas/post.schema';
import { validateSchema } from '../../src/utils/schema-validator';

test.describe('Post workflow', () => {
  test('post belongs to user who created it', async ({ userService, postService }) => {
    const userResponse = await userService.create(buildUserPayload());
    assertSuccessResponse(userResponse, 201);
    const userId = userResponse.body.id;

    const postPayload = buildPostPayload();
    let postId = 0;

    await allure.step('create post', async () => {
      const postResponse = await postService.createForUser(userId, postPayload);
      assertSuccessResponse(postResponse, 201);
      assertEntityStructure(postResponse.body, postSchema, ['id', 'user_id', 'title', 'body']);
      postId = postResponse.body.id;
      expect(postResponse.body.user_id).toBe(userId);
    });

    const updatedTitle = `${postPayload.title} (revised)`;

    await allure.step('update post', async () => {
      const updateResponse = await postService.update(postId, { title: updatedTitle });
      assertSuccessResponse(updateResponse);
      expect(updateResponse.body.title).toBe(updatedTitle);
      expect(updateResponse.body.user_id).toBe(userId);
    });

    await allure.step('list posts for user', async () => {
      const listResponse = await postService.getByUser(userId);
      assertSuccessResponse(listResponse);
      expect(listResponse.body.some((p) => p.id === postId)).toBe(true);
    });

    await allure.step('delete post', async () => {
      assertSuccessResponse(await postService.delete(postId), 204);
      await assertResourceDeleted(() => postService.getById(postId));
    });

    await userService.delete(userId);
  });
});
