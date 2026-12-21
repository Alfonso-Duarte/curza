// Pruebas pendientes de tus estructuras de datos (épica E3).
// Cuando implementes cada una, reemplaza `it.todo` por pruebas reales.
// Criterio de H8.1: al menos 20 pruebas unitarias en verde al final del semestre.
import { describe, expect, it } from 'vitest';
import { DoublyLinkedList } from '../../src/shared/structures/linked-list.ts';

describe('DoublyLinkedList (H3.1)', () => {
  it('append y prepend agregan al final y al inicio', () => {
    const list = new DoublyLinkedList<string>();
    list.append('b');
    list.prepend('a');
    list.append('c');

    expect(list.size).toBe(3);
    expect(list.toArray()).toEqual(['a', 'b', 'c']);
  });

  it('removeAt elimina por posición y reconecta los vecinos', () => {
    const list = new DoublyLinkedList<string>();
    list.append('a');
    list.append('b');
    list.append('c');
    list.append('d');

    expect(list.removeAt(-1)).toBeUndefined();
    expect(list.removeAt(4)).toBeUndefined();
    expect(list.removeAt(1)).toBe('b'); // nodo intermedio
    expect(list.removeAt(0)).toBe('a'); // cabeza
    expect(list.removeAt(1)).toBe('d'); // cola
    expect(list.removeAt(0)).toBe('c'); // único restante
    expect(list.size).toBe(0);
    expect(list.toArray()).toEqual([]);

    // Confirmar que #head y #tail quedaron limpios para seguir insertando
    list.prepend('z');
    expect(list.size).toBe(1);
    expect(list.toArray()).toEqual(['z']);
  });

  it('toArray recorre de inicio a fin', () => {
    const empty = new DoublyLinkedList<number>();
    expect(empty.toArray()).toEqual([]);

    const nums = new DoublyLinkedList<number>();
    nums.append(0); // valor falsy
    nums.append(2);
    nums.prepend(-1);
    expect(nums.toArray()).toEqual([-1, 0, 2]);
  });
});

describe('Queue (H3.3)', () => {
  it.todo('dequeue devuelve en el mismo orden en que entraron (FIFO)');
  it.todo('dequeue es O(1) con 100.000 elementos');
});

describe('HashTable (H3.4)', () => {
  it.todo('set y get guardan y recuperan por clave');
  it.todo('resuelve colisiones sin perder datos');
  it.todo('crece (rehash) al superar el factor de carga');
  it.todo('busca en tiempo constante promedio con 10.000 claves');
});
