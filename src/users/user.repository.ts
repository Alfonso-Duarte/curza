import type { Pool } from '../shared/db.ts';
import type { User, UserInput, UserRole } from './user.model.ts';

type UserRow = {
  id: number;
  nombre: string;
  email: string;
  rol: UserRole;
  creado_en: Date;
};

const COLUMNS = 'id, nombre, email, rol, creado_en';

function toUser(row: UserRow): User {
  return {
    id: row.id,
    nombre: row.nombre,
    email: row.email,
    rol: row.rol,
    creadoEn: row.creado_en.toISOString(),
  };
}

export function createUserRepository(pool: Pool) {
  return {
    async list(): Promise<User[]> {
      const { rows } = await pool.query<UserRow>(
        `SELECT ${COLUMNS} FROM users ORDER BY creado_en DESC, id DESC LIMIT 500`,
      );
      return rows.map(toUser);
    },

    async findById(id: number): Promise<User | null> {
      const { rows } = await pool.query<UserRow>(`SELECT ${COLUMNS} FROM users WHERE id = $1`, [id]);
      const row = rows[0];
      return row ? toUser(row) : null;
    },

    async create(input: UserInput): Promise<User> {
      const { rows } = await pool.query<UserRow>(
        `INSERT INTO users (nombre, email, rol) VALUES ($1, $2, $3) RETURNING ${COLUMNS}`,
        [input.nombre, input.email, input.rol],
      );
      return toUser(rows[0]!);
    },

    async update(id: number, input: UserInput): Promise<User | null> {
      const { rows } = await pool.query<UserRow>(
        `UPDATE users SET nombre = $2, email = $3, rol = $4 WHERE id = $1 RETURNING ${COLUMNS}`,
        [id, input.nombre, input.email, input.rol],
      );
      const row = rows[0];
      return row ? toUser(row) : null;
    },

    async remove(id: number): Promise<boolean> {
      const result = await pool.query('DELETE FROM users WHERE id = $1', [id]);
      return (result.rowCount ?? 0) > 0;
    },
  };
}

export type UserRepository = ReturnType<typeof createUserRepository>;

