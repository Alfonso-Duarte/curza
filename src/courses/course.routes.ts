import { Router } from 'express';
import { z } from 'zod';
import { CourseInput } from './course.model.ts';
import type { CourseRepository } from './course.repository.ts';

const IdParam = z.coerce.number().int().positive();

export function createCourseRouter(courses: CourseRepository): Router {
  const router = Router();

  router.get('/', async (_req, res) => {
    res.json(await courses.list());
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
    res.status(201).json(await courses.create(input));
  });

  router.put('/:id', async (req, res) => {
    const item = await courses.update(IdParam.parse(req.params.id), CourseInput.parse(req.body));
    if (!item) {
      res.status(404).json({ error: 'Curso no encontrado' });
      return;
    }
    res.json(item);
  });

  router.delete('/:id', async (req, res) => {
    const removed = await courses.remove(IdParam.parse(req.params.id));
    res.status(removed ? 204 : 404).end();
  });

  return router;
}

