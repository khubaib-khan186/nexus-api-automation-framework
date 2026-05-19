import { faker } from '@faker-js/faker';
import { CreatePostPayload } from '../models/post.model';

export function buildPostPayload(overrides: Partial<CreatePostPayload> = {}): CreatePostPayload {
  return {
    title: faker.lorem.sentence({ min: 3, max: 6 }),
    body: faker.lorem.paragraph(),
    ...overrides,
  };
}
