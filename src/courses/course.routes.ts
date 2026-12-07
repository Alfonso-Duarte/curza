import { Router } from 'express';
import { z } from 'zod';
import { CourseInput, CourseNivel } from './course.model.ts';
import type { CourseRepository } from './course.repository.ts';

const IdParam = z.coerce.number().int().positive();

const CourseQuery = z.object({
  categoria: z.string().trim().optional(),
  nivel: CourseNivel.optional(),
  q: z.string().trim().optional(),
});

function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code: unknown }).code === '23505'
  );
}

export function createCourseRouter(courses: CourseRepository): Router {
  const router = Router();

  router.get('/', async (req, res) => {
    const query = CourseQuery.parse(req.query);
    res.json(
      await courses.list({
        ...(query.categoria ? { categoria: query.categoria } : {}),
        ...(query.nivel ? { nivel: query.nivel } : {}),
        ...(query.q ? { q: query.q } : {}),
      }),
    );
  });

  router.get('/:id', async (req, res) => {
    const item = await courses.findById(IdParam.parse(req.params.id));
    if (!item) {
      res.status(404).json({ error: 'Curso no encontrado' });
      return;
    }
    res.json(item);
  });

  router.post('/', async (req, res) => {
    const input = CourseInput.parse(req.body);
    try {
      res.status(201).json(await courses.create(input));
    } catch (error) {
      if (isUniqueViolation(error)) {
        res.status(409).json({ error: 'Ya existe un curso con ese slug' });
        return;
      }
      throw error;
    }
  });

  router.put('/:id', async (req, res) => {
    const id = IdParam.parse(req.params.id);
    const input = CourseInput.parse(req.body);
    try {
      const item = await courses.update(id, input);
      if (!item) {
        res.status(404).json({ error: 'Curso no encontrado' });
        return;
      }
      res.json(item);
    } catch (error) {
      if (isUniqueViolation(error)) {
        res.status(409).json({ error: 'Ya existe un curso con ese slug' });
        return;
      }
      throw error;
    }
  });

  router.delete('/:id', async (req, res) => {
    const removed = await courses.remove(IdParam.parse(req.params.id));
    res.status(removed ? 204 : 404).end();
  });

  return router;
}