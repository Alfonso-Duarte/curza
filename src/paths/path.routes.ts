import { Router } from 'express';
import { z } from 'zod';
import { LearningPathInput } from './path.model.ts';
import type { PathRepository } from './path.repository.ts';

const IdParam = z.coerce.number().int().positive();

export function createPathRouter(paths: PathRepository): Router {
  const router = Router();

  router.get('/', async (_req, res) => {
    res.json(await paths.list());
  });

  router.get('/:id', async (req, res) => {
    const item = await paths.findById(IdParam.parse(req.params.id));
    if (!item) {
      res.status(404).json({ error: 'Ruta de aprendizaje no encontrada' });
      return;
    }
    res.json(item);
  });

  router.post('/', async (req, res) => {
    const input = LearningPathInput.parse(req.body);
    res.status(201).json(await paths.create(input));
  });

  router.put('/:id', async (req, res) => {
    const item = await paths.update(IdParam.parse(req.params.id), LearningPathInput.parse(req.body));
    if (!item) {
      res.status(404).json({ error: 'Ruta de aprendizaje no encontrada' });
      return;
    }
    res.json(item);
  });

  router.delete('/:id', async (req, res) => {
    const removed = await paths.remove(IdParam.parse(req.params.id));
    res.status(removed ? 204 : 404).end();
  });

  return router;
}

