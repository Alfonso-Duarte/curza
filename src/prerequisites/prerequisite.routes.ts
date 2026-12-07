import { Router } from 'express';
import { z } from 'zod';
import { PrerequisiteInput } from './prerequisite.model.ts';
import type { PrerequisiteRepository } from './prerequisite.repository.ts';

const IdParam = z.coerce.number().int().positive();

export function createPrerequisiteRouter(prerequisites: PrerequisiteRepository): Router {
  const router = Router();

  router.get('/', async (_req, res) => {
    res.json(await prerequisites.list());
  });

  router.post('/', async (req, res) => {
    const input = PrerequisiteInput.parse(req.body);
    res.status(201).json(await prerequisites.create(input));
  });

  router.delete('/:id', async (req, res) => {
    const removed = await prerequisites.remove(IdParam.parse(req.params.id));
    res.status(removed ? 204 : 404).end();
  });

  return router;
}

