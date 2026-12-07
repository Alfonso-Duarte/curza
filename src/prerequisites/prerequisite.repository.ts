import type { Pool } from '../shared/db.ts';
import type { Prerequisite, PrerequisiteInput } from './prerequisite.model.ts';

type PrerequisiteRow = {
  id: number;
  course_id: number;
  prerequisite_course_id: number;
};

const COLUMNS = 'id, course_id, prerequisite_course_id';

function toPrerequisite(row: PrerequisiteRow): Prerequisite {
  return {
    id: row.id,
    courseId: row.course_id,
    prerequisiteCourseId: row.prerequisite_course_id,
  };
}

export function createPrerequisiteRepository(pool: Pool) {
  return {
    async list(): Promise<Prerequisite[]> {
      const { rows } = await pool.query<PrerequisiteRow>(
        `SELECT ${COLUMNS} FROM prerequisites ORDER BY id ASC LIMIT 2000`,
      );
      return rows.map(toPrerequisite);
    },

    async create(input: PrerequisiteInput): Promise<Prerequisite> {
      const { rows } = await pool.query<PrerequisiteRow>(
        `INSERT INTO prerequisites (course_id, prerequisite_course_id)
         VALUES ($1, $2) RETURNING ${COLUMNS}`,
        [input.courseId, input.prerequisiteCourseId],
      );
      return toPrerequisite(rows[0]!);
    },

    async remove(id: number): Promise<boolean> {
      const result = await pool.query('DELETE FROM prerequisites WHERE id = $1', [id]);
      return (result.rowCount ?? 0) > 0;
    },
  };
}

export type PrerequisiteRepository = ReturnType<typeof createPrerequisiteRepository>;

