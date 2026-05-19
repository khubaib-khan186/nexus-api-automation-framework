import { ApiClient } from '../core/api-client';
import { ApiResponseWrapper } from '../core/api-response';
import { CreateUserPayload, UpdateUserPayload, User } from '../models/user.model';

export class UserService {
  constructor(private readonly client: ApiClient) {}

  create(payload: CreateUserPayload): Promise<ApiResponseWrapper<User>> {
    return this.client.post<User>('/users', payload);
  }

  getById(userId: number): Promise<ApiResponseWrapper<User>> {
    return this.client.get<User>(`/users/${userId}`);
  }

  update(userId: number, payload: UpdateUserPayload): Promise<ApiResponseWrapper<User>> {
    return this.client.put<User>(`/users/${userId}`, payload);
  }

  delete(userId: number): Promise<ApiResponseWrapper<null>> {
    return this.client.delete(`/users/${userId}`);
  }
}
