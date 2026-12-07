import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const domains = ['paths', 'courses', 'prerequisites', 'enrollments', 'completions', 'users'];

function listTsFiles(dir: string): string[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) return listTsFiles(fullPath);
        return entry.name.endsWith('.ts') ? [fullPath] : [];
    });
}

describe('Contrato TypeScript estricto (H2.4)', () => {
    it('prohíbe el uso explícito de any en src/', () => {
        const files = listTsFiles(path.resolve('src'));
        const anyPattern = /:\s*any\b|\bas\s+any\b|<any>/;
        for (const file of files) {
            const content = readFileSync(file, 'utf8');
            expect(content, `Se encontró 'any' en ${file}`).not.toMatch(anyPattern);
        }
    });

    it('comparte *.model.ts entre rutas del servidor y cliente API en cada dominio', () => {
        for (const domain of domains) {
            const domainDir = path.resolve('src', domain);
            const files = readdirSync(domainDir);
            const modelFile = files.find((f) => f.endsWith('.model.ts'));
            const routesFile = files.find((f) => f.endsWith('.routes.ts'));
            const apiFile = files.find((f) => f.endsWith('.api.ts'));

            expect(modelFile).toBeDefined();
            const modelStem = modelFile!.replace('.ts', '');
            expect(readFileSync(path.join(domainDir, routesFile!), 'utf8')).toContain(modelStem);
            expect(readFileSync(path.join(domainDir, apiFile!), 'utf8')).toContain(modelStem);
        }
    });
});