import type { Pool } from '../shared/db.ts';
import type { LearningPath, LearningPathInput } from './path.model.ts';

type LearningPathRow = {
  id: number;
  titulo: string;
  slug: string;
  descripcion: string;
  nivel: string;
  creado_en: Date;
};

const COLUMNS = 'id, titulo, slug, descripcion, nivel, creado_en';

function toLearningPath(row: LearningPathRow): LearningPath {
  return {
    id: row.id,
    titulo: row.titulo,
    slug: row.slug,
    descripcion: row.descripcion,
    nivel: row.nivel,
    creadoEn: row.creado_en.toISOString(),
  };
}

export function createPathRepository(pool: Pool) {
  return {
    async list(): Promise<LearningPath[]> {
      const { rows } = await pool.query<LearningPathRow>(
        `SELECT ${COLUMNS} FROM learning_paths ORDER BY creado_en DESC, id DESC LIMIT 500`,
      );
      return rows.map(toLearningPath);
    },

    async findById(id: number): Promise<LearningPath | null> {
      const { rows } = await pool.query<LearningPathRow>(
        `SELECT ${COLUMNS} FROM learning_paths WHERE id = $1`,
        [id],
      );
      const row = rows[0];
      return row ? toLearningPath(row) : null;
    },

    async create(input: LearningPathInput): Promise<LearningPath> {
      const { rows } = await pool.query<LearningPathRow>(
        `INSERT INTO learning_paths (titulo, slug, descripcion, nivel)
         VALUES ($1, $2, $3, $4) RETURNING ${COLUMNS}`,
        [input.titulo, input.slug, input.descripcion, input.nivel],
      );
      return toLearningPath(rows[0]!);
    },

    async update(id: number, input: LearningPathInput): Promise<LearningPath | null> {
      const { rows } = await pool.query<LearningPathRow>(
        `UPDATE learning_paths
         SET titulo = $2, slug = $3, descripcion = $4, nivel = $5
         WHERE id = $1 RETURNING ${COLUMNS}`,
        [id, input.titulo, input.slug, input.descripcion, input.nivel],
      );
      const row = rows[0];
      return row ? toLearningPath(row) : null;
    },

    async remove(id: number): Promise<boolean> {
      const result = await pool.query('DELETE FROM learning_paths WHERE id = $1', [id]);
      return (result.rowCount ?? 0) > 0;
    },
  };
}

export type PathRepository = ReturnType<typeof createPathRepository>;

