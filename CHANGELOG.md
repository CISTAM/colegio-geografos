# Changelog

Todos los cambios notables de este proyecto se documentan en este archivo.

El formato sigue [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/)
y el versionado sigue [Versionado Semántico](https://semver.org/lang/es/).

## [1.4.0] - 2026-12-27

### Added

- Sección "Qué es cada cámara y qué puede hacer" en la página Congreso, con una ficha por cámara
  (integrantes, distritos o circunscripciones, duración y renovación), sus atribuciones exclusivas
  según los artículos 52 y 53 de la Constitución, y un esquema de cinco pasos de cómo se hace una
  ley que marca dónde puede entrar un gremio.
- Minuta tipo para presentarse ante una comisión: la estructura completa en la página, con botón
  para copiarla, y el documento `docs/minuta-tipo.md` con las reglas para escribirla.
- `docs/comisiones-congreso.md` gana la sección "Qué hace cada cámara", con la regla de cámara de
  origen del artículo 65 y lo que eso implica: en todo proyecto con gasto la primera puerta es la
  Cámara, y un cambio de límites regionales no lo puede iniciar un parlamentario.
- Dos pestañas nuevas en la página y las dos existentes renombradas, para distinguir la
  explicación de las nóminas de comisiones.

### Fixed

- La página afirmaba que una solicitud de audiencia por Ley de Lobby 20.730 "se responde en 3 días
  hábiles". El texto de la ley fija **diez** días hábiles. El plazo de tres días aparece en fichas de
  trámite de varios servicios, pero no se pudo rastrear a una norma, así que queda marcado como
  [VERIFICAR] en vez de afirmado.

## [1.3.0] - 2026-12-27

### Added

- Enlace propio para cada una de las 27 comisiones permanentes del Senado, tomado del listado
  oficial de senado.cl: el nombre lleva a la ficha de la comisión. Se agregan, además, la
  Comisión Especial Mixta de Presupuestos y la Comisión Especial de Zonas Extremas y Territorios
  Especiales, que el Reglamento no enumera entre las permanentes pero el sitio sí lista.
- Queda anotada en `docs/comisiones-congreso.md` una contradicción de la fuente oficial: la
  página del Senado afirma que existen 24 comisiones permanentes mientras su propio listado
  muestra 28.

### Fixed

- La asimetría de zonas extremas estaba mal descrita: se decía que el Senado no tiene
  equivalente, cuando sí tiene una comisión especial de zonas extremas y territorios especiales,
  aunque no sea permanente.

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

[1.4.0]: https://github.com/dannlebeau/colegio-geografos/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/dannlebeau/colegio-geografos/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/dannlebeau/colegio-geografos/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/dannlebeau/colegio-geografos/compare/v1.0.2...v1.1.0
[1.0.2]: https://github.com/dannlebeau/colegio-geografos/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/dannlebeau/colegio-geografos/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/dannlebeau/colegio-geografos/releases/tag/v1.0.0
