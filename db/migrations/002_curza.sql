-- Migración 002 · Esquema relacional de Curza (H10.2)
-- Tablas: users, learning_paths, courses, path_courses, prerequisites, enrollments, course_completions

CREATE TABLE users (
  id         integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre     text        NOT NULL CHECK (char_length(trim(nombre)) BETWEEN 1 AND 120),
  email      text        NOT NULL UNIQUE CHECK (char_length(trim(email)) BETWEEN 3 AND 180),
  rol        text        NOT NULL DEFAULT 'estudiante' CHECK (rol IN ('estudiante', 'admin')),
  creado_en  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE learning_paths (
  id          integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  titulo      text        NOT NULL CHECK (char_length(trim(titulo)) BETWEEN 1 AND 150),
  slug        text        NOT NULL UNIQUE CHECK (char_length(trim(slug)) BETWEEN 1 AND 150),
  descripcion text        NOT NULL CHECK (char_length(trim(descripcion)) BETWEEN 1 AND 1000),
  nivel       text        NOT NULL DEFAULT 'Básico' CHECK (nivel IN ('Básico', 'Intermedio', 'Avanzado')),
  creado_en   timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE courses (
  id           integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  titulo       text        NOT NULL CHECK (char_length(trim(titulo)) BETWEEN 1 AND 150),
  slug         text        NOT NULL UNIQUE CHECK (char_length(trim(slug)) BETWEEN 1 AND 150),
  categoria    text        NOT NULL CHECK (char_length(trim(categoria)) BETWEEN 1 AND 100),
  nivel        text        NOT NULL DEFAULT 'Básico' CHECK (nivel IN ('Básico', 'Intermedio', 'Avanzado')),
  descripcion  text        NOT NULL CHECK (char_length(trim(descripcion)) BETWEEN 1 AND 1000),
  duracion_min integer     NOT NULL CHECK (duracion_min > 0),
  creado_en    timestamptz NOT NULL DEFAULT now()
);

-- Relación muchos a muchos entre rutas de aprendizaje y cursos
CREATE TABLE path_courses (
  id             integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  path_id        integer NOT NULL REFERENCES learning_paths(id) ON DELETE CASCADE,
  course_id      integer NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  es_obligatorio boolean NOT NULL DEFAULT true,
  UNIQUE (path_id, course_id)
);

-- Aristas dirigidas del grafo de prerrequisitos (DAG)
CREATE TABLE prerequisites (
  id                     integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  course_id              integer NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  prerequisite_course_id integer NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  UNIQUE (course_id, prerequisite_course_id),
  CHECK (course_id <> prerequisite_course_id)
);

CREATE TABLE enrollments (
  id          integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id     integer     NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  path_id     integer     NOT NULL REFERENCES learning_paths(id) ON DELETE CASCADE,
  inscrito_en timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, path_id)
);

CREATE TABLE course_completions (
  id            integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id       integer     NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id     integer     NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  completado_en timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, course_id)
);

-- Índices en claves foráneas para consultas rápidas con 10.000+ registros
CREATE INDEX idx_path_courses_path_id ON path_courses(path_id);
CREATE INDEX idx_path_courses_course_id ON path_courses(course_id);
CREATE INDEX idx_prerequisites_course_id ON prerequisites(course_id);
CREATE INDEX idx_prerequisites_prereq_id ON prerequisites(prerequisite_course_id);
CREATE INDEX idx_enrollments_user_id ON enrollments(user_id);
CREATE INDEX idx_enrollments_path_id ON enrollments(path_id);
CREATE INDEX idx_completions_user_id ON course_completions(user_id);
CREATE INDEX idx_completions_course_id ON course_completions(course_id);