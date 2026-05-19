export const postSchema = {
  type: 'object',
  required: ['id', 'user_id', 'title', 'body'],
  properties: {
    id: { type: 'integer' },
    user_id: { type: 'integer' },
    title: { type: 'string', minLength: 1 },
    body: { type: 'string', minLength: 1 },
  },
  additionalProperties: false,
} as const;

export const postListSchema = {
  type: 'array',
  items: postSchema,
} as const;
