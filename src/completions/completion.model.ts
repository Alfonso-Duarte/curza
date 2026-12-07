import { z } from 'zod';

export const CompletionInput = z.object({
  userId: z.number().int().positive(),
  courseId: z.number().int().positive(),
});

export type CompletionInput = z.infer<typeof CompletionInput>;

export type CourseCompletion = {
  id: number;
  userId: number;
  courseId: number;
  completadoEn: string;
};

