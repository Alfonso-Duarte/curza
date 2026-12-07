// Datos de prueba para Curza (historia H10.3). Ejecuta: npm run seed
//
// Carga 10.000 registros reproducibles distribuidos en las 7 tablas del modelo relacional
// respetando claves foráneas, restricciones UNIQUE y la propiedad acíclica (DAG) en prerequisites.
import pg from 'pg';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('Falta DATABASE_URL. Copia .env.example a .env.');
  process.exit(1);
}

const client = new pg.Client({ connectionString: url });
await client.connect();

try {
  await client.query('BEGIN');

  await client.query(`
    TRUNCATE
      course_completions,
      enrollments,
      prerequisites,
      path_courses,
      courses,
      learning_paths,
      users
    RESTART IDENTITY CASCADE
  `);

  // 1. 1.000 usuarios (ID 1 = admin, IDs 2..1000 = estudiante)
  await client.query(`
    INSERT INTO users (nombre, email, rol, creado_en)
    SELECT
      CASE WHEN n = 1 THEN 'Admin Curza' ELSE 'Estudiante ' || n END,
      'usuario' || n || '@curza.dev',
      CASE WHEN n = 1 THEN 'admin' ELSE 'estudiante' END,
      now() - (n || ' minutes')::interval
    FROM generate_series(1, 1000) AS n
  `);

  // 2. 50 rutas de aprendizaje
  await client.query(`
    INSERT INTO learning_paths (titulo, slug, descripcion, nivel, creado_en)
    SELECT
      'Ruta de Especialización #' || n || ': ' ||
        (ARRAY['Desarrollo Web Full Stack', 'Ingeniería de Datos', 'Arquitectura Backend', 'DevOps y Cloud', 'Algoritmos y Estructuras'])[1 + (n % 5)],
      'ruta-curza-' || n,
      'Itinerario estructurado por niveles topológicos para dominar competencias prácticas del módulo ' || n || '.',
      (ARRAY['Básico', 'Intermedio', 'Avanzado'])[1 + (n % 3)],
      now() - (n || ' hours')::interval
    FROM generate_series(1, 50) AS n
  `);

  // 3. 500 cursos
  await client.query(`
    INSERT INTO courses (titulo, slug, categoria, nivel, descripcion, duracion_min, creado_en)
    SELECT
      'Curso ' || n || ': Fundamentos y Práctica #' || n,
      'curso-curza-' || n,
      (ARRAY['Desarrollo Web', 'Bases de Datos', 'Algoritmos', 'DevOps', 'Inteligencia Artificial'])[1 + (n % 5)],
      (ARRAY['Básico', 'Intermedio', 'Avanzado'])[1 + (n % 3)],
      'Contenido práctico guiado con ejercicios y validación por prerrequisitos del curso ' || n || '.',
      45 + ((n * 15) % 135),
      now() - (n || ' hours')::interval
    FROM generate_series(1, 500) AS n
  `);

  // 4. 1.500 asignaciones ruta-curso (50 rutas × 30 cursos únicos cada una)
  await client.query(`
    INSERT INTO path_courses (path_id, course_id, es_obligatorio)
    SELECT
      p AS path_id,
      (((p - 1) * 10 + offset_idx - 1) % 500) + 1 AS course_id,
      offset_idx <= 24
    FROM generate_series(1, 50) AS p
    CROSS JOIN generate_series(1, 30) AS offset_idx
  `);

  // 5. 950 prerrequisitos DAG (siempre prerequisite_course_id < course_id, garantiza 0 ciclos)
  await client.query(`
    INSERT INTO prerequisites (course_id, prerequisite_course_id)
    SELECT c, c - 10
    FROM generate_series(11, 500) AS c
    UNION ALL
    SELECT c, c - 35
    FROM generate_series(41, 500) AS c
  `);

  // 6. 3.000 inscripciones (1.000 usuarios × 3 rutas únicas cada uno)
  await client.query(`
    INSERT INTO enrollments (user_id, path_id, inscrito_en)
    SELECT
      u AS user_id,
      (((u - 1) * 3 + offset_idx - 1) % 50) + 1 AS path_id,
      now() - ((u + offset_idx) || ' minutes')::interval
    FROM generate_series(1, 1000) AS u
    CROSS JOIN generate_series(1, 3) AS offset_idx
  `);

  // 7. 3.000 cursos completados (1.000 usuarios × 3 cursos únicos cada uno)
  await client.query(`
    INSERT INTO course_completions (user_id, course_id, completado_en)
    SELECT
      u AS user_id,
      (((u - 1) * 3 + offset_idx - 1) % 500) + 1 AS course_id,
      now() - ((u * 2 + offset_idx) || ' minutes')::interval
    FROM generate_series(1, 1000) AS u
    CROSS JOIN generate_series(1, 3) AS offset_idx
  `);

  const { rows } = await client.query<{ total: number }>(`
    SELECT (
      (SELECT COUNT(*) FROM users) +
      (SELECT COUNT(*) FROM learning_paths) +
      (SELECT COUNT(*) FROM courses) +
      (SELECT COUNT(*) FROM path_courses) +
      (SELECT COUNT(*) FROM prerequisites) +
      (SELECT COUNT(*) FROM enrollments) +
      (SELECT COUNT(*) FROM course_completions)
    )::int AS total
  `);

  await client.query('COMMIT');
  const total = rows[0]?.total ?? 0;
  console.log(`Listo: ${total.toLocaleString('es-VE')} registros de prueba insertados en Curza.`);
} catch (error) {
  await client.query('ROLLBACK');
  console.error('No se pudieron cargar los datos:', (error as Error).message);
  process.exitCode = 1;
} finally {
  await client.end();
}