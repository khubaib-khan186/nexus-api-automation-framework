import * as allure from 'allure-js-commons';
import { test, expect } from '../fixtures/test-context';
import { buildUserPayload } from '../../src/fixtures/user.factory';
import {
  assertEntityStructure,
  assertResourceDeleted,
  assertSuccessResponse,
} from '../../src/assertions/api.assertions';
import { userSchema } from '../../src/schemas/user.schema';
import { validateSchema } from '../../src/utils/schema-validator';

test.describe('User lifecycle', () => {
  test('create, update, delete user', async ({ userService }) => {
    const payload = buildUserPayload();

    const created = await allure.step('create user', async () => {
      const response = await userService.create(payload);
      assertSuccessResponse(response, 201);
      assertEntityStructure(response.body, userSchema, ['id', 'name', 'email', 'gender', 'status']);
      return response.body;
    });

    await allure.step('get user', async () => {
      const response = await userService.getById(created.id);
      assertSuccessResponse(response);
      validateSchema(response.body, userSchema);
      expect(response.body.email).toBe(payload.email);
      expect(response.body.gender).toBe(payload.gender);
    });

    const updatedName = `${payload.name} Updated`;

    await allure.step('update user', async () => {
      const response = await userService.update(created.id, {
        name: updatedName,
        status: 'inactive',
      });
      assertSuccessResponse(response);
      expect(response.body.name).toBe(updatedName);
      expect(response.body.status).toBe('inactive');
    });

    await allure.step('delete user', async () => {
      const deleteResponse = await userService.delete(created.id);
      assertSuccessResponse(deleteResponse, 204);
      await assertResourceDeleted(() => userService.getById(created.id));
    });
  });
});
