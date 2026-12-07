import { z } from 'zod';

export const LearningPathInput = z.object({
  titulo: z.string().trim().min(1, 'El título es obligatorio').max(150),
  slug: z.string().trim().min(1, 'El slug es obligatorio').max(150),
  descripcion: z.string().trim().min(1, 'La descripción es obligatoria').max(1000),
  nivel: z.enum(['Básico', 'Intermedio', 'Avanzado']).default('Básico'),
});

export type LearningPathInput = z.infer<typeof LearningPathInput>;

export type LearningPath = {
  id: number;
  titulo: string;
  slug: string;
  descripcion: string;
  nivel: string;
  creadoEn: string;
};

