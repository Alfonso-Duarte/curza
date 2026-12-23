import { DoublyLinkedList } from '../shared/structures/linked-list.ts';
import { courseApi } from './course.api.ts';
import type { Course, CourseNivel } from './course.model.ts';

function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`No existe el elemento #${id}`);
  return element as T;
}

function parseNivel(value: string): CourseNivel {
  if (value === 'Intermedio' || value === 'Avanzado') return value;
  return 'Básico';
}

export function startCourseView(): void {
  const container = document.getElementById('curza-courses');
  if (!container) return;
  const root = container;

  const form = byId<HTMLFormElement>('course-form');
  const nameInput = byId<HTMLInputElement>('course-name');
  const slugInput = byId<HTMLInputElement>('course-slug');
  const categoryInput = byId<HTMLInputElement>('course-category');
  const levelSelect = byId<HTMLSelectElement>('course-level');
  const durationInput = byId<HTMLInputElement>('course-duration');
  const descriptionInput = byId<HTMLInputElement>('course-description');
  const csvFileInput = byId<HTMLInputElement>('course-csv-file');
  const importButton = byId<HTMLButtonElement>('course-import-btn');
  const statusEl = byId<HTMLParagraphElement>('course-status');
  const listEl = byId<HTMLUListElement>('course-list');
  const countEl = byId<HTMLSpanElement>('course-count');
  const emptyEl = byId<HTMLParagraphElement>('course-empty');

  let courses = new DoublyLinkedList<Course>();

  function setStatus(message: string, isError = false): void {
    statusEl.textContent = message;
    statusEl.className = isError ? 'error' : 'status';
  }

  function removeFromList(id: number): void {
    const index = courses.toArray().findIndex((course) => course.id === id);
    if (index !== -1) {
      courses.removeAt(index);
    }
  }

  function render(): void {
    const items = courses.toArray();
    root.dataset.count = String(items.length);
    countEl.textContent = `(${items.length})`;
    emptyEl.hidden = items.length > 0;

    listEl.replaceChildren(
      ...items.map((course) => {
        const li = document.createElement('li');
        li.className = 'course-item';

        const info = document.createElement('div');
        info.className = 'course-info';

        const title = document.createElement('strong');
        title.textContent = course.titulo;

        const meta = document.createElement('span');
        meta.className = 'course-meta';
        meta.textContent = `${course.categoria} · ${course.nivel} · ${course.duracionMin} min · ${course.slug}`;

        const desc = document.createElement('p');
        desc.className = 'course-desc';
        desc.textContent = course.descripcion;

        info.append(title, meta, desc);

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'link';
        remove.textContent = 'Quitar';
        remove.setAttribute('aria-label', `Quitar ${course.titulo}`);
        remove.addEventListener('click', () => void removeCourse(course));

        li.append(info, remove);
        return li;
      }),
    );
  }

  async function load(): Promise<void> {
    const items = await courseApi.list();
    courses = new DoublyLinkedList<Course>();
    for (const course of items) {
      courses.append(course);
    }
    render();
  }

  async function removeCourse(course: Course): Promise<void> {
    try {
      await courseApi.remove(course.id);
      removeFromList(course.id);
      render();
      setStatus(`Curso "${course.titulo}" eliminado.`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'No se pudo eliminar el curso.', true);
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    try {
      const created = await courseApi.create({
        titulo: nameInput.value,
        slug: slugInput.value,
        categoria: categoryInput.value,
        nivel: parseNivel(levelSelect.value),
        descripcion: descriptionInput.value,
        duracionMin: Number(durationInput.value),
      });
      courses.prepend(created);
      form.reset();
      render();
      setStatus(`Curso "${created.titulo}" creado.`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'No se pudo crear el curso.', true);
    }
  });

  importButton.addEventListener('click', async () => {
    const file = csvFileInput.files?.[0];
    if (!file) {
      setStatus('Selecciona un archivo .csv primero.', true);
      return;
    }

    try {
      const csvText = await file.text();
      const result = await courseApi.importCsv(csvText);
      for (const course of result.created) {
        courses.prepend(course);
      }
      csvFileInput.value = '';
      render();

      if (result.errorCount > 0) {
        const preview = result.errors
          .slice(0, 3)
          .map((item) => `Fila ${item.row}: ${item.reason}`)
          .join(' | ');
        setStatus(
          `Importados ${result.createdCount} de ${result.total} cursos (${result.errorCount} con error). ${preview}`,
          true,
        );
      } else {
        setStatus(`Importación completa: ${result.createdCount} cursos agregados.`);
      }
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'No se pudo importar el CSV.', true);
    }
  });

  load().catch(() => {
    setStatus('No se pudieron cargar los cursos. ¿Está corriendo la API?', true);
  });
}