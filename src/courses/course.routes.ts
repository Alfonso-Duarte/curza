import express, { Router } from 'express';
import { z } from 'zod';
import { parseCsv, stringifyCsv } from '../shared/csv.ts';
import { HashTable } from '../shared/structures/hash-table.ts';
import { Queue } from '../shared/structures/queue.ts';
import { type Course, CourseInput, CourseNivel } from './course.model.ts';
import type { CourseRepository } from './course.repository.ts';

const IdParam = z.coerce.number().int().positive();

const COURSE_CSV_HEADERS = [
  'titulo',
  'slug',
  'categoria',
  'nivel',
  'descripcion',
  'duracionMin',
] as const;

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

function readField(row: readonly string[], headerIndex: HashTable<number>, column: string): string {
  const index = headerIndex.get(column.toLowerCase());
  if (index === undefined) return '';
  return (row[index] ?? '').trim();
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

  router.get('/export.csv', async (req, res) => {
    const query = CourseQuery.parse(req.query);
    const items = await courses.list({
      ...(query.categoria ? { categoria: query.categoria } : {}),
      ...(query.nivel ? { nivel: query.nivel } : {}),
      ...(query.q ? { q: query.q } : {}),
    });

    const csv = stringifyCsv(
      COURSE_CSV_HEADERS,
      items.map((course) => [
        course.titulo,
        course.slug,
        course.categoria,
        course.nivel,
        course.descripcion,
        course.duracionMin,
      ]),
    );

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="cursos.csv"');
    res.send(`\uFEFF${csv}`);
  });

  router.post(
    '/import',
    express.text({ type: ['text/csv', 'text/plain'], limit: '1mb' }),
    async (req, res) => {
      if (typeof req.body !== 'string' || req.body.trim().length === 0) {
        res.status(400).json({
          error: 'Envía el contenido CSV en el cuerpo de la petición (Content-Type: text/csv).',
        });
        return;
      }

      let rows: string[][];
      try {
        rows = parseCsv(req.body);
      } catch (error) {
        res.status(400).json({ error: error instanceof Error ? error.message : 'CSV inválido' });
        return;
      }

      const headers = rows[0];
      if (!headers) {
        res.status(400).json({ error: 'El CSV no contiene encabezados.' });
        return;
      }

      const headerIndex = new HashTable<number>();
      headers.forEach((name, index) => {
        headerIndex.set(name.trim().toLowerCase(), index);
      });

      const missingHeaders = COURSE_CSV_HEADERS.filter(
        (column) => !headerIndex.has(column.toLowerCase()),
      );
      if (missingHeaders.length > 0) {
        res.status(400).json({
          error: `Faltan columnas obligatorias en el CSV: ${missingHeaders.join(', ')}`,
        });
        return;
      }

      const queue = new Queue<{ row: number; values: string[] }>();
      for (let i = 1; i < rows.length; i++) {
        const values = rows[i];
        if (values) {
          queue.enqueue({ row: i + 1, values });
        }
      }

      const total = queue.size;
      const seenSlugs = new HashTable<boolean>();
      const created: Course[] = [];
      const errors: { row: number; reason: string }[] = [];

      while (queue.size > 0) {
        const item = queue.dequeue();
        if (!item) continue;

        const rawNivel = readField(item.values, headerIndex, 'nivel');
        const rawDuration = readField(item.values, headerIndex, 'duracionMin');
        const parsed = CourseInput.safeParse({
          titulo: readField(item.values, headerIndex, 'titulo'),
          slug: readField(item.values, headerIndex, 'slug'),
          categoria: readField(item.values, headerIndex, 'categoria'),
          nivel: rawNivel === '' ? undefined : rawNivel,
          descripcion: readField(item.values, headerIndex, 'descripcion'),
          duracionMin: /^\d+$/.test(rawDuration) ? Number(rawDuration) : Number.NaN,
        });

        if (!parsed.success) {
          errors.push({
            row: item.row,
            reason: parsed.error.issues.map((issue) => issue.message).join('; '),
          });
          continue;
        }

        if (seenSlugs.has(parsed.data.slug)) {
          errors.push({
            row: item.row,
            reason: `Slug duplicado dentro del CSV: "${parsed.data.slug}"`,
          });
          continue;
        }
        seenSlugs.set(parsed.data.slug, true);

        try {
          created.push(await courses.create(parsed.data));
        } catch (error) {
          if (isUniqueViolation(error)) {
            errors.push({
              row: item.row,
              reason: `Ya existe un curso con el slug "${parsed.data.slug}"`,
            });
            continue;
          }
          throw error;
        }
      }

      res.status(200).json({
        total,
        createdCount: created.length,
        errorCount: errors.length,
        created,
        errors,
      });
    },
  );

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