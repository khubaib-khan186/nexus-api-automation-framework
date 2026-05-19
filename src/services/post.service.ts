import { ApiClient } from '../core/api-client';
import { ApiResponseWrapper } from '../core/api-response';
import { CreatePostPayload, Post, UpdatePostPayload } from '../models/post.model';

export class PostService {
  constructor(private readonly client: ApiClient) {}

  createForUser(userId: number, payload: CreatePostPayload): Promise<ApiResponseWrapper<Post>> {
    return this.client.post<Post>(`/users/${userId}/posts`, payload);
  }

  getById(postId: number): Promise<ApiResponseWrapper<Post>> {
    return this.client.get<Post>(`/posts/${postId}`);
  }

  getByUser(userId: number): Promise<ApiResponseWrapper<Post[]>> {
    return this.client.get<Post[]>(`/users/${userId}/posts`);
  }

  update(postId: number, payload: UpdatePostPayload): Promise<ApiResponseWrapper<Post>> {
    return this.client.put<Post>(`/posts/${postId}`, payload);
  }

  delete(postId: number): Promise<ApiResponseWrapper<null>> {
    return this.client.delete(`/posts/${postId}`);
  }
}
