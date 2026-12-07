# Arquitectura · Screaming architecture (Curza)

Este proyecto usa **screaming architecture** (arquitectura que grita): al abrir `src/` se entiende
**de qué trata Curza**, no con qué tecnología está construido. Cada carpeta de primer nivel es una
**funcionalidad del dominio**, y contiene todo lo suyo: modelo de datos, consultas SQL parametrizadas,
rutas HTTP, cliente API y vista.

## Estructura de `src/`

```text
src/
├── paths/          # Rutas de aprendizaje temáticas (modelo, SQL, API y vista)
├── courses/        # Catálogo y administración de cursos
├── prerequisites/  # Grafo dirigido acíclico (DAG) de prerrequisitos y orden topológico
├── enrollments/    # Inscripciones de estudiantes y progreso por ruta
├── completions/    # Registro de cursos aprobados y desbloqueo de nodos dependientes
├── users/          # Gestión de usuarios y roles (estudiante / administrador)
├── app/            # Ensamblaje de Express (create-app.ts), servidor HTTP y entrada web
└── shared/         # Infraestructura transversal (PostgreSQL, logger, config, algoritmos y estructuras)
```

## Convención interna por funcionalidad

Cada carpeta de dominio agrupa sus archivos por responsabilidad vertical sin crear carpetas globales
de capas técnicas (`controllers/`, `models/`, `services/`):

| Archivo | Responsabilidad |
| :--- | :--- |
| `<entidad>.model.ts` | Esquemas de validación Zod e interfaces TypeScript compartidas entre servidor y cliente. |
| `<entidad>.repository.ts` | Única capa con acceso a PostgreSQL mediante SQL escrito a mano y parametrizado (`$1, $2...`). |
| `<entidad>.routes.ts` | Endpoints REST en Express con validación de entrada y manejo de códigos HTTP. |
| `<entidad>.api.ts` | Cliente HTTP tipado consumido desde el navegador. |
| `<entidad>.view.ts` | Renderizado e interacción en el DOM sin frameworks externos. |

## Reglas de dependencia (verificadas por `tests/unit/architecture.test.ts`)

1. **Prohibición de capas técnicas en raíz de `src/`:** No existen carpetas llamadas `controllers`, `models`, `services`, `routes` o `views`.
2. **Aislamiento de `src/shared`:** Ningún archivo en `src/shared` importa código de las funcionalidades ni de `src/app`.
3. **Independencia respecto a `src/app`:** Las funcionalidades nunca importan desde `src/app`; es `src/app` quien las importa y conecta.
4. **Contrato obligatorio:** Toda carpeta de funcionalidad define al menos un archivo `*.model.ts`.

