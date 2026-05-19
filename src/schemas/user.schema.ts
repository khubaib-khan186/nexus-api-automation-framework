export const userSchema = {
  type: 'object',
  required: ['id', 'name', 'email', 'gender', 'status'],
  properties: {
    id: { type: 'integer' },
    name: { type: 'string', minLength: 1 },
    email: { type: 'string', format: 'email' },
    gender: { type: 'string', enum: ['male', 'female'] },
    status: { type: 'string', enum: ['active', 'inactive'] },
  },
  additionalProperties: false,
} as const;

export const userListSchema = {
  type: 'array',
  items: userSchema,
} as const;
