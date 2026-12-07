import { request } from '../shared/http-client.ts';
import type { LearningPath, LearningPathInput } from './path.model.ts';

export const pathApi = {
  list: () => request<LearningPath[]>('/paths'),
  findById: (id: number) => request<LearningPath>(`/paths/${id}`),
  create: (input: LearningPathInput) =>
    request<LearningPath>('/paths', { method: 'POST', body: JSON.stringify(input) }),
  update: (id: number, input: LearningPathInput) =>
    request<LearningPath>(`/paths/${id}`, { method: 'PUT', body: JSON.stringify(input) }),
  remove: (id: number) => request<void>(`/paths/${id}`, { method: 'DELETE' }),
};

