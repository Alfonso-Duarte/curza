import { describe, expect, it } from 'vitest';
import { UndoManager } from '../../src/shared/undo-manager.ts';

describe('UndoManager (H3.2)', () => {
  it('deshace y rehace acciones en orden LIFO', async () => {
    const history = new UndoManager();
    const values: string[] = [];

    const add = (item: string) => {
      values.push(item);
      history.record({
        label: `agregar ${item}`,
        undo: async () => {
          values.pop();
        },
        redo: async () => {
          values.push(item);
        },
      });
    };

    add('A');
    add('B');
    expect(values).toEqual(['A', 'B']);

    await history.undo();
    expect(values).toEqual(['A']);
    expect(history.canUndo).toBe(true);
    expect(history.canRedo).toBe(true);

    await history.undo();
    expect(values).toEqual([]);
    expect(history.canUndo).toBe(false);

    await history.redo();
    expect(values).toEqual(['A']);
  });

  it('limpia la pila de rehacer al registrar una acción nueva', async () => {
    const history = new UndoManager();
    let count = 0;

    const increment = () => {
      count += 1;
      history.record({
        label: 'sumar',
        undo: async () => {
          count -= 1;
        },
        redo: async () => {
          count += 1;
        },
      });
    };

    increment();
    increment();
    await history.undo();
    expect(history.redoSize).toBe(1);

    increment();
    expect(history.redoSize).toBe(0);
    expect(await history.redo()).toBe(false);
    expect(count).toBe(2);
  });

  it('devuelve la acción a la pila si undo falla', async () => {
    const history = new UndoManager();
    history.record({
      label: 'falla',
      undo: async () => {
        throw new Error('sin red');
      },
      redo: async () => undefined,
    });

    await expect(history.undo()).rejects.toThrow('sin red');
    expect(history.undoSize).toBe(1);
    expect(history.redoSize).toBe(0);
  });
});