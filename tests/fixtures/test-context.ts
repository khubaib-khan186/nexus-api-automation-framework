import { test as base } from '@playwright/test';
import { ApiClient } from '../../src/core/api-client';
import { AuthManager } from '../../src/core/auth-manager';
import { UserService } from '../../src/services/user.service';
import { PostService } from '../../src/services/post.service';
import { CommentService } from '../../src/services/comment.service';

type ApiFixtures = {
  auth: AuthManager;
  apiClient: ApiClient;
  userService: UserService;
  postService: PostService;
  commentService: CommentService;
};

export const test = base.extend<ApiFixtures>({
  auth: async ({}, use) => {
    await use(new AuthManager());
  },

  apiClient: async ({ request, auth }, use) => {
    await use(new ApiClient(request, auth));
  },

  userService: async ({ apiClient }, use) => {
    await use(new UserService(apiClient));
  },

  postService: async ({ apiClient }, use) => {
    await use(new PostService(apiClient));
  },

  commentService: async ({ apiClient }, use) => {
    await use(new CommentService(apiClient));
  },
});

export { expect } from '@playwright/test';
