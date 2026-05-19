import { ApiClient } from '../core/api-client';
import { ApiResponseWrapper } from '../core/api-response';
import { Comment, CreateCommentPayload } from '../models/comment.model';

export class CommentService {
  constructor(private readonly client: ApiClient) {}

  createForPost(postId: number, payload: CreateCommentPayload): Promise<ApiResponseWrapper<Comment>> {
    return this.client.post<Comment>(`/posts/${postId}/comments`, payload);
  }

  getByPost(postId: number): Promise<ApiResponseWrapper<Comment[]>> {
    return this.client.get<Comment[]>(`/posts/${postId}/comments`);
  }

  getById(commentId: number): Promise<ApiResponseWrapper<Comment>> {
    return this.client.get<Comment>(`/comments/${commentId}`);
  }

  delete(commentId: number): Promise<ApiResponseWrapper<null>> {
    return this.client.delete(`/comments/${commentId}`);
  }
}
