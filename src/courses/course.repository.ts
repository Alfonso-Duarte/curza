import type { Pool } from '../shared/db.ts';
import type { Course, CourseInput } from './course.model.ts';

type CourseRow = {
  id: number;
  titulo: string;
  slug: string;
  categoria: string;
  nivel: string;
  descripcion: string;
  duracion_min: number;
  creado_en: Date;
};

const COLUMNS = 'id, titulo, slug, categoria, nivel, descripcion, duracion_min, creado_en';

function toCourse(row: CourseRow): Course {
  return {
    id: row.id,
    titulo: row.titulo,
    slug: row.slug,
    categoria: row.categoria,
    nivel: row.nivel,
    descripcion: row.descripcion,
    duracionMin: row.duracion_min,
    creadoEn: row.creado_en.toISOString(),
  };
}

export function createCourseRepository(pool: Pool) {
  return {
    async list(): Promise<Course[]> {
      const { rows } = await pool.query<CourseRow>(
        `SELECT ${COLUMNS} FROM courses ORDER BY creado_en DESC, id DESC LIMIT 500`,
      );
      return rows.map(toCourse);
    },

    async findById(id: number): Promise<Course | null> {
      const { rows } = await pool.query<CourseRow>(`SELECT ${COLUMNS} FROM courses WHERE id = $1`, [
        id,
      ]);
      const row = rows[0];
      return row ? toCourse(row) : null;
    },

    async create(input: CourseInput): Promise<Course> {
      const { rows } = await pool.query<CourseRow>(
        `INSERT INTO courses (titulo, slug, categoria, nivel, descripcion, duracion_min)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING ${COLUMNS}`,
        [
          input.titulo,
          input.slug,
          input.categoria,
          input.nivel,
          input.descripcion,
          input.duracionMin,
        ],
      );
      return toCourse(rows[0]!);
    },

    async update(id: number, input: CourseInput): Promise<Course | null> {
      const { rows } = await pool.query<CourseRow>(
        `UPDATE courses
         SET titulo = $2, slug = $3, categoria = $4, nivel = $5, descripcion = $6, duracion_min = $7
         WHERE id = $1 RETURNING ${COLUMNS}`,
        [
          id,
          input.titulo,
          input.slug,
          input.categoria,
          input.nivel,
          input.descripcion,
          input.duracionMin,
        ],
      );
      const row = rows[0];
      return row ? toCourse(row) : null;
    },

    async remove(id: number): Promise<boolean> {
      const result = await pool.query('DELETE FROM courses WHERE id = $1', [id]);
      return (result.rowCount ?? 0) > 0;
    },
  };
}

export type CourseRepository = ReturnType<typeof createCourseRepository>;

