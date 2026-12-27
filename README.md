# Colegio de Geógrafas y Geógrafos de Chile: sitio oficial

Sitio oficial del Colegio de Geógrafas y Geógrafos de Chile A.G., que reemplaza al anterior en
[colegiodegeografasygeografosdechileag.weebly.com](https://colegiodegeografasygeografosdechileag.weebly.com/).

## Cómo está armado el sitio

Las páginas `.html` de la raíz (`index.html`, `institucion.html`, etc.) son el sitio que se
publica, pero **no se editan directamente**: se generan con [Mustache](https://mustache.github.io/)
a partir de plantillas en `templates/`, para no repetir el nav y el footer copiados y pegados
en cada página.

```
templates/
  partials/
    head-shared.mustache    ← fuentes, variables CSS, estilos de nav/mega-menú/etc.
    nav.mustache             ← la barra de navegación completa (igual en todas las páginas)
    footer-simple.mustache   ← footer de una línea (todas las páginas menos el home)
    footer-home.mustache     ← footer de 3 columnas (solo index.html)
    nav-script.mustache      ← script del botón hamburguesa
    supabase-config.mustache ← cliente de Supabase (URL + anon key), en páginas del Portal de Socios
    auth-guard.mustache      ← redirige al login si no hay sesión, en páginas protegidas
    socios-subnav.mustache   ← subnav + botón de cerrar sesión del Portal de Socios
  pages/
    index.mustache, institucion.mustache, regiones.mustache, publicidad.mustache,
    estudios.mustache, unete.mustache, registro.mustache, gracias.mustache,
    acerca-de.mustache, privacidad.mustache, socios-login.mustache,
    socios-recuperar.mustache, socios-actualizar-clave.mustache, socios.mustache,
    socios-directorio.mustache, socios-empleos.mustache, socios-beneficios.mustache
build.js   ← arma los .html finales
```

**Flujo de trabajo:** para cambiar el menú, el footer, o cualquier cosa compartida, se edita
el partial correspondiente una sola vez en `templates/partials/`. Para cambiar el contenido de
una página, se edita su archivo en `templates/pages/`. Después:

```bash
npm install     # solo la primera vez
npm run build   # regenera todos los .html en la raíz
```

Y se commitean tanto las plantillas como los `.html` generados: el host sirve los `.html`, no
entiende Mustache, así que el resultado del build tiene que quedar en el repo.

**Dónde se publica hoy:** en GitHub Pages, desde `main`, en
<https://dannlebeau.github.io/colegio-geografos/>, y el sitio es público. Cada push a `main` lo
vuelve a desplegar.

**El problema de publicarlo ahí:** GitHub Pages sirve archivos estáticos y nada más, así que no
corre `api/crear-preferencia.js`. En la página publicada, el botón "Pagar cuota de
incorporación" nunca va a funcionar: responde "No se pudo iniciar el pago. Intenta de nuevo en
unos segundos", que invita a reintentar algo que no puede funcionar nunca. Son dos cosas
sumadas: no hay servidor donde corra la función, y además `unete.html` la llama en
`/api/crear-preferencia`, una ruta desde la raíz del dominio, que bajo `/colegio-geografos/` ni
siquiera apunta dentro del proyecto.

Para que el pago funcione hay que publicar el sitio en un host con funciones serverless, que es
lo que asume el resto de este README (ver "Configuración del pago"). Mientras eso no se decida,
lo honesto es que el botón diga que el pago todavía no está habilitado, en vez de fallar como si
fuera un problema pasajero.

## Qué incluye cada página

- `index.html`: landing de una sola página (quiénes somos, beneficios, campo laboral,
  afiliación, contacto).
- `institucion.html`: historia, autoridades (Directorio), comisiones técnicas, Premio
  Nacional de Geografía, Premios y Distinciones, Consulta de Colegiados, Tribunal Ético
  Nacional, Documentos y Medios.
- `regiones.html`: mapa nacional de Capítulos Regionales, uno por región, con el esquema de
  subdominio propuesto (`arica.geografos.cl`, `atacama.geografos.cl`, etc.). Solo Valparaíso y
  Atacama están marcados como activos hoy; el resto queda como estructura a activar.
- `publicidad.html`: espacio de auspicio para consultoras y empresas del rubro geoespacial,
  como forma de financiamiento gremial. Sin precios ni medio de pago definidos todavía.
- `estudios.html`: oferta de pregrado (lista referencial de universidades), postgrado y
  diplomados (ambos marcados como contenido pendiente, sin datos verificados que publicar).
- `unete.html`: formulario de afiliación y pago de la cuota de incorporación ($20.000 CLP)
  vía MercadoPago. Con nombre, RUT, universidad y grado académico arma, al instante y en el
  navegador, una vista previa de credencial digital con código QR (ver más abajo).
- `registro.html`: Registro Nacional, busca una colegiatura por su número único (no por RUT).
  Hoy funciona con 3 registros de ejemplo, claramente marcados como ficticios.
- `gracias.html`: página de retorno tras el pago de la cuota de incorporación.
- `acerca-de.html`: la idea general detrás del Colegio.
- `privacidad.html`: política de privacidad de referencia.
- `socios-login.html`, `socios-recuperar.html`, `socios-actualizar-clave.html`, `socios.html`,
  `socios-directorio.html`, `socios-empleos.html`, `socios-beneficios.html`: Portal de Socios
  (login con correo y contraseña vía Supabase). Ver sección "Portal de Socios" más abajo.
- `api/crear-preferencia.js`: función serverless (Vercel) que crea la preferencia de pago en
  MercadoPago para la cuota de incorporación. El Access Token nunca se expone al navegador.

Sitio estático (HTML + CSS inline + JS vanilla), más un paso de build con Mustache y una
función serverless para el pago (mismo patrón de pago que `mercadoeficiente` y `new-essency`).

## Número de colegiado (no es el RUT)

Cada persona que se incorpora recibe un identificador único con formato `CGG-AAAA-####`
(año de incorporación más un correlativo), generado al aprobarse su ingreso, nunca su RUT.
Ese número es lo que después se puede verificar públicamente en `registro.html`, sin exponer
datos personales de nadie.

El alta sigue siendo manual (no hay generación ni verificación automática del número). Hoy el
flujo es:

1. La persona completa el formulario y paga la cuota en `unete.html` (esto sí es un pago real
   de MercadoPago, una vez que la directiva configure su token, ver abajo).
2. La directiva revisa manualmente el título profesional (esto no se puede automatizar del
   todo, alguien tiene que verificar el título).
3. La directiva asigna el número de colegiado, y crea manualmente su cuenta del Portal de
   Socios (ver sección "Portal de Socios" más abajo) y su fila en la tabla `socios` de Supabase.
4. Esa persona ya queda visible en el Directorio de Socios y en el Registro Nacional público
   (`registro.html`), y puede entrar al Portal de Socios con su correo y contraseña.

La base de datos real (Supabase) y el Portal de Socios ya están construidos (ver más abajo);
lo que falta es correr la configuración de Supabase y migrar a los socios actuales — ver
"Portal de Socios".

## Credencial digital con QR (vista previa)

En `unete.html`, mientras se completa el formulario (nombre, RUT, universidad, grado académico
o título), se arma en vivo una tarjeta tipo credencial con un código QR, usando la librería
[`qrcode`](https://github.com/soldair/node-qrcode) (vía CDN, MIT). Todo pasa en el navegador de
quien la completa:

- El RUT y el resto de los datos **no se envían a ningún servidor ni se guardan en ningún
  lado**: solo se usan para pintar la tarjeta en pantalla. Al pagar la cuota, a la API de
  MercadoPago solo viaja el nombre y el correo (ver `api/crear-preferencia.js`), nunca el RUT.
- El QR contiene los mismos datos visibles en la tarjeta (nombre, RUT, universidad, grado,
  estado "pendiente de validación"), no un link a un verificador en línea, porque ese
  verificador todavía no existe (depende del Registro Nacional real, ver arriba).
- El número de colegiado se muestra como "Pendiente de validación": esta vista previa no
  inventa un número, porque ese número lo asigna la directiva manualmente después de revisar
  el título (mismo flujo de 4 pasos de la sección anterior).

Cuando exista el Registro Nacional real, el paso natural es que el QR pase a apuntar a una URL
de verificación (`registro.html?id=CGG-AAAA-####`) en vez de repetir los datos en texto plano.
Esa es exactamente la credencial que ya muestra `socios.html` (ver "Portal de Socios") una vez
que la persona tiene su fila real en la base de datos.

## Portal de Socios

Login con correo y contraseña (Supabase Auth) para socios ya incorporados. Una vez dentro:

- `socios.html`: credencial digital real, con QR que apunta a `registro.html?id=<numero>` para
  verificarla públicamente.
- `socios-directorio.html`: busca a otros socios por nombre o capítulo regional. Muestra
  únicamente número de colegiado, nombre, capítulo y estado — nunca RUT ni correo.
- `socios-empleos.html`: ofertas laborales, cargadas por la directiva.
- `socios-beneficios.html`: convenios/beneficios para socios, cargados por la directiva.

**Cómo funciona técnicamente:** el sitio sigue siendo estático — el navegador habla
directamente con [Supabase](https://supabase.com) (Postgres + Auth) usando la librería
`@supabase/supabase-js` vía CDN, igual que `qrcode` en `unete.html`. No hay ninguna función
serverless nueva para esto. La URL y el "anon key" de Supabase están directamente en
`templates/partials/supabase-config.mustache` — no son secretos, la protección real de los
datos la hacen las políticas de Row Level Security (RLS) de la base de datos, definidas en
`supabase/schema.sql`.

**Para dejarlo funcionando (una sola vez):**

1. Crear un proyecto en [supabase.com](https://supabase.com).
2. Reemplazar `SUPABASE_URL` y `SUPABASE_ANON_KEY` en `templates/partials/supabase-config.mustache`
   por los del proyecto (Project Settings → API), y correr `npm run build`.
3. Correr el contenido de `supabase/schema.sql` en el SQL Editor de Supabase. Ese archivo trae,
   en comentarios, cómo verificar que la vista `directorio_publico` quedó bien configurada
   (crítico para que el directorio no filtre RUT/correo, ver el archivo para el detalle).
4. Migrar a los socios actuales: completar un `.env` local (a partir de `.env.example`) con
   `SUPABASE_URL` y el `service_role key` del proyecto, armar un CSV con los socios reales, y
   correr `node scripts/migrar-socios.js ruta/al/archivo.csv` (ver comentarios en
   `scripts/migrar-socios.js` para el formato exacto). Esto crea la cuenta de cada socio
   (Supabase les manda un correo para elegir su contraseña) y su fila en `socios`.
5. Para altas nuevas de ahí en adelante, la directiva repite el paso 4 para una persona (o usa
   directamente "Invite user" en el panel de Supabase + agrega la fila en la tabla `socios`
   desde el Table Editor). No hay panel de administración propio todavía — cargar ofertas
   laborales y beneficios también se hace directo desde el Table Editor de Supabase.

## Publicidad de auspiciadores

`publicidad.html` es la misma idea que la cuota de incorporación, pero para empresas: ofrece
espacio (banner, ficha de directorio, mención en boletín) a cambio de un aporte. No tiene
precio ni medio de pago definido, es una propuesta de estructura para que la directiva decida
planes y tarifas antes de activarla.

## Contenido real vs. pendiente

Los datos institucionales confirmados (fundación 1983, N° de Asociación Gremial 1153, misión,
visión, principios, gobernanza, comisiones técnicas, Directorio vigente, correo oficial) se
tomaron de dos documentos internos reales del Colegio compartidos para este trabajo:

- *Política del Colegio de Geógrafas y Geógrafos de Chile al 2050* (aprobada en Asamblea
  Ordinaria del 20 de junio de 2026).
- *Primera Asamblea Ordinaria* (presentación de junio de 2026, con el Directorio vigente y el
  correo oficial).

Lo que falta y quedó marcado explícitamente como pendiente (no se inventó ningún dato):

- **Premio Nacional de Geografía**: no existe formalmente todavía.
- **Reglamento de Premios y Distinciones**: en desarrollo, sin aprobar.
- **Registro Nacional real**: `registro.html` sigue siendo una demo con 3 IDs ficticios. La base
  de datos y el Portal de Socios ya existen (ver "Portal de Socios"); falta correr esa
  configuración y migrar a los socios reales para conectar `registro.html` a los datos reales.
- **Composición actual del Tribunal Ético y texto del código de ética**: pendientes de
  confirmación.
- **Postgrado y diplomados de Geografía**: sin listar, no hay datos verificados que publicar.
- **PDFs de la Política, los Boletines N°1 y N°2, y los Estatutos**: se listan por nombre en
  Documentos, pero los archivos deben ser cargados por la directiva.
- **Precios y medio de pago de Publicidad**: a definir por la directiva.
- **Logo oficial**: el sitio hoy usa un ícono genérico (contorno más punto), no el sello real
  del Colegio. Falta que la directiva pase el archivo del logo para reemplazarlo.
- **Dominio definitivo**: `regiones.html` sugiere `geografos.cl` como raíz (para que los
  subdominios regionales queden limpios); antes se había sugerido `colegiodegeografos.cl`. A
  decidir por la directiva.

No se publicaron los correos personales de los distintos grupos de trabajo que aparecían en la
planificación interna del Colegio: solo se usa el correo institucional
(`agcolegiodegeografosygeografas@gmail.com`).

## Configuración del pago (cuota de incorporación)

Copiar `.env.example` a `.env` y completar:

```
MP_ACCESS_TOKEN=  # Access Token de la cuenta MercadoPago OFICIAL del Colegio
```

Muy importante: este debe ser el Access Token de una cuenta de MercadoPago que la directiva
controle, no una personal, porque va a recibir cobros reales de $20.000 CLP a nombre del
Colegio. Mientras `MP_ACCESS_TOKEN` no esté configurado (ni en local ni en Vercel), el botón
"Pagar cuota de incorporación" responde "Servidor no configurado" y no cobra nada.

En Vercel: Project Settings → Environment Variables → agregar `MP_ACCESS_TOKEN`.

## Ver el sitio localmente

```bash
node dev-server.js
```

Abre `http://localhost:3000`. El pago de la cuota funciona de verdad si `.env` tiene un
`MP_ACCESS_TOKEN` válido; si no, falla de forma controlada. El resto del sitio (incluyendo el
buscador demo de `registro.html`) funciona igual sirviéndolo con cualquier servidor estático:

```bash
npx serve .
```

## Contribuir

Todo cambio va en una rama y llega por pull request; nadie commitea directo a `main`. Las
convenciones de ramas, commits y changelog están en [`AGENTS.md`](AGENTS.md). Antes de abrir el
PR hay que correr `npm run build` y dejar en el mismo commit las plantillas y los `.html`
generados.

Las decisiones de contenido (datos institucionales, precios, dominio, logo) no se resuelven en
un PR: las toma la directiva del Colegio.

## Licencia

`UNLICENSED`. Repositorio privado del Colegio de Geógrafas y Geógrafos de Chile A.G.
