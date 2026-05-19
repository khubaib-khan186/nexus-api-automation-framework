import { faker } from '@faker-js/faker';
import { CreateUserPayload, UserGender, UserStatus } from '../models/user.model';

export function buildUserPayload(overrides: Partial<CreateUserPayload> = {}): CreateUserPayload {
  const gender: UserGender = faker.person.sexType() === 'female' ? 'female' : 'male';

  return {
    name: faker.person.fullName(),
    email: faker.internet.email({ provider: 'example.com' }).toLowerCase(),
    gender,
    status: 'active' as UserStatus,
    ...overrides,
  };
}
