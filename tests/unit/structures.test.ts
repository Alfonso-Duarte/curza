// Pruebas pendientes de tus estructuras de datos (épica E3).
// Cuando implementes cada una, reemplaza `it.todo` por pruebas reales.
// Criterio de H8.1: al menos 20 pruebas unitarias en verde al final del semestre.
import { describe, expect, it } from 'vitest';
import { DoublyLinkedList } from '../../src/shared/structures/linked-list.ts';
import { Queue } from '../../src/shared/structures/queue.ts';
import { HashTable } from '../../src/shared/structures/hash-table.ts';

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
  it('dequeue devuelve en el mismo orden en que entraron (FIFO)', () => {
    const queue = new Queue<number>();
    expect(queue.size).toBe(0);
    expect(queue.peek()).toBeUndefined();
    expect(queue.dequeue()).toBeUndefined();

    queue.enqueue(0); // valor falsy
    queue.enqueue(1);
    queue.enqueue(2);
    expect(queue.size).toBe(3);
    expect(queue.peek()).toBe(0);

    expect(queue.dequeue()).toBe(0);
    expect(queue.dequeue()).toBe(1);
    expect(queue.dequeue()).toBe(2);
    expect(queue.size).toBe(0);
    expect(queue.dequeue()).toBeUndefined();

    // Verifica que #tail se limpió al vaciar y se puede volver a encolar
    queue.enqueue(99);
    expect(queue.size).toBe(1);
    expect(queue.peek()).toBe(99);
    expect(queue.dequeue()).toBe(99);
  });

  it('dequeue es O(1) con 100.000 elementos', () => {
    const total = 100_000;
    const queue = new Queue<number>();
    for (let i = 0; i < total; i++) {
      queue.enqueue(i);
    }
    expect(queue.size).toBe(total);

    let ok = true;
    const start = performance.now();
    for (let i = 0; i < total; i++) {
      if (queue.dequeue() !== i) {
        ok = false;
      }
    }
    const elapsed = performance.now() - start;

    expect(ok).toBe(true);
    expect(queue.size).toBe(0);
    expect(elapsed).toBeLessThan(500);
  });
});

describe('HashTable (H3.4)', () => {
  it('set, get y has insertan, actualizan y manejan valores falsy o undefined', () => {
    const table = new HashTable<number | undefined>();
    expect(table.size).toBe(0);
    expect(table.has('curso:1')).toBe(false);
    expect(table.get('curso:1')).toBeUndefined();

    table.set('curso:1', 0);
    table.set('curso:2', undefined);
    expect(table.size).toBe(2);
    expect(table.has('curso:1')).toBe(true);
    expect(table.get('curso:1')).toBe(0);
    expect(table.has('curso:2')).toBe(true);
    expect(table.get('curso:2')).toBeUndefined();

    // Sobrescribir una clave existente no cambia el tamaño
    table.set('curso:1', 42);
    expect(table.size).toBe(2);
    expect(table.get('curso:1')).toBe(42);
  });

  it('delete elimina la clave y devuelve si existía', () => {
    const table = new HashTable<string>();
    table.set('a', 'uno');
    table.set('b', 'dos');

    expect(table.delete('inexistente')).toBe(false);
    expect(table.size).toBe(2);

    expect(table.delete('a')).toBe(true);
    expect(table.size).toBe(1);
    expect(table.has('a')).toBe(false);
    expect(table.get('a')).toBeUndefined();
    expect(table.get('b')).toBe('dos');
    expect(table.delete('a')).toBe(false);
  });

  it('maneja colisiones exactas por encadenamiento', () => {
    // 'Aa' y 'BB' producen el mismo hash (2112) con hash * 31 + charCode
    const table = new HashTable<string>();
    table.set('Aa', 'primero');
    table.set('BB', 'segundo');

    expect(table.size).toBe(2);
    expect(table.get('Aa')).toBe('primero');
    expect(table.get('BB')).toBe('segundo');

    // Borrar una no debe afectar a la otra en la misma cubeta
    expect(table.delete('Aa')).toBe(true);
    expect(table.size).toBe(1);
    expect(table.has('Aa')).toBe(false);
    expect(table.get('BB')).toBe('segundo');
  });

  it('hace rehash y mantiene búsqueda rápida con 10.000 registros', () => {
    const total = 10_000;
    const table = new HashTable<number>();
    for (let i = 0; i < total; i++) {
      table.set(`curso:${i}`, i);
    }
    expect(table.size).toBe(total);

    let ok = true;
    const start = performance.now();
    for (let i = 0; i < total; i++) {
      if (table.get(`curso:${i}`) !== i) {
        ok = false;
      }
    }
    const elapsed = performance.now() - start;

    expect(ok).toBe(true);
    expect(elapsed).toBeLessThan(200);
  });
});
