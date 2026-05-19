export const commentSchema = {
  type: 'object',
  required: ['id', 'post_id', 'name', 'email', 'body'],
  properties: {
    id: { type: 'integer' },
    post_id: { type: 'integer' },
    name: { type: 'string', minLength: 1 },
    email: { type: 'string', format: 'email' },
    body: { type: 'string', minLength: 1 },
  },
  additionalProperties: false,
} as const;

export const commentListSchema = {
  type: 'array',
  items: commentSchema,
} as const;
