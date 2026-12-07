import { request } from '../shared/http-client.ts';
import type { User, UserInput } from './user.model.ts';

export const userApi = {
  list: () => request<User[]>('/users'),
  findById: (id: number) => request<User>(`/users/${id}`),
  create: (input: UserInput) =>
    request<User>('/users', { method: 'POST', body: JSON.stringify(input) }),
  update: (id: number, input: UserInput) =>
    request<User>(`/users/${id}`, { method: 'PUT', body: JSON.stringify(input) }),
  remove: (id: number) => request<void>(`/users/${id}`, { method: 'DELETE' }),
};

