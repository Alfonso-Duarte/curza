import { z } from 'zod';

export const EnrollmentInput = z.object({
  userId: z.number().int().positive(),
  pathId: z.number().int().positive(),
});

export type EnrollmentInput = z.infer<typeof EnrollmentInput>;

export type Enrollment = {
  id: number;
  userId: number;
  pathId: number;
  inscritoEn: string;
};

