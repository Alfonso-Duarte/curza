// Historia H3.2 · Pila de deshacer/rehacer (LIFO) usando Stack manual.
import { Stack } from './structures/stack.ts';

export type UndoableAction = {
  label: string;
  undo: () => Promise<void>;
  redo: () => Promise<void>;
};

export class UndoManager {
  #undoStack = new Stack<UndoableAction>();
  #redoStack = new Stack<UndoableAction>();
  #busy = false;

  /** Registra una acción ya ejecutada. O(1). */
  record(action: UndoableAction): void {
    this.#undoStack.push(action);
    this.#redoStack.clear();
  }

  /** Deshace la última acción. Devuelve false si la pila está vacía o hay otra en curso. */
  async undo(): Promise<boolean> {
    if (this.#busy) return false;
    const action = this.#undoStack.pop();
    if (!action) return false;

    this.#busy = true;
    try {
      await action.undo();
      this.#redoStack.push(action);
      return true;
    } catch (error) {
      this.#undoStack.push(action);
      throw error;
    } finally {
      this.#busy = false;
    }
  }

  /** Rehace la última acción deshecha. */
  async redo(): Promise<boolean> {
    if (this.#busy) return false;
    const action = this.#redoStack.pop();
    if (!action) return false;

    this.#busy = true;
    try {
      await action.redo();
      this.#undoStack.push(action);
      return true;
    } catch (error) {
      this.#redoStack.push(action);
      throw error;
    } finally {
      this.#busy = false;
    }
  }

  get canUndo(): boolean {
    return !this.#undoStack.isEmpty();
  }

  get canRedo(): boolean {
    return !this.#redoStack.isEmpty();
  }

  get undoSize(): number {
    return this.#undoStack.size;
  }

  get redoSize(): number {
    return this.#redoStack.size;
  }

  clear(): void {
    this.#undoStack.clear();
    this.#redoStack.clear();
  }
}