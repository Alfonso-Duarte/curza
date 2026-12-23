import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { openOperationLog } from '../../src/shared/operation-log.ts';

const tempDirs: string[] = [];

async function createTempDir(): Promise<string> {
  const dir = await mkdtemp(join(tmpdir(), 'curza-log-'));
  tempDirs.push(dir);
  return dir;
}

afterEach(async () => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir) await rm(dir, { recursive: true, force: true });
  }
});

describe('operationLog (H5.2)', () => {
  it('crea carpetas faltantes y agrega líneas JSONL sin sobrescribir al reabrir', async () => {
    const dir = await createTempDir();
    const logPath = join(dir, 'nested', 'operaciones.log');

    const first = await openOperationLog(logPath);
    await first.write({ action: 'create', entity: 'course', id: 1 });
    await first.close();

    const second = await openOperationLog(logPath);
    await second.write({ action: 'update', entity: 'course', id: 1 });
    await second.close();

    const raw = await readFile(logPath, 'utf8');
    const entries = raw
      .trim()
      .split('\n')
      .map((line) => JSON.parse(line) as { at: string; action: string; entity: string; id?: number });

    expect(entries).toHaveLength(2);
    expect(entries[0]).toMatchObject({ action: 'create', entity: 'course', id: 1 });
    expect(entries[1]).toMatchObject({ action: 'update', entity: 'course', id: 1 });
    expect(Number.isNaN(Date.parse(entries[0]?.at ?? ''))).toBe(false);
  });

  it('tolera doble close y rechaza write después de cerrar', async () => {
    const dir = await createTempDir();
    const log = await openOperationLog(join(dir, 'operaciones.log'));

    await log.close();
    await expect(log.close()).resolves.toBeUndefined();
    await expect(log.write({ action: 'delete', entity: 'task', id: 9 })).rejects.toThrow();
  });
});