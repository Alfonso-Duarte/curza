import { z } from 'zod';

export const UserRole = z.enum(['estudiante', 'admin']);
export type UserRole = z.infer<typeof UserRole>;

export const UserInput = z.object({
  nombre: z.string().trim().min(1, 'El nombre es obligatorio').max(120),
  email: z.string().trim().email('Correo electrónico no válido').max(180),
  rol: UserRole.default('estudiante'),
});

export type UserInput = z.infer<typeof UserInput>;

export type User = {
  id: number;
  nombre: string;
  email: string;
  rol: UserRole;
  creadoEn: string;
};

