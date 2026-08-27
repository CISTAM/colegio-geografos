// Script de UNA SOLA VEZ para migrar socios reales (planilla/export del sitio
// Weebly actual) a Supabase: crea su fila en la tabla `socios` y, si tiene
// correo, además le crea su cuenta de acceso (invitación por correo). No se
// despliega, no lo usa el sitio ni build.js/dev-server.js — se corre a mano
// desde la máquina de quien administra el proyecto de Supabase.
//
// Uso:
//   1. Copiar .env.example a .env y completar SUPABASE_URL y
//      SUPABASE_SERVICE_ROLE_KEY (Supabase → Project Settings → API →
//      "service_role" — NUNCA el anon key, y NUNCA subir este valor a git).
//   2. npm install
//   3. node scripts/migrar-socios.js ruta/al/archivo.csv
//
// El CSV debe tener estas columnas:
//   numero_socio_legal, nombre, anio_titulo, universidad, correo (opcional),
//   rut (opcional), grado_academico (opcional), capitulo_regional (opcional),
//   estado (opcional, default "activo"), fecha_incorporacion (opcional)
//
// - `correo` es opcional: si viene vacío, la fila se crea igual en `socios`
//   (visible en el Directorio) pero sin cuenta de acceso al portal. Se le
//   puede invitar más adelante volviendo a correr el script con esa fila ya
//   con el correo completado.
// - `numero_socio_legal` es el correlativo legal del Colegio (101, 102...),
//   NUNCA se inventa ni se reutiliza. Debe ser único en todo el CSV.
// - `numero_colegiado` (el identificador del portal/QR) se calcula acá
//   mismo con el formato CGG-<SIGLA_UNIVERSIDAD>-<AÑO_TITULO>-<NUMERO_LEGAL>
//   (ej: CGG-UCH-1979-101) — por eso anio_titulo y universidad son
//   obligatorios para poder migrar una fila; si faltan, esa fila queda
//   pendiente y se reporta al final sin bloquear al resto.
const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');
const { createClient } = require('@supabase/supabase-js');

function cargarEnv() {
  const envPath = path.join(__dirname, '..', '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)\s*$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].trim();
    }
  }
}
cargarEnv();

const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('❌ Falta SUPABASE_URL y/o SUPABASE_SERVICE_ROLE_KEY en tu .env local.');
  process.exit(1);
}

const csvPath = process.argv[2];
if (!csvPath) {
  console.error('Uso: node scripts/migrar-socios.js ruta/al/archivo.csv');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

// Ajustar/ampliar este mapeo si aparecen universidades nuevas en futuras
// migraciones. La clave se compara ya normalizada a solo letras mayúsculas
// sin tildes/espacios/puntos (ver normalizarUniversidad) porque la planilla
// original escribe la misma universidad de formas distintas (p.ej.
// "U.DE CHILE" vs "U. DE CHILE") y esto las hace calzar igual.
const SIGLAS_UNIVERSIDAD = {
  'UDECHILE': 'UCH',
  'PUCATOLICADECHILE': 'PUC',
  'UCATOLICADEVALPARAISO': 'PUCV',
  'UBOLIVARIANA': 'UBO',
  'UDECONCEPCION': 'UDEC',
  'UDETARAPACA': 'UTA',
  'UDEPLAYAANCHA': 'UPLA',
  'UDELNORTEANTOFAGASTA': 'UCN',
  'UDESAOPAULO': 'USP',
  'UCENTRALDEVENEZUELA': 'UCV-VE',
};

function normalizarUniversidad(texto) {
  return texto
    .normalize('NFD').replace(/[̀-ͯ]/g, '') // saca tildes
    .toUpperCase()
    .replace(/[^A-Z]/g, ''); // deja solo letras, para que no importen puntos/espacios
}

function siglaDeUniversidad(universidad) {
  if (!universidad) return null;
  return SIGLAS_UNIVERSIDAD[normalizarUniversidad(universidad)] || null;
}

function mapearFila(fila) {
  return {
    numero_socio_legal: fila.numero_socio_legal?.trim(),
    nombre: fila.nombre?.trim(),
    anio_titulacion: fila.anio_titulo?.trim(),
    universidad: fila.universidad?.trim(),
    correo: fila.correo?.trim() || null,
    rut: fila.rut?.trim() || null,
    grado_academico: fila.grado_academico?.trim() || null,
    capitulo_regional: fila.capitulo_regional?.trim() || null,
    estado: fila.estado?.trim() || 'activo',
    fecha_incorporacion: fila.fecha_incorporacion?.trim() || null,
  };
}

async function obtenerUsuarioPorCorreo(correo) {
  // No hay un "getUserByEmail" directo en supabase-js; se pagina la lista de
  // usuarios y se busca. Para listas grandes de socios, subir perPage.
  const { data, error } = await supabase.auth.admin.listUsers({ perPage: 1000 });
  if (error) throw error;
  return data.users.find((u) => u.email?.toLowerCase() === correo.toLowerCase()) || null;
}

async function migrarFila(filaCruda, numeroFila) {
  const socio = mapearFila(filaCruda);

  if (!socio.numero_socio_legal || !socio.nombre) {
    return { ok: false, fila: numeroFila, motivo: 'Falta numero_socio_legal o nombre' };
  }

  if (!socio.anio_titulacion || !socio.universidad) {
    return {
      ok: false, pendiente: true, fila: numeroFila,
      motivo: `Falta año de título y/o universidad — no se puede calcular su número de colegiado (${socio.nombre})`,
    };
  }

  const sigla = siglaDeUniversidad(socio.universidad);
  if (!sigla) {
    return {
      ok: false, pendiente: true, fila: numeroFila,
      motivo: `Universidad "${socio.universidad}" no está en el mapeo de siglas (${socio.nombre}) — agregarla en SIGLAS_UNIVERSIDAD`,
    };
  }

  const numeroColegiado = `CGG-${sigla}-${socio.anio_titulacion}-${socio.numero_socio_legal}`;

  let userId = null;
  if (socio.correo) {
    let usuario = await obtenerUsuarioPorCorreo(socio.correo);
    if (!usuario) {
      const { data, error } = await supabase.auth.admin.inviteUserByEmail(socio.correo);
      if (error) return { ok: false, fila: numeroFila, motivo: `Error invitando: ${error.message}` };
      usuario = data.user;
    }
    userId = usuario.id;
  }

  const { error: upsertError } = await supabase.from('socios').upsert({
    user_id: userId,
    numero_socio_legal: parseInt(socio.numero_socio_legal, 10),
    numero_colegiado: numeroColegiado,
    nombre: socio.nombre,
    correo: socio.correo,
    rut: socio.rut,
    universidad: socio.universidad,
    grado_academico: socio.grado_academico,
    anio_titulacion: parseInt(socio.anio_titulacion, 10) || null,
    capitulo_regional: socio.capitulo_regional,
    estado: socio.estado,
    ...(socio.fecha_incorporacion ? { fecha_incorporacion: socio.fecha_incorporacion } : {}),
  }, { onConflict: 'numero_socio_legal' });

  if (upsertError) return { ok: false, fila: numeroFila, motivo: `Error guardando en socios: ${upsertError.message}` };

  return {
    ok: true, fila: numeroFila, numero_colegiado: numeroColegiado,
    conCuenta: Boolean(socio.correo),
  };
}

async function main() {
  const contenido = fs.readFileSync(csvPath, 'utf8');
  const filas = parse(contenido, { columns: true, skip_empty_lines: true, trim: true });

  // Antes de escribir nada: si dos filas del CSV comparten el mismo
  // numero_socio_legal, se detiene todo — ese número no puede repetirse.
  const numerosVistos = new Map();
  const duplicados = [];
  filas.forEach((fila, i) => {
    const numero = fila.numero_socio_legal?.trim();
    if (!numero) return;
    if (numerosVistos.has(numero)) {
      duplicados.push({ numero, filas: [numerosVistos.get(numero), i + 2] });
    } else {
      numerosVistos.set(numero, i + 2);
    }
  });
  if (duplicados.length) {
    console.error('❌ Hay números de socio legal repetidos en el CSV, corrígelos antes de migrar:');
    duplicados.forEach((d) => console.error(`   N° ${d.numero} aparece en las filas ${d.filas.join(' y ')}`));
    process.exit(1);
  }

  console.log(`Migrando ${filas.length} filas desde ${csvPath}…\n`);

  const resultados = [];
  for (let i = 0; i < filas.length; i++) {
    const resultado = await migrarFila(filas[i], i + 2); // +2: fila 1 es el encabezado
    resultados.push(resultado);
    if (resultado.ok) {
      console.log(`✅ Fila ${resultado.fila}: ${resultado.numero_colegiado}${resultado.conCuenta ? '' : ' (sin cuenta de acceso todavía)'}`);
    } else if (resultado.pendiente) {
      console.log(`⏸️  Fila ${resultado.fila}: ${resultado.motivo}`);
    } else {
      console.log(`❌ Fila ${resultado.fila}: ${resultado.motivo}`);
    }
  }

  const exitosas = resultados.filter((r) => r.ok).length;
  const pendientes = resultados.filter((r) => r.pendiente).length;
  const fallidas = resultados.length - exitosas - pendientes;

  console.log(`\n${exitosas}/${filas.length} filas migradas correctamente.`);
  if (pendientes) console.log(`${pendientes} filas pendientes por datos incompletos (⏸️ arriba) — complétalas y vuelve a correr el script solo con esas.`);
  if (fallidas) console.log(`${fallidas} filas con error (❌ arriba) — revísalas y vuelve a correr (las ya migradas se actualizan, no se duplican).`);
}

main().catch((err) => {
  console.error('❌ Error inesperado:', err.message);
  process.exit(1);
});
