import * as allure from 'allure-js-commons';
import { test, expect } from '../fixtures/test-context';
import { buildUserPayload } from '../../src/fixtures/user.factory';
import { buildPostPayload } from '../../src/fixtures/post.factory';
import { buildCommentPayload } from '../../src/fixtures/comment.factory';
import { assertEntityStructure, assertSuccessResponse } from '../../src/assertions/api.assertions';
import { commentSchema } from '../../src/schemas/comment.schema';

test.describe('Comment workflow', () => {
  test('comment is tied to post', async ({ userService, postService, commentService }) => {
    const user = await userService.create(buildUserPayload());
    assertSuccessResponse(user, 201);

    const post = await postService.createForUser(user.body.id, buildPostPayload());
    assertSuccessResponse(post, 201);

    const postId = post.body.id;
    let commentId = 0;

    await allure.step('create comment', async () => {
      const response = await commentService.createForPost(postId, buildCommentPayload());
      assertSuccessResponse(response, 201);
      assertEntityStructure(response.body, commentSchema, ['id', 'post_id', 'name', 'email', 'body']);
      commentId = response.body.id;
      expect(response.body.post_id).toBe(postId);
    });

    await allure.step('list comments on post', async () => {
      const list = await commentService.getByPost(postId);
      assertSuccessResponse(list);
      expect(list.body.find((c) => c.id === commentId)?.post_id).toBe(postId);
    });

    await commentService.delete(commentId);
    await postService.delete(postId);
    await userService.delete(user.body.id);
  });
});
