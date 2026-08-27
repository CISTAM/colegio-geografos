-- Portal de Socios: esquema y políticas de Row Level Security (RLS).
-- Correr una sola vez en Supabase → SQL Editor, en un proyecto nuevo.
--
-- IMPORTANTE sobre privacidad: privacidad.html promete que el Registro
-- Nacional público (y ahora el Directorio de Socios) solo muestra número de
-- colegiado, nombre, capítulo regional y estado — nunca el RUT, correo,
-- universidad ni grado académico. Por eso la tabla completa `socios` solo es
-- legible por su propio dueño, y existe una vista separada
-- `directorio_publico` con únicamente esas 4 columnas para todos los socios.

-- 1. Tabla privada de socios — fuente de verdad; RUT y correo nunca salen de aquí.
--
-- `id` es propio de esta tabla (NO es el id de auth.users): muchos socios
-- históricos todavía no tienen correo ni cuenta de acceso, así que la fila en
-- `socios` tiene que poder existir sin una cuenta. `user_id` se completa
-- recién cuando esa persona tiene login (queda null hasta entonces).
--
-- `numero_socio_legal` es el correlativo histórico (101, 102, ...) que exige
-- la normativa del Colegio — nunca se reemplaza ni se reutiliza.
-- `numero_colegiado` es el identificador del portal/QR, con el formato
-- CGG-<SIGLA_UNIVERSIDAD>-<AÑO_TITULO>-<NUMERO_SOCIO_LEGAL>
-- (ej: CGG-UCH-1979-101), calculado por scripts/migrar-socios.js.
create table public.socios (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users(id) on delete set null,
  numero_socio_legal integer not null unique,
  numero_colegiado text not null unique,
  nombre text not null,
  rut text,
  correo text,
  universidad text,
  grado_academico text,
  anio_titulacion int,
  capitulo_regional text,
  estado text not null default 'activo' check (estado in ('activo','inactivo','suspendido')),
  fecha_incorporacion date default current_date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.socios is
  'Registro completo de socios. Cada socio solo puede leer su propia fila (ver policy socios_select_own), vía user_id — que puede ser null si todavía no tiene cuenta de acceso. Nunca exponer rut/correo/universidad/grado_academico/numero_socio_legal fuera de esta tabla.';

alter table public.socios enable row level security;

create policy "socios_select_own"
  on public.socios for select
  to authenticated
  using (auth.uid() = user_id);

-- Sin policies de insert/update/delete para 'authenticated': en v1 toda
-- escritura pasa por el Table Editor de Supabase (login de la directiva) o el
-- script scripts/migrar-socios.js (usa el service_role key, que ignora RLS).

-- 2. Vista pública de columnas seguras — Directorio de Socios y futuro
--    Registro Nacional público (registro.html).
create view public.directorio_publico as
  select numero_colegiado, nombre, capitulo_regional, estado
  from public.socios;

grant select on public.directorio_publico to anon, authenticated;

-- IMPORTANTE — cómo funciona esta vista y qué no tocar:
-- Debe crearse tal cual desde el SQL Editor, donde el dueño queda como el rol
-- "postgres" (que en Supabase tiene bypass de RLS). Por default una vista
-- corre con los permisos de su DUEÑO, no de quien consulta — por eso esta
-- vista sí puede devolver las filas de TODOS los socios aunque la tabla base
-- solo deje ver la propia fila a cada uno.
--
-- NO agregar `security_invoker = true` a esta vista: si se activa, la vista
-- empieza a aplicar la RLS de quien consulta y cada socio volvería a ver solo
-- su propia fila (el directorio se rompe). No hay riesgo de fuga de
-- rut/correo en ningún caso, porque esas columnas ni siquiera existen en esta
-- vista — pero sí se rompe la funcionalidad.
--
-- Verificar después de crearla: Database → Views → directorio_publico →
-- "Security Invoker" debe estar OFF. Prueba funcional: logueado como socio A,
-- `sb.from('directorio_publico').select('*')` debe traer filas de OTROS
-- socios, no solo la de A.

-- 3. Ofertas laborales — lectura para socios logueados. Alta/edición vía
--    Table Editor por la directiva en v1 (sin panel de administración propio).
--    `contacto` puede ser un correo (mailto:...), un link de postulación, o
--    ambos separados por coma — se muestra tal cual como link en la página.
create table public.ofertas_laborales (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  empresa text,
  ubicacion text,
  descripcion text,
  contacto text,
  publicado_en timestamptz not null default now(),
  activo boolean not null default true
);

alter table public.ofertas_laborales enable row level security;

create policy "ofertas_select_authenticated"
  on public.ofertas_laborales for select
  to authenticated
  using (activo = true);

-- 4. Beneficios — mismo patrón que ofertas laborales.
create table public.beneficios (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  descripcion text,
  categoria text,
  link text,
  activo boolean not null default true,
  orden int default 0
);

alter table public.beneficios enable row level security;

create policy "beneficios_select_authenticated"
  on public.beneficios for select
  to authenticated
  using (activo = true);
