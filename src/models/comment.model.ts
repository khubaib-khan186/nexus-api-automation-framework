export interface Comment {
  id: number;
  post_id: number;
  name: string;
  email: string;
  body: string;
}

export interface CreateCommentPayload {
  name: string;
  email: string;
  body: string;
}

export type UpdateCommentPayload = Partial<CreateCommentPayload>;
