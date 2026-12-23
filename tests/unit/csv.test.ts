import { describe, expect, it } from 'vitest';
import { escapeCsvCell, parseCsv, stringifyCsv } from '../../src/shared/csv.ts';

describe('csv (H5.3)', () => {
  it('escapa comas, comillas dobles y saltos de línea según RFC 4180', () => {
    expect(escapeCsvCell('Básico')).toBe('Básico');
    expect(escapeCsvCell('A, B')).toBe('"A, B"');
    expect(escapeCsvCell('Curso "Pro"')).toBe('"Curso ""Pro"""');
    expect(escapeCsvCell('Línea 1\nLínea 2')).toBe('"Línea 1\nLínea 2"');
  });

  it('hace ida y vuelta completa preservando acentos, comillas y saltos internos', () => {
    const headers = ['titulo', 'descripcion', 'duracionMin'];
    const rows = [
      ['Estructuras "Pro"', 'Incluye pilas, colas\ny tablas hash', 90],
      ['Álgebra Lineal', 'Vectores y matrices', 120],
    ];

    const csv = stringifyCsv(headers, rows);
    expect(parseCsv(`\uFEFF${csv}\r\n\r\n`)).toEqual([
      headers,
      ['Estructuras "Pro"', 'Incluye pilas, colas\ny tablas hash', '90'],
      ['Álgebra Lineal', 'Vectores y matrices', '120'],
    ]);
  });

  it('rechaza comillas sin cerrar o inesperadas', () => {
    expect(() => parseCsv('titulo,slug\n"Sin cerrar,abc')).toThrow('sin cerrar');
    expect(() => parseCsv('titulo,slug\nmal"formato,abc')).toThrow('inesperada');
  });
});