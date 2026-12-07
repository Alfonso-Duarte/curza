import { afterEach, describe, expect, it, vi } from 'vitest';
import { logger } from '../../src/shared/logger.ts';

describe('logger y modo DEBUG por entorno (H2.2)', () => {
    const originalEnv = { ...process.env };

    afterEach(() => {
        process.env = { ...originalEnv };
        vi.restoreAllMocks();
    });

    it('registra mensajes DEBUG en desarrollo cuando DEBUG=true', () => {
        process.env.NODE_ENV = 'development';
        process.env.DEBUG = 'true';
        const spy = vi.spyOn(console, 'log').mockImplementation(() => { });

        logger.debug('Traza de prueba');

        expect(spy).toHaveBeenCalledOnce();
        expect(spy.mock.calls[0]?.[0]).toContain('DEBUG Traza de prueba');
    });

    it('no registra mensajes DEBUG cuando DEBUG no está activo', () => {
        process.env.NODE_ENV = 'development';
        delete process.env.DEBUG;
        const spy = vi.spyOn(console, 'log').mockImplementation(() => { });

        logger.debug('No debe mostrarse');

        expect(spy).not.toHaveBeenCalled();
    });

    it('bloquea cualquier log DEBUG en producción aunque DEBUG=true', () => {
        process.env.NODE_ENV = 'production';
        process.env.DEBUG = 'true';
        const spy = vi.spyOn(console, 'log').mockImplementation(() => { });

        logger.debug('Secreto interno');

        expect(spy).not.toHaveBeenCalled();
    });
});