import { Router } from 'express';
import { z } from 'zod';
import { EnrollmentInput } from './enrollment.model.ts';
import type { EnrollmentRepository } from './enrollment.repository.ts';

const IdParam = z.coerce.number().int().positive();

export function createEnrollmentRouter(enrollments: EnrollmentRepository): Router {
  const router = Router();

  router.get('/user/:userId', async (req, res) => {
    res.json(await enrollments.listByUser(IdParam.parse(req.params.userId)));
  });

  router.post('/', async (req, res) => {
    const input = EnrollmentInput.parse(req.body);
    res.status(201).json(await enrollments.create(input));
  });

  router.delete('/:id', async (req, res) => {
    const removed = await enrollments.remove(IdParam.parse(req.params.id));
    res.status(removed ? 204 : 404).end();
  });

  return router;
}

