export const apiErrorMessageSchema = {
  type: 'object',
  required: ['message'],
  properties: {
    message: { type: 'string' },
  },
} as const;

export const validationErrorSchema = {
  type: 'array',
  items: {
    type: 'object',
    required: ['field', 'message'],
    properties: {
      field: { type: 'string' },
      message: { type: 'string' },
    },
  },
  minItems: 1,
} as const;
