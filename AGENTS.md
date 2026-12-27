# AGENTS.md

Guía para agentes que trabajen en este repositorio. Todo el proyecto (código, comentarios, docs
y textos del sitio) está en **español**.

## Reglas comunes

Las reglas que valen para todos los repos viven en el repo `dotfiles`, en su `AGENTS.md`. Este
archivo solo agrega lo específico del proyecto; si algo choca, manda el de este repo.

## Qué es

Sitio del Colegio de Geógrafas y Geógrafos de Chile A.G. Es una propuesta para la directiva: el
sitio que hoy está en línea es el Weebly anterior, así que nada de lo que hay acá está publicado
todavía como oficial.

**La regla de arquitectura que no se rompe:** los `.html` de la raíz son generados. No se editan
a mano, nunca. Se edita la plantilla en `templates/` y se corre `npm run build`. Plantilla y
`.html` generado se commitean juntos, en el mismo commit: el host sirve los `.html`, no entiende
Mustache.

## Estructura

| Carpeta | Contenido |
|---|---|
| `templates/pages/` | una plantilla Mustache por página |
| `templates/partials/` | nav, footers, head compartido, config de Supabase, guard de sesión |
| `*.html` (raíz) | salida del build, versionada, nunca editada a mano |
| `api/` | `crear-preferencia.js`, función serverless de MercadoPago (necesita host con funciones) |
| `supabase/` | `schema.sql`: tablas, vista `directorio_publico` y políticas RLS |
| `scripts/` | `migrar-socios.js`, carga socios desde un CSV usando el `service_role key` |
| `docs/` | material de trabajo gremial, no es parte del sitio |
| `assets/` | imágenes |

## Comandos

```sh
npm install     # solo la primera vez
npm run build   # regenera todos los .html de la raíz
npm start       # dev-server.js en http://localhost:3000, emula la función de pago
```

## Convenciones de código

- HTML con CSS en línea y JavaScript vanilla. No se agregan frameworks, bundlers, TypeScript ni
  linters sin pedirlo: el sitio tiene que poder servirse como archivos estáticos.
- Los estilos compartidos y las variables CSS viven en `templates/partials/head-shared.mustache`.
  Lo propio de una página va en un `<style>` dentro de su plantilla.
- Una sola dependencia de build (`mustache`). Las librerías del navegador (`qrcode`,
  `@supabase/supabase-js`) entran por CDN, no por `node_modules`.
- Comillas rectas en todo texto en español, nunca angulares.

## Datos sensibles a cambios

- **No se inventan datos institucionales.** Lo confirmado viene de dos documentos internos del
  Colegio (la Política al 2050 y la Primera Asamblea Ordinaria, ambas de junio de 2026). Todo lo
  demás va marcado como pendiente o `[VERIFICAR]`, y el README lleva la lista de lo que falta.
- **Nunca se publica un RUT ni un correo personal.** El directorio consulta la vista
  `directorio_publico`, que expone solo número de colegiado, nombre, capítulo y estado. El único
  correo que aparece en el sitio es el institucional.
- El `anon key` de Supabase no es un secreto y está en la plantilla a propósito: la protección
  real son las políticas RLS de `supabase/schema.sql`. El `service_role key` y el
  `MP_ACCESS_TOKEN` sí lo son y viven solo en un `.env` local, hecho a partir de `.env.example`.
- El Colegio es asociación gremial del DL 2.757, con afiliación voluntaria (DL 3.621). No puede
  obligar a colegiarse, fijar aranceles obligatorios ni sancionar éticamente a quien no es socio:
  ningún texto del sitio debe dar a entender lo contrario.

## Flujo de trabajo

- Lo común (rama antes de tocar, commits, push, PR, CHANGELOG y versión) está en
  `dotfiles/AGENTS.md`; no se repite acá.
- Todo cambio en una plantilla incluye en el mismo commit el `.html` regenerado. Un PR que toca
  `templates/` y no toca el `.html` correspondiente está incompleto.
