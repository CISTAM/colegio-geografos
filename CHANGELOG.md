# Changelog

Todos los cambios notables de este proyecto se documentan en este archivo.

El formato sigue [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/)
y el versionado sigue [Versionado Semántico](https://semver.org/lang/es/).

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

[1.1.0]: https://github.com/dannlebeau/colegio-geografos/compare/v1.0.2...v1.1.0
[1.0.2]: https://github.com/dannlebeau/colegio-geografos/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/dannlebeau/colegio-geografos/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/dannlebeau/colegio-geografos/releases/tag/v1.0.0
