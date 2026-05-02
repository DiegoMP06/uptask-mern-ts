# Backend - Uptask API

API REST para autenticacion, proyectos, tareas, equipos y notas.

## Stack
- Node.js + Express + TypeScript
- MongoDB + Mongoose
- JWT para autenticacion
- express-validator para validaciones
- Nodemailer para correo transaccional

## Scripts
- `pnpm dev`: servidor de desarrollo con `nodemon` + `tsx`
- `pnpm dev:api`: modo dev permitiendo origen undefined (util en pruebas API)
- `pnpm build`: compila TypeScript a `dist/`
- `pnpm start`: ejecuta compilado (`dist/index.js`)

## Variables de entorno
Definidas en `backend/.env.example`:
- `DB_URL`
- `PORT`
- `FRONTEND_URL`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `JWT_SECRET`
- `NODE_ENV`

## Endpoints principales

### Auth (`/api/auth`)
- `POST /create-account`
- `POST /confirm-account`
- `POST /login`
- `POST /request-code`
- `POST /forgot-password`
- `POST /validate-token`
- `POST /update-password/:token`
- `GET /user`
- `PUT /profile`
- `POST /update-password`
- `POST /check-password`

### Proyectos y derivados (`/api/projects`)
- CRUD de proyectos
- CRUD de tareas por proyecto
- Cambio de estado de tarea
- Gestion de miembros de equipo
- CRUD de notas por tarea

## Reglas de negocio clave
- Todas las rutas de proyectos requieren JWT valido.
- Solo manager del proyecto puede editar/eliminar proyecto y administrar equipo.
- Solo manager puede crear/editar/eliminar tareas.
- Miembros autorizados pueden consultar proyecto/tareas y gestionar notas segun reglas.
- Solo autor de una nota puede eliminarla.

## Modelo de datos
- `User`: cuenta, perfil y estado de confirmacion.
- `Project`: metadata, manager, miembros y tareas.
- `Task`: nombre, descripcion, estado, historial de estado y notas.
- `Note`: comentario por tarea con autor.
- `Token`: token temporal para confirmacion/reset con expiracion TTL.

## Ejecucion local
1. `pnpm install`
2. Crear `backend/.env` desde `backend/.env.example`
3. `pnpm dev`

Servidor por defecto en `http://localhost:4000`.
