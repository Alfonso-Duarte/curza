import { existsSync } from 'node:fs';
import path from 'node:path';
import express, { type ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { createCompletionRepository } from '../completions/completion.repository.ts';
import { createCompletionRouter } from '../completions/completion.routes.ts';
import { createCourseRepository } from '../courses/course.repository.ts';
import { createCourseRouter } from '../courses/course.routes.ts';
import { createEnrollmentRepository } from '../enrollments/enrollment.repository.ts';
import { createEnrollmentRouter } from '../enrollments/enrollment.routes.ts';
import { createPathRepository } from '../paths/path.repository.ts';
import { createPathRouter } from '../paths/path.routes.ts';
import { createPrerequisiteRepository } from '../prerequisites/prerequisite.repository.ts';
import { createPrerequisiteRouter } from '../prerequisites/prerequisite.routes.ts';
import type { Pool } from '../shared/db.ts';
import { logger } from '../shared/logger.ts';
import { createTaskRepository } from '../tasks/task.repository.ts';
import { createTaskRouter } from '../tasks/task.routes.ts';
import { createUserRepository } from '../users/user.repository.ts';
import { createUserRouter } from '../users/user.routes.ts';
import type { OperationLog } from '../shared/operation-log.ts';

const webDist = path.resolve(import.meta.dirname, '../../dist/web');

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    res.status(400).json({ error: 'Datos no válidos', issues: error.issues });
    return;
  }
  logger.error('Error no controlado', error);
  res.status(500).json({ error: 'Error interno del servidor' });
};

function methodToAction(method: string): string | undefined {
  switch (method) {
    case 'POST':
      return 'create';
    case 'PUT':
    case 'PATCH':
      return 'update';
    case 'DELETE':
      return 'delete';
    default:
      return undefined;
  }
}

export function createApp({ pool, operationLog }: { pool: Pool; operationLog?: OperationLog }) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '100kb' }));

  app.use((req, _res, next) => {
    logger.debug(`${req.method} ${req.url}`);
    next();
  });

  app.get('/api/health', async (_req, res) => {
    await pool.query('SELECT 1');
    res.json({ status: 'ok' });
  });

if (operationLog) {
  app.use('/api', (req, res, next) => {
    const action = methodToAction(req.method);
    if (action) {
      const [entity, rawId] = req.path.split('/').filter(Boolean);
      const parsedId = rawId && /^\d+$/.test(rawId) ? Number(rawId) : undefined;
      res.on('finish', () => {
        if (res.statusCode >= 200 && res.statusCode < 300 && entity) {
          const entry = parsedId === undefined ? { action, entity } : { action, entity, id: parsedId };
          void operationLog.write(entry).catch((error) => {
            logger.error('No se pudo escribir en el log de operaciones', error);
          });
        }
      });
    }
    next();
  });
}

  app.use('/api/paths', createPathRouter(createPathRepository(pool)));
  app.use('/api/courses', createCourseRouter(createCourseRepository(pool)));
  app.use('/api/prerequisites', createPrerequisiteRouter(createPrerequisiteRepository(pool)));
  app.use('/api/enrollments', createEnrollmentRouter(createEnrollmentRepository(pool)));
  app.use('/api/completions', createCompletionRouter(createCompletionRepository(pool)));
  app.use('/api/users', createUserRouter(createUserRepository(pool)));
  app.use('/api/tasks', createTaskRouter(createTaskRepository(pool)));

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
  });

  if (existsSync(webDist)) {
    app.use(express.static(webDist));
    app.get(/^\/(?!api\/).*/, (_req, res) => {
      res.sendFile(path.join(webDist, 'index.html'));
    });
  }

  app.use(errorHandler);
  return app;
}

