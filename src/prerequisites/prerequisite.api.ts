import { request } from '../shared/http-client.ts';
import type { Prerequisite, PrerequisiteInput } from './prerequisite.model.ts';

export const prerequisiteApi = {
  list: () => request<Prerequisite[]>('/prerequisites'),
  create: (input: PrerequisiteInput) =>
    request<Prerequisite>('/prerequisites', { method: 'POST', body: JSON.stringify(input) }),
  remove: (id: number) => request<void>(`/prerequisites/${id}`, { method: 'DELETE' }),
};

