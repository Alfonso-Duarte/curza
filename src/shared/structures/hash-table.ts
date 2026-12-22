// Historia H3.4 · Tabla hash con manejo de colisiones. Escríbela a mano.
// NO uses Map ni objetos como diccionario por dentro: el punto es construir la tuya.
//
// Pasos sugeridos:
//   1. Un arreglo de "cubetas" (buckets) de tamaño fijo, por ejemplo 64.
//   2. Una función hash que convierta la clave (texto) en un índice de ese arreglo.
//   3. Colisiones por encadenamiento: cada cubeta guarda una lista de pares [clave, valor].
//   4. Cuando el factor de carga (elementos / cubetas) pase de 0.75, duplica el arreglo
//      y reubica todo (rehash).
//
// Criterio de aceptación: búsqueda en tiempo constante promedio con 10.000 registros.

type Entry<V> = [key: string, value: V];
const INITIAL_CAPACITY = 64;
const MAX_LOAD_FACTOR = 0.75;

export class HashTable<V> {
  #buckets: Entry<V>[][];
  #size = 0;

  constructor() {
    this.#buckets = Array.from({ length: INITIAL_CAPACITY }, () => []);
  }

  #hash(key: string): number {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = (hash << 5) - hash + key.charCodeAt(i);
      hash |= 0; // Convert to 32bit integer
    }
    return (hash >>> 0) % this.#buckets.length;
  }

  #resize(): void {
    const oldBuckets = this.#buckets;
    this.#buckets = Array.from({ length: oldBuckets.length * 2 }, () => []);

    for (const bucket of oldBuckets) {
      for (const [key, value] of bucket) {
        const index = this.#hash(key);
        this.#buckets[index]?.push([key, value]);
      }
    }
  }

  get #loadFactor(): number {
    return this.#size / this.#buckets.length;
  }

  set(key: string, value: V): void {
    const index = this.#hash(key);
    const bucket = this.#buckets[index];
    const entryIndex = bucket.findIndex(([k]) => k === key);

    if (entryIndex !== -1) {
      bucket[entryIndex] = [key, value];
    } else {
      bucket.push([key, value]);
      this.#size++;
      if (this.#loadFactor > MAX_LOAD_FACTOR) {
        this.#resize();
      }
    }
  }

  get(key: string): V | undefined {
    const index = this.#hash(key);
    const bucket = this.#buckets[index];
    const entry = bucket.find(([k]) => k === key);
    return entry ? entry[1] : undefined;
  }

  has(key: string): boolean {
    const index = this.#hash(key);
    const bucket = this.#buckets[index];
    return bucket.some(([k]) => k === key);
  }

  delete(key: string): boolean {
    const index = this.#hash(key);
    const bucket = this.#buckets[index];
    const entryIndex = bucket.findIndex(([k]) => k === key);

    if (entryIndex !== -1) {
      bucket.splice(entryIndex, 1);
      this.#size--;
      return true;
    }

    return false;
  }

  get size(): number {
    return this.#size;
  }
}
