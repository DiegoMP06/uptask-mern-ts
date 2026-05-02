# Uptask - Definicion Estrategica y Tecnica

## 1. Definicion Estrategica (El Que y Para que)

### Resumen Ejecutivo
Uptask es una plataforma web de gestion de proyectos y tareas colaborativas, dirigida a equipos pequenos y medianos que necesitan coordinar trabajo, seguimiento de avance y comunicacion por contexto de tarea.

### Propuesta de Valor
Centraliza en una sola aplicacion el ciclo completo de trabajo (autenticacion, proyectos, tareas, estado, equipo y notas), con permisos por rol (manager/equipo) y trazabilidad de cambios en tiempo real de negocio.

### Objetivos del Proyecto
- Permitir registro, confirmacion de cuenta y recuperacion de acceso por correo.
- Crear y administrar proyectos con cliente, descripcion y miembros.
- Desglosar proyectos en tareas con estados controlados.
- Gestionar equipos por proyecto (buscar, agregar y remover integrantes).
- Registrar notas por tarea para mantener contexto y decisiones.
- Mantener seguridad por JWT, validaciones de entrada y autorizacion por recurso.

## 2. Arquitectura y Stack Tecnologico (El Como)

### Justificacion del Stack
- **Node.js + Express + TypeScript (Backend):** API REST rapida de construir, tipada y con ecosistema robusto para middleware, seguridad y validacion.
- **MongoDB + Mongoose:** modelado flexible para entidades de negocio conectadas (proyecto-tarea-nota-equipo) con relaciones por referencias y hooks de limpieza.
- **React + Vite + TypeScript (Frontend):** experiencia SPA moderna, compilacion rapida, tipado fuerte y buena mantenibilidad.
- **TanStack Query:** manejo eficiente de estado remoto (cache, refetch, loading/error) sin sobrecargar estado global manual.
- **Tailwind CSS + Headless UI:** interfaz consistente, productiva y con componentes accesibles.

### Ficha Tecnica
- **Monorepo:** `backend/` y `frontend/`
- **Runtime backend:** Node.js (recomendado LTS 20+)
- **Lenguajes:** TypeScript, JavaScript, CSS
- **Backend:** Express `^5.2.1`, Mongoose `^9.6.0`, express-validator `^7.3.2`, jsonwebtoken `^9.0.3`, Nodemailer `^8.0.7`, Pino `^10.3.1`
- **Frontend:** React `^19.2.5`, React Router `^7.14.2`, TanStack React Query `^5.100.7`, Vite `^8.0.10`, Tailwind CSS `^4.2.4`
- **Package manager:** pnpm (`backend` y `frontend` tienen `pnpm-lock.yaml`)
- **Calidad:** ESLint 10 + Prettier (backend)

### Modelo de Estado y Flujo
- **Estado remoto:** TanStack Query consume API REST y cachea por `queryKey`.
- **Estado de sesion:** token JWT en `localStorage` (`AUTH_TOKEN`) y envio en header `Authorization`.
- **Estado local UI:** formularios y modales en componentes React.
- **Persistencia server:** MongoDB (colecciones `users`, `projects`, `tasks`, `notes`, `tokens`).

## 3. Alcance Funcional (Las Capacidades)

### Modulos del Sistema
- **Autenticacion y Perfil**
- **Proyectos**
- **Tareas**
- **Equipo**
- **Notas**

### Funcionalidades Detalladas
- **Autenticacion y Perfil:** crear cuenta, confirmar cuenta, login, solicitar codigo, recuperar contrasena, actualizar perfil, cambiar contrasena, validar contrasena actual.
- **Proyectos:** listar proyectos del usuario, crear, consultar detalle, editar y eliminar.
- **Tareas:** crear por proyecto, listar por proyecto, ver detalle, editar, eliminar y cambiar estado.
- **Equipo:** buscar usuario por email, listar miembros del proyecto, agregar miembro y remover miembro.
- **Notas:** crear nota en tarea, listar notas por tarea y eliminar nota propia.

### Logica de Negocio
- Solo usuarios autenticados acceden a rutas de proyectos.
- Solo manager del proyecto puede editar/eliminar proyecto y gestionar miembros.
- Solo manager puede crear/editar/eliminar tareas.
- Manager y miembros pueden consultar proyecto/tareas si tienen autorizacion.
- Estado de tarea restringido a: `pending`, `on_hold`, `in_progress`, `under_review`, `completed`.
- Token de confirmacion/reset de 6 digitos, almacenado en MongoDB con expiracion TTL de 30 minutos.
- Eliminacion en cascada por hooks:
  - borrar proyecto -> borra tareas y notas relacionadas.
  - borrar tarea -> borra notas relacionadas.

## 4. Persistencia y Diseno de Datos (La Estructura)

### Modelo de Entidad-Relacion
- **User** 1..N **Project** (como `manager`)
- **Project** N..N **User** (como `team_members`)
- **Project** 1..N **Task**
- **Task** 1..N **Note**
- **User** 1..N **Note** (campo `createdBy`)
- **User** 1..N **Token** (confirmacion/reset)

### Diccionario de Datos
- **User:** `_id`, `name`, `email` (unico), `password` (hash), `confirmed`, `createdAt`, `updatedAt`.
- **Project:** `_id`, `project_name`, `client_name`, `description`, `manager` (ref User), `team_members[]` (ref User), `tasks[]` (ref Task), timestamps.
- **Task:** `_id`, `name`, `description`, `status` (enum), `project` (ref Project), `completedBy[]` (`user`, `status`), `notes[]` (ref Note), timestamps.
- **Note:** `_id`, `content`, `createdBy` (ref User), `task` (ref Task), timestamps.
- **Token:** `_id`, `token` (unico), `user` (ref User), `expiresAt` (TTL 30m).

### Flujo de Datos (Data Flow)
1. Usuario interactua en React (formulario o accion de UI).
2. Capa API frontend (`src/lib/api.ts`) adjunta token y envia request REST.
3. Express recibe, valida (`express-validator`) y autentica (`JWT`).
4. Controller aplica reglas de negocio y persiste en MongoDB via Mongoose.
5. API responde JSON; React Query actualiza cache y sincroniza la vista.

## 5. Infraestructura y Operaciones (El Entorno)

### Servicios Externos
- **MongoDB Atlas** (o MongoDB compatible) para persistencia.
- **SMTP (Mailtrap u otro proveedor SMTP)** para envio de correos de confirmacion y recuperacion.

### Estrategia de Deployment
- **Backend recomendado:** Render, Railway, Fly.io o VPS Node, con variables de entorno y acceso saliente a MongoDB/SMTP.
- **Frontend recomendado:** Vercel, Netlify o Cloudflare Pages.
- **Runtime recomendado:** Node.js LTS 20+ y pnpm 10+.
- **CORS:** configurar `FRONTEND_URL` al dominio real del cliente.

## 6. Guia de Implementacion (La Reproducibilidad)

### Prerrequisitos
- Node.js 20+
- pnpm 10+
- Cuenta de MongoDB Atlas (o instancia MongoDB)
- Credenciales SMTP

### Proceso de Instalacion
1. Clonar repositorio.
2. Instalar dependencias:
   - `cd backend && pnpm install`
   - `cd ../frontend && pnpm install`
3. Crear variables de entorno desde ejemplos:
   - `backend/.env` desde `backend/.env.example`
   - `frontend/.env.local` desde `frontend/.env.example`
4. Ejecutar en desarrollo:
   - backend: `pnpm dev`
   - frontend: `pnpm dev`

### Configuracion de Entorno
- **Backend** (`backend/.env`):
  - `DB_URL`: cadena de conexion MongoDB.
  - `PORT`: puerto API (default recomendado `4000`).
  - `FRONTEND_URL`: URL del cliente para CORS y enlaces de correo.
  - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`: credenciales SMTP.
  - `JWT_SECRET`: secreto para firmar JWT.
  - `NODE_ENV`: `development` o `production`.
- **Frontend** (`frontend/.env.local`):
  - `VITE_API_URL`: URL base del backend (ej. `http://localhost:4000`).

### Inicializacion de Datos
- Actualmente no existen seeders formales en el repositorio.
- Datos iniciales se generan por flujo funcional (registro de usuarios y creacion de proyectos/tareas desde la UI o API).

## 7. Anatomia del Proyecto (La Organizacion)

### Estructura de Carpetas
```text
uptask/
|- backend/
|  |- src/
|  |  |- config/
|  |  |- controllers/
|  |  |- emails/
|  |  |- middleware/
|  |  |- models/
|  |  |- routes/
|  |  |- types/
|  |  \- utils/
|  |- .env.example
|  |- package.json
|  \- tsconfig.json
|- frontend/
|  |- src/
|  |  |- api/
|  |  |- components/
|  |  |- hooks/
|  |  |- layouts/
|  |  |- lib/
|  |  |- router/
|  |  |- views/
|  |  \- types/
|  |- public/
|  |- .env.example
|  |- package.json
|  \- vite.config.ts
\- README.md
```

## 8. Analisis Post-Desarrollo (El Conocimiento)

### Conceptos Tecnicos Implementados
- API REST modular por recursos y middlewares.
- Autenticacion stateless con JWT.
- Validacion declarativa de entradas con `express-validator`.
- Modelado de relaciones y hooks de ciclo de vida con Mongoose.
- Estado remoto con React Query y cliente HTTP reutilizable.
- Tipado fuerte end-to-end en TypeScript.

### Retos y Soluciones
- **Control de permisos por recurso:** se resolvio con middlewares `hasAuthorization` e `isManagerProject` por ruta.
- **Integridad al eliminar datos relacionados:** se resolvio con hooks `pre('deleteOne')` para cascadas de tareas/notas.
- **Flujo de confirmacion y recuperacion de cuenta:** se resolvio con entidad `Token` TTL + envio SMTP.
- **Consistencia en errores de API:** se centralizo respuesta JSON y cliente `ApiError` en frontend.

## Documentacion por modulo
- Backend: `backend/README.md`
- Frontend: `frontend/README.md`

## Licencia
ISC
