# Changelog

Todos los cambios notables de este proyecto se documentan en este archivo.

El formato sigue [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/)
y el versionado sigue [Versionado Semántico](https://semver.org/lang/es/).

## [1.3.1] - 2026-12-27

### Added

- Archivos base que el repo no tenía: `AGENTS.md` con las reglas del proyecto, `CLAUDE.md` con
  lo propio de Claude Code, y `.github/` con el check de changelog, el escaneo de seguridad
  (zizmor y gitleaks), la etiqueta por versión y Dependabot para las Actions. Copiados de las
  plantillas comunes, con las Actions fijadas por SHA y permisos mínimos.
- Secciones `Contribuir` y `Licencia` en el README, que no las tenía.

### Changed

- La licencia declarada pasa de `ISC`, que era el valor por omisión de npm, a `UNLICENSED`, que
  es lo que corresponde a un repositorio privado del Colegio.
- `.gitignore` ignora `.vscode/`, para que una configuración de editor no entre al repo.

### Fixed

- El README se contradecía sobre dónde se publica el sitio: decía que lo sirve GitHub Pages
  mientras el resto del archivo configura Vercel. Comprobado contra el repositorio: GitHub Pages
  está activo y despliega `main` en <https://dannlebeau.github.io/colegio-geografos/>, con el
  sitio público. Queda escrito eso y, con ello, que ahí el pago de la cuota no puede funcionar,
  porque Pages no corre `api/crear-preferencia.js` y además `unete.html` la llama en una ruta
  desde la raíz del dominio que bajo `/colegio-geografos/` no apunta al proyecto.

## [1.2.0] - 2026-12-27

### Added

- Enlace propio para cada una de las 27 comisiones de la Cámara, tomado del listado oficial de
  camara.cl: el nombre lleva al detalle de sus integrantes. Se suma el número oficial de cada
  comisión, en la página y en `docs/comisiones-congreso.md`, y la mención de las otras siete
  entradas del listado (Control de Inteligencia, tres subcomisiones, Revisora de Cuentas, Ética
  y Transparencia, y Régimen Interno).

### Fixed

- Dos nombres de comisión que venían de prensa y estaban mal: la 13 es "Economía, Fomento;
  Micro, Pequeña y Mediana Empresa; Protección de los Consumidores y Turismo" y la 16 figura
  como "la Familia" en el listado oficial.
- Las comisiones de la Cámara son de 13 diputadas y diputados; el texto no lo decía y podía
  leerse como si fueran de cinco, que es el número del Senado.
- En pantallas angostas la columna de horario ya no se corta: ahora se oculta la del número y el
  horario puede ocupar dos líneas.

## [1.1.0] - 2026-12-27

### Added

- Página `congreso.html` ("Seguimiento legislativo"), con las 27 comisiones permanentes de cada
  cámara, su atingencia para la profesión, el horario de sesión en la Cámara, el numeral del
  Reglamento en el Senado, las asimetrías entre ambas y los temas a seguir. Enlaza la agenda de
  citaciones de camara.cl, el índice de comisiones de senado.cl y la página de la Comisión de
  Medio Ambiente y Recursos Naturales, único identificador verificado hasta ahora.

### Changed

- El menú de navegación suma el enlace "Congreso" entre "Estudios" y "Beneficios", y con eso se
  regeneran las 18 páginas que incluyen el nav.

## [1.0.2] - 2026-12-27

### Added

- `docs/comisiones-congreso.md`: catastro de las comisiones permanentes de la Cámara de
  Diputadas y Diputados (período 2026-2030, con día y hora de sesión) y del Senado (artículo
  27 de su Reglamento), con la atingencia de cada una para la geografía, las asimetrías entre
  ambas cámaras, los temas a monitorear y una tabla de seguimiento legislativo. Insumo del
  punto 1.4 del plan de trabajo gremial.

## [1.0.1] - 2026-12-27

### Added

- `docs/plan-gremial-2026.md`: prompt del plan de trabajo gremial (representación ante
  autoridades, defensa de socios, ética profesional y revista científica), archivado sin
  editar para ejecutarlo y revisarlo jurídicamente antes de presentarlo a la directiva.
- `CHANGELOG.md`, con el estado previo del repositorio registrado como 1.0.0.

## [1.0.0] - 2026-07-28

### Added

- Propuesta de sitio para el Colegio de Geógrafas y Geógrafos de Chile A.G.: 11 páginas
  generadas con Mustache desde `templates/`, menú Institución, capítulos regionales,
  publicidad, estudios, afiliación con pago vía MercadoPago, credencial digital con QR y
  guía de uso responsable de IA en el ejercicio profesional.

[1.3.1]: https://github.com/dannlebeau/colegio-geografos/compare/v1.3.0...v1.3.1
[1.2.0]: https://github.com/dannlebeau/colegio-geografos/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/dannlebeau/colegio-geografos/compare/v1.0.2...v1.1.0
[1.0.2]: https://github.com/dannlebeau/colegio-geografos/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/dannlebeau/colegio-geografos/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/dannlebeau/colegio-geografos/releases/tag/v1.0.0
