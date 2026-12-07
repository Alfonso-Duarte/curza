import { Router } from 'express';
import { z } from 'zod';
import { CompletionInput } from './completion.model.ts';
import type { CompletionRepository } from './completion.repository.ts';

const IdParam = z.coerce.number().int().positive();

export function createCompletionRouter(completions: CompletionRepository): Router {
  const router = Router();

  router.get('/user/:userId', async (req, res) => {
    res.json(await completions.listByUser(IdParam.parse(req.params.userId)));
  });

  router.post('/', async (req, res) => {
    const input = CompletionInput.parse(req.body);
    res.status(201).json(await completions.create(input));
  });

  router.delete('/:id', async (req, res) => {
    const removed = await completions.remove(IdParam.parse(req.params.id));
    res.status(removed ? 204 : 404).end();
  });

  return router;
}

