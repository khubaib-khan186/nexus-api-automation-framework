import { faker } from '@faker-js/faker';
import { CreateCommentPayload } from '../models/comment.model';

export function buildCommentPayload(overrides: Partial<CreateCommentPayload> = {}): CreateCommentPayload {
  return {
    name: faker.person.fullName(),
    email: faker.internet.email({ provider: 'example.com' }).toLowerCase(),
    body: faker.lorem.sentence(),
    ...overrides,
  };
}
