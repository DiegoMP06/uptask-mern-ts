# Frontend - Uptask Web App

Cliente web de Uptask para gestionar proyectos, tareas, equipos y notas desde una SPA en React.

## Stack
- React 19 + TypeScript
- Vite 8
- React Router 7
- TanStack React Query 5
- Tailwind CSS 4 + Headless UI

## Scripts
- `pnpm dev`: inicia servidor de desarrollo
- `pnpm build`: compila TypeScript y genera build de produccion
- `pnpm lint`: ejecuta ESLint
- `pnpm preview`: previsualiza build local

## Variable de entorno
Definida en `frontend/.env.example`:
- `VITE_API_URL`: URL base del backend (ej. `http://localhost:4000`)

## Arquitectura de interfaz
- `src/router`: rutas publicas y privadas por layout.
- `src/layouts`: estructuras principales (`AppLayout`, `AuthLayout`, `ProfileLayout`).
- `src/views`: pantallas por modulo (auth, dashboard, projects, profile).
- `src/components`: bloques reutilizables (formularios, modales, tarjetas, paneles).
- `src/api`: capa de servicios por dominio (`AuthAPI`, `ProjectAPI`, `TaskAPI`, etc.).
- `src/lib/api.ts`: cliente HTTP base con token, timeout y manejo de `ApiError`.

## Flujo funcional
1. El usuario navega por rutas en `src/router/index.tsx`.
2. Cada vista consume hooks/servicios de `src/api`.
3. React Query gestiona cache, estados de carga y revalidacion.
4. El token `AUTH_TOKEN` en `localStorage` se adjunta automaticamente a cada request autenticado.

## Modulos funcionales UI
- **Autenticacion:** registro, login, confirmacion, recuperacion de contrasena.
- **Dashboard:** listado de proyectos accesibles al usuario.
- **Proyectos:** crear, editar, detalle y administracion.
- **Tareas:** CRUD, cambio de estado y detalle por proyecto.
- **Equipo:** busqueda y gestion de miembros por proyecto.
- **Perfil:** actualizacion de datos y cambio de contrasena.

## Ejecucion local
1. `pnpm install`
2. Crear `frontend/.env.local` desde `frontend/.env.example`
3. `pnpm dev`

Aplicacion disponible por defecto en `http://localhost:5173`.
