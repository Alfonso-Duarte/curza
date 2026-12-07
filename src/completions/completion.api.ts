import { request } from '../shared/http-client.ts';
import type { CompletionInput, CourseCompletion } from './completion.model.ts';

export const completionApi = {
  listByUser: (userId: number) => request<CourseCompletion[]>(`/completions/user/${userId}`),
  create: (input: CompletionInput) =>
    request<CourseCompletion>('/completions', { method: 'POST', body: JSON.stringify(input) }),
  remove: (id: number) => request<void>(`/completions/${id}`, { method: 'DELETE' }),
};

