# Colegio de Geógrafos y Geógrafas de Chile — Propuesta de sitio

**Esto es un mockup**, no el sitio oficial del Colegio. El sitio actual sigue siendo
[geografoschile.weebly.com](https://geografoschile.weebly.com/). Esta es una propuesta de
diseño para modernizar esa presencia web, pensada para mostrarle a la directiva — no reemplaza
nada todavía.

## Qué incluye

- `index.html` — landing de una sola página: quiénes somos, beneficios de asociarse, campo
  laboral del geógrafo, recursos institucionales, cómo afiliarse y contacto.
- `acerca-de.html` — historia y misión del Colegio con más detalle.
- `privacidad.html` — política de privacidad **de referencia** (el sitio todavía no tiene
  formulario de afiliación ni backend real; describe qué aplicaría cuando lo tenga).

Sitio 100% estático (HTML + CSS inline, sin build, sin dependencias de Node) — pensado para
alojarse en GitHub Pages sin configuración adicional.

## Contenido real vs. pendiente

Los datos institucionales que sí están confirmados (año de fundación 1983, N° de Asociación
Gremial 1153, ~1.500 geógrafos titulados, 261 colegiados, miembro fundador de la Federación de
Colegios Profesionales de Chile, y la misión textual del Colegio) se tomaron del sitio actual.

Lo que falta y quedó marcado explícitamente como pendiente (no se inventó ningún dato):

- **Estatutos, directiva vigente, actas de reuniones y noticias** — la sección "Recursos
  institucionales" los deja como "contenido a cargo de la directiva".
- **Datos de contacto oficiales** (correo, teléfono, dirección) — solo se referencia el
  handle social `@GeografosChile` encontrado en el sitio actual.
- **Dominio definitivo** — se sugiere algo como `colegiodegeografos.cl`, a decidir.

## Ver el sitio

Abrir `index.html` directamente en el navegador, o servirlo con cualquier servidor estático:

```bash
npx serve .
```
