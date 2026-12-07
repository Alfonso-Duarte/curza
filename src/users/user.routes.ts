import { Router } from 'express';
import { z } from 'zod';
import { UserInput } from './user.model.ts';
import type { UserRepository } from './user.repository.ts';

const IdParam = z.coerce.number().int().positive();

export function createUserRouter(users: UserRepository): Router {
  const router = Router();

  router.get('/', async (_req, res) => {
    res.json(await users.list());
  });

  router.get('/:id', async (req, res) => {
    const item = await users.findById(IdParam.parse(req.params.id));
    if (!item) {
      res.status(404).json({ error: 'Usuario no encontrado' });
      return;
    }
    res.json(item);
  });

  router.post('/', async (req, res) => {
    const input = UserInput.parse(req.body);
    res.status(201).json(await users.create(input));
  });

  router.put('/:id', async (req, res) => {
    const item = await users.update(IdParam.parse(req.params.id), UserInput.parse(req.body));
    if (!item) {
      res.status(404).json({ error: 'Usuario no encontrado' });
      return;
    }
    res.json(item);
  });

  router.delete('/:id', async (req, res) => {
    const removed = await users.remove(IdParam.parse(req.params.id));
    res.status(removed ? 204 : 404).end();
  });

  return router;
}

