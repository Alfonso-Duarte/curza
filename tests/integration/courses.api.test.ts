import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../src/app/create-app.ts';
import { createPool } from '../../src/shared/db.ts';

try {
    process.loadEnvFile('.env');
} catch {
    // En CI no hay .env.
}

const pool = createPool(process.env.TEST_DATABASE_URL!);
const app = createApp({ pool });

const sampleCourse = {
    titulo: 'Estructuras de Datos y Grafos',
    slug: 'estructuras-datos-grafos',
    categoria: 'Algoritmos',
    nivel: 'Intermedio' as const,
    descripcion: 'Implementación práctica de grafos dirigidos acíclicos y ordenamiento topológico.',
    duracionMin: 120,
};

beforeEach(async () => {
    await pool.query('TRUNCATE courses RESTART IDENTITY CASCADE');
});

afterAll(async () => {
    await pool.end();
});

describe('API /api/courses', () => {
    it('crea un curso, lo lista y permite consultarlo por ID', async () => {
        const created = await request(app).post('/api/courses').send(sampleCourse);
        expect(created.status).toBe(201);
        expect(created.body).toMatchObject({
            id: 1,
            titulo: sampleCourse.titulo,
            slug: sampleCourse.slug,
            categoria: sampleCourse.categoria,
            nivel: 'Intermedio',
            duracionMin: 120,
        });

        const list = await request(app).get('/api/courses');
        expect(list.status).toBe(200);
        expect(list.body).toHaveLength(1);

        const byId = await request(app).get('/api/courses/1');
        expect(byId.status).toBe(200);
        expect(byId.body.slug).toBe(sampleCourse.slug);
    });

    it('filtra cursos por categoría, nivel y búsqueda textual', async () => {
        await request(app).post('/api/courses').send(sampleCourse);
        await request(app).post('/api/courses').send({
            titulo: 'PostgreSQL Avanzado',
            slug: 'postgresql-avanzado',
            categoria: 'Bases de Datos',
            nivel: 'Avanzado',
            descripcion: 'Índices, transacciones y optimización de consultas.',
            duracionMin: 150,
        });

        const byCategory = await request(app).get('/api/courses').query({ categoria: 'Bases de Datos' });
        expect(byCategory.status).toBe(200);
        expect(byCategory.body).toHaveLength(1);
        expect(byCategory.body[0].slug).toBe('postgresql-avanzado');

        const bySearch = await request(app).get('/api/courses').query({ q: 'topológico' });
        expect(bySearch.status).toBe(200);
        expect(bySearch.body).toHaveLength(1);
        expect(bySearch.body[0].slug).toBe('estructuras-datos-grafos');
    });

    it('rechaza datos inválidos con 400 y slugs duplicados con 409', async () => {
        const invalid = await request(app)
            .post('/api/courses')
            .send({ ...sampleCourse, titulo: '   ', duracionMin: -10 });
        expect(invalid.status).toBe(400);
        expect(invalid.body.error).toBe('Datos no válidos');

        await request(app).post('/api/courses').send(sampleCourse);
        const duplicate = await request(app).post('/api/courses').send(sampleCourse);
        expect(duplicate.status).toBe(409);
        expect(duplicate.body.error).toBe('Ya existe un curso con ese slug');
    });

    it('edita un curso existente y responde 404 si el ID no existe', async () => {
        await request(app).post('/api/courses').send(sampleCourse);

        const updated = await request(app)
            .put('/api/courses/1')
            .send({ ...sampleCourse, titulo: 'Grafos y DAG en Producción', nivel: 'Avanzado' });
        expect(updated.status).toBe(200);
        expect(updated.body).toMatchObject({
            titulo: 'Grafos y DAG en Producción',
            nivel: 'Avanzado',
        });

        const missing = await request(app).put('/api/courses/999').send(sampleCourse);
        expect(missing.status).toBe(404);
    });

    it('elimina un curso y luego responde 404 al consultarlo', async () => {
        await request(app).post('/api/courses').send(sampleCourse);

        const deleted = await request(app).delete('/api/courses/1');
        expect(deleted.status).toBe(204);

        const afterDelete = await request(app).get('/api/courses/1');
        expect(afterDelete.status).toBe(404);
    });

    it('previene inyección SQL tanto al crear como al filtrar cursos', async () => {
        const payload = "Curso'); DROP TABLE courses; --";
        const created = await request(app)
            .post('/api/courses')
            .send({ ...sampleCourse, titulo: payload, slug: 'sql-injection-test' });
        expect(created.status).toBe(201);
        expect(created.body.titulo).toBe(payload);

        const search = await request(app).get('/api/courses').query({ q: "' OR 1=1; --" });
        expect(search.status).toBe(200);
        expect(search.body).toHaveLength(0);
        expect((await request(app).get('/api/courses')).body).toHaveLength(1);
    });
});