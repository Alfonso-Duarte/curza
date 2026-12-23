// Pantalla de la funcionalidad "tareas": TypeScript + DOM, sin framework.
// src/app/web/main.ts la arranca con startTaskView().
import { taskApi } from './task.api.ts';
import type { Task } from './task.model.ts';
import { HashTable } from '../shared/structures/hash-table.ts';
import { UndoManager } from '../shared/undo-manager.ts';

function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`No existe el elemento #${id}`);
  return element as T;
}

function isEditableWithText(target: EventTarget | null): boolean {
  if (target instanceof HTMLTextAreaElement) {
    return target.value.length > 0;
  }
  if (target instanceof HTMLInputElement) {
    const textTypes = ['text', 'search', 'url', 'tel', 'email', 'password', 'number'];
    return textTypes.includes(target.type) && target.value.length > 0;
  }
  return false;
}

export function startTaskView(): void {
  const form = byId<HTMLFormElement>('task-form');
  const titleInput = byId<HTMLInputElement>('task-title');
  const formError = byId<HTMLParagraphElement>('form-error');
  const list = byId<HTMLUListElement>('task-list');
  const count = byId<HTMLSpanElement>('task-count');
  const emptyState = byId<HTMLParagraphElement>('empty-state');

  let tasks: Task[] = [];
  const history = new UndoManager();
  const idMap = new HashTable<number>();

  function resolveId(id: number): number {
    let current = id;
    let next = idMap.get(String(current));
    let steps = 0;
    while (next !== undefined && next !== current && steps < 100) {
      current = next;
      next = idMap.get(String(current));
      steps++;
    }
    return current;
  }

  function render(): void {
    list.replaceChildren(
      ...tasks.map((task) => {
        const item = document.createElement('li');
        item.className = task.done ? 'task done' : 'task';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.done;
        checkbox.id = `task-${task.id}`;
        checkbox.addEventListener('change', () => void toggle(task));

        const label = document.createElement('label');
        label.htmlFor = checkbox.id;
        label.textContent = task.title; // textContent, nunca innerHTML: evita XSS (H11.3)

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'link';
        remove.textContent = 'Eliminar';
        remove.setAttribute('aria-label', `Eliminar ${task.title}`);
        remove.addEventListener('click', () => void removeTask(task));

        item.append(checkbox, label, remove);
        return item;
      }),
    );
    count.textContent = `(${tasks.length})`;
    emptyState.hidden = tasks.length > 0;
  }

  async function load(): Promise<void> {
    tasks = await taskApi.list();
    render();
  }

  async function toggle(task: Task): Promise<void> {
    formError.textContent = '';
    const targetId = resolveId(task.id);
    const prevDone = task.done;
    const nextDone = !task.done;
    try {
      const updated = await taskApi.update(targetId, { title: task.title, done: nextDone });
      tasks = tasks.map((t) => (t.id === updated.id ? updated : t));
      render();

      history.record({
        label: `cambiar estado de "${task.title}"`,
        undo: async () => {
          const reverted = await taskApi.update(resolveId(task.id), { title: task.title, done: prevDone });
          tasks = tasks.map((t) => (t.id === reverted.id ? reverted : t));
          render();
        },
        redo: async () => {
          const reapplied = await taskApi.update(resolveId(task.id), { title: task.title, done: nextDone });
          tasks = tasks.map((t) => (t.id === reapplied.id ? reapplied : t));
          render();
        },
      });
    } catch (error) {
      formError.textContent = error instanceof Error ? error.message : 'No se pudo actualizar';
      render();
    }
  }

  async function removeTask(task: Task): Promise<void> {
    formError.textContent = '';
    const currentId = resolveId(task.id);
    try {
      await taskApi.remove(currentId);
      tasks = tasks.filter((t) => t.id !== currentId);
      render();

      history.record({
        label: `eliminar "${task.title}"`,
        undo: async () => {
          const previousId = resolveId(task.id);
          const restored = await taskApi.create({ title: task.title, done: task.done });
          idMap.set(String(previousId), restored.id);
          tasks = [restored, ...tasks];
          render();
        },
        redo: async () => {
          const targetId = resolveId(task.id);
          await taskApi.remove(targetId);
          tasks = tasks.filter((t) => t.id !== targetId);
          render();
        },
      });
    } catch (error) {
      formError.textContent = error instanceof Error ? error.message : 'No se pudo eliminar';
    }
  }

  async function runHistory(kind: 'undo' | 'redo'): Promise<void> {
    formError.textContent = '';
    try {
      await (kind === 'undo' ? history.undo() : history.redo());
    } catch (error) {
      formError.textContent = error instanceof Error ? error.message : 'No se pudo aplicar el historial';
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    formError.textContent = '';
    try {
      const created = await taskApi.create({ title: titleInput.value, done: false });
      tasks = [created, ...tasks];
      titleInput.value = '';
      render();

      history.record({
        label: `crear "${created.title}"`,
        undo: async () => {
          const currentId = resolveId(created.id);
          await taskApi.remove(currentId);
          tasks = tasks.filter((t) => t.id !== currentId);
          render();
        },
        redo: async () => {
          const previousId = resolveId(created.id);
          const recreated = await taskApi.create({ title: created.title, done: created.done });
          idMap.set(String(previousId), recreated.id);
          tasks = [recreated, ...tasks];
          render();
        },
      });
    } catch (error) {
      formError.textContent = error instanceof Error ? error.message : 'No se pudo guardar';
    }
  });

  window.addEventListener('keydown', (event) => {
    if (isEditableWithText(event.target)) return;

    const mod = event.ctrlKey || event.metaKey;
    if (!mod) return;

    const key = event.key.toLowerCase();
    if (key === 'z' && !event.shiftKey) {
      event.preventDefault();
      void runHistory('undo');
    } else if (key === 'y' || (key === 'z' && event.shiftKey)) {
      event.preventDefault();
      void runHistory('redo');
    }
  });

  load().catch(() => {
    formError.textContent = 'No se pudo conectar con la API. ¿Está corriendo `npm run dev`?';
  });
}