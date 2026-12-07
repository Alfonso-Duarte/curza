import { z } from 'zod';

export const PrerequisiteInput = z.object({
  courseId: z.number().int().positive(),
  prerequisiteCourseId: z.number().int().positive(),
});

export type PrerequisiteInput = z.infer<typeof PrerequisiteInput>;

export type Prerequisite = {
  id: number;
  courseId: number;
  prerequisiteCourseId: number;
};

export type CourseNodeStatus = 'Completado' | 'Disponible' | 'Bloqueado';

