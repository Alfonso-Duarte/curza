// Registro mínimo. `debug` solo escribe en desarrollo cuando DEBUG=true (historia H2.2).
// En producción (NODE_ENV=production) nunca se emite ningún mensaje de depuración.

function isDebugEnabled(): boolean {
  return process.env.NODE_ENV !== 'production' && process.env.DEBUG === 'true';
}

function stamp(): string {
  return new Date().toISOString();
}

export const logger = {
  info(message: string): void {
    console.log(`${stamp()} INFO  ${message}`);
  },
  error(message: string, error?: unknown): void {
    console.error(`${stamp()} ERROR ${message}`, error ?? '');
  },
  debug(message: string): void {
    if (isDebugEnabled()) console.log(`${stamp()} DEBUG ${message}`);
  },
};