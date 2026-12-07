import type { Pool } from '../shared/db.ts';
import type { Enrollment, EnrollmentInput } from './enrollment.model.ts';

type EnrollmentRow = {
  id: number;
  user_id: number;
  path_id: number;
  inscrito_en: Date;
};

const COLUMNS = 'id, user_id, path_id, inscrito_en';

function toEnrollment(row: EnrollmentRow): Enrollment {
  return {
    id: row.id,
    userId: row.user_id,
    pathId: row.path_id,
    inscritoEn: row.inscrito_en.toISOString(),
  };
}

export function createEnrollmentRepository(pool: Pool) {
  return {
    async listByUser(userId: number): Promise<Enrollment[]> {
      const { rows } = await pool.query<EnrollmentRow>(
        `SELECT ${COLUMNS} FROM enrollments WHERE user_id = $1 ORDER BY inscrito_en DESC`,
        [userId],
      );
      return rows.map(toEnrollment);
    },

    async create(input: EnrollmentInput): Promise<Enrollment> {
      const { rows } = await pool.query<EnrollmentRow>(
        `INSERT INTO enrollments (user_id, path_id) VALUES ($1, $2) RETURNING ${COLUMNS}`,
        [input.userId, input.pathId],
      );
      return toEnrollment(rows[0]!);
    },

    async remove(id: number): Promise<boolean> {
      const result = await pool.query('DELETE FROM enrollments WHERE id = $1', [id]);
      return (result.rowCount ?? 0) > 0;
    },
  };
}

export type EnrollmentRepository = ReturnType<typeof createEnrollmentRepository>;

