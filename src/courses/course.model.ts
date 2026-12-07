import { z } from 'zod';

export const CourseInput = z.object({
  titulo: z.string().trim().min(1, 'El título es obligatorio').max(150),
  slug: z.string().trim().min(1, 'El slug es obligatorio').max(150),
  categoria: z.string().trim().min(1, 'La categoría es obligatoria').max(100),
  nivel: z.enum(['Básico', 'Intermedio', 'Avanzado']).default('Básico'),
  descripcion: z.string().trim().min(1, 'La descripción es obligatoria').max(1000),
  duracionMin: z.number().int().positive('La duración debe ser mayor a 0'),
});

export type CourseInput = z.infer<typeof CourseInput>;

export type Course = {
  id: number;
  titulo: string;
  slug: string;
  categoria: string;
  nivel: string;
  descripcion: string;
  duracionMin: number;
  creadoEn: string;
};

