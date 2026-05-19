export interface Post {
  id: number;
  user_id: number;
  title: string;
  body: string;
}

export interface CreatePostPayload {
  title: string;
  body: string;
}

export type UpdatePostPayload = Partial<CreatePostPayload>;
