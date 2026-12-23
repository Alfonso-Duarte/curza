import { request } from '../shared/http-client.ts';
import type { Course, CourseInput } from './course.model.ts';

export type CsvImportResult = {
  total: number;
  createdCount: number;
  errorCount: number;
  created: Course[];
  errors: { row: number; reason: string }[];
};

export const courseApi = {
  list: () => request<Course[]>('/courses'),
  findById: (id: number) => request<Course>(`/courses/${id}`),
  create: (input: CourseInput) =>
    request<Course>('/courses', { method: 'POST', body: JSON.stringify(input) }),
  update: (id: number, input: CourseInput) =>
    request<Course>(`/courses/${id}`, { method: 'PUT', body: JSON.stringify(input) }),
  remove: (id: number) => request<void>(`/courses/${id}`, { method: 'DELETE' }),
  importCsv: (csvText: string) =>
    request<CsvImportResult>('/courses/import', {
      method: 'POST',
      headers: { 'Content-Type': 'text/csv; charset=utf-8' },
      body: csvText,
    }),
};