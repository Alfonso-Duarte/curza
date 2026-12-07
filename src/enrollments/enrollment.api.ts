import { request } from '../shared/http-client.ts';
import type { Enrollment, EnrollmentInput } from './enrollment.model.ts';

export const enrollmentApi = {
  listByUser: (userId: number) => request<Enrollment[]>(`/enrollments/user/${userId}`),
  create: (input: EnrollmentInput) =>
    request<Enrollment>('/enrollments', { method: 'POST', body: JSON.stringify(input) }),
  remove: (id: number) => request<void>(`/enrollments/${id}`, { method: 'DELETE' }),
};

