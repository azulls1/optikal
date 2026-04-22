# Optikal

Aplicacion web para gestion de una optica profesional. Sitio publico + panel administrativo.

## Tech Stack

- **Frontend**: Angular 19 (standalone components, lazy loading)
- **Estilos**: Tailwind CSS v4 + Forest Design System
- **Backend/DB**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth con guards de ruta
- **Deploy**: Docker Swarm + Traefik (SSL automatico)

## Estructura

```
src/app/
├── components/    → navbar, footer, chatbot
├── guards/        → auth.guard, no-auth.guard
├── pages/         → home, servicios, marcas, faq, contacto
│   └── panel/     → login, administrativo, clientes, inventario, costos, ajustes
└── services/      → supabase, auth, seo, storage
```

## Paginas Publicas

- **Home** — Landing con stats, servicios y testimonios
- **Servicios** — Examenes de vista, lentes graduados, contacto, reparaciones
- **Marcas** — Ray-Ban, Oakley, Prada, Gucci, Versace, Tom Ford
- **FAQ** — Preguntas frecuentes
- **Contacto** — Formulario publico

## Panel Administrativo

- **Clientes** — CRUD, busqueda, exportacion CSV/JSON
- **Inventario** — Productos con SKU, stock, margenes, alertas
- **Costos** — Configuracion de margenes, descuentos e impuestos
- **Ajustes** — Backup y exportacion de base de datos

## Base de Datos

Nomenclatura: `iagentek_optikal_<tabla>`

| Tabla | Descripcion |
|-------|-------------|
| `iagentek_optikal_clientes` | Pacientes/clientes |
| `iagentek_optikal_productos` | Inventario de productos |
| `iagentek_optikal_costos_config` | Configuracion de precios (singleton) |
| `iagentek_optikal_contacto` | Mensajes del formulario publico |

## Setup Local

```bash
npm install
ng serve
```

La app corre en `http://localhost:4200`

## Environments

Crear los archivos de entorno (no incluidos en el repo por seguridad):

```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  supabaseUrl: 'https://tu-supabase-url',
  supabaseAnonKey: 'tu-anon-key'
};
```

```typescript
// src/environments/environment.prod.ts
export const environment = {
  production: true,
  supabaseUrl: 'https://tu-supabase-url',
  supabaseAnonKey: 'tu-anon-key'
};
```

## Migracion SQL

El archivo `supabase-migration.sql` contiene el esquema completo: tablas, triggers, RLS y datos por defecto.

## Deploy

Se despliega en Docker Swarm con Traefik como reverse proxy y certificados SSL automaticos via Let's Encrypt.
