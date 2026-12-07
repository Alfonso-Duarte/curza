import type { Pool } from '../shared/db.ts';
import type { CompletionInput, CourseCompletion } from './completion.model.ts';

type CourseCompletionRow = {
  id: number;
  user_id: number;
  course_id: number;
  completado_en: Date;
};

const COLUMNS = 'id, user_id, course_id, completado_en';

function toCourseCompletion(row: CourseCompletionRow): CourseCompletion {
  return {
    id: row.id,
    userId: row.user_id,
    courseId: row.course_id,
    completadoEn: row.completado_en.toISOString(),
  };
}

export function createCompletionRepository(pool: Pool) {
  return {
    async listByUser(userId: number): Promise<CourseCompletion[]> {
      const { rows } = await pool.query<CourseCompletionRow>(
        `SELECT ${COLUMNS} FROM course_completions WHERE user_id = $1 ORDER BY completado_en DESC`,
        [userId],
      );
      return rows.map(toCourseCompletion);
    },

    async create(input: CompletionInput): Promise<CourseCompletion> {
      const { rows } = await pool.query<CourseCompletionRow>(
        `INSERT INTO course_completions (user_id, course_id) VALUES ($1, $2) RETURNING ${COLUMNS}`,
        [input.userId, input.courseId],
      );
      return toCourseCompletion(rows[0]!);
    },

    async remove(id: number): Promise<boolean> {
      const result = await pool.query('DELETE FROM course_completions WHERE id = $1', [id]);
      return (result.rowCount ?? 0) > 0;
    },
  };
}

export type CompletionRepository = ReturnType<typeof createCompletionRepository>;

