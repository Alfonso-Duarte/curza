# Changelog

Todos los cambios importantes de este proyecto. Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y versiones con [Versionado Semántico](https://semver.org/lang/es/).

## [Sin publicar]

## [0.3.0] - 2026-12-23

### Agregado

- **H3.1** (#58): `DoublyLinkedList` manual (`src/shared/structures/linked-list.ts`) con pruebas unitarias e integración en la vista de cursos de Curza.
- **H3.3** (#59): `Queue` FIFO O(1) (`src/shared/structures/queue.ts`) con pruebas unitarias y procesamiento en orden al importar CSV.
- **H3.4** (#60): `HashTable` manual con encadenamiento y `rehash` (`src/shared/structures/hash-table.ts`), pruebas unitarias y uso para encabezados/duplicados de CSV y mapeo de IDs en tareas.
- **H5.2** (#61): log de operaciones append-only JSONL (`src/shared/operation-log.ts`) con `FileHandle`, middleware de registro para escrituras `2xx` en `src/app/create-app.ts` y cierre ordenado en `src/app/server.ts`.
- **H3.2** (#62): `UndoManager` con doble `Stack` (`src/shared/undo-manager.ts`), atajos `Ctrl+Z` / `Ctrl+Y` (`Ctrl+Shift+Z`) y mapeo de IDs recreados con `HashTable` en `src/tasks/task.view.ts`.
- **H5.3** (#63): utilidad CSV RFC 4180 sin dependencias (`src/shared/csv.ts`), rutas `GET /api/courses/export.csv` y `POST /api/courses/import`, y vista de cursos en `src/courses/course.view.ts` e `index.html` con pruebas unitarias.

### Cambiado

- **Estilos** (#64): scroll interno en `.course-list` (`max-height: 360px`) y mejor contraste en los botones principales en modo oscuro (`src/app/web/styles.css`).
- Interfaz principal (`src/app/web/index.html`) adaptada a Curza conservando los selectores de tareas que validan las pruebas E2E (`tests/e2e/tasks.spec.ts`).

### Verificación

- `npm run check`: `eslint`, `tsc` y 9 suites unitarias (`42 passed | 7 todo (49)`).
- `npm run test:e2e`: 2 pruebas Playwright en Chromium pasando.

## [0.1.0]

### Agregado

- Proyecto creado desde la plantilla del curso.