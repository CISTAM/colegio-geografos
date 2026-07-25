// Genera los .html finales (en la raíz del proyecto) a partir de las plantillas
// Mustache en templates/pages, usando los partials de templates/partials
// (nav, footer, head compartido). GitHub Pages sirve los .html generados,
// no las plantillas, por eso hay que correr esto y commitear el resultado
// cada vez que se edite algo en templates/.
//
// Uso: npm run build
const fs = require('fs');
const path = require('path');
const Mustache = require('mustache');

const ROOT = __dirname;
const PARTIALS_DIR = path.join(ROOT, 'templates', 'partials');
const PAGES_DIR = path.join(ROOT, 'templates', 'pages');

const partials = {};
for (const file of fs.readdirSync(PARTIALS_DIR)) {
  if (!file.endsWith('.mustache')) continue;
  const name = path.basename(file, '.mustache');
  partials[name] = fs.readFileSync(path.join(PARTIALS_DIR, file), 'utf8');
}

let count = 0;
for (const file of fs.readdirSync(PAGES_DIR)) {
  if (!file.endsWith('.mustache')) continue;
  const name = path.basename(file, '.mustache');
  const template = fs.readFileSync(path.join(PAGES_DIR, file), 'utf8');
  const output = Mustache.render(template, {}, partials);
  fs.writeFileSync(path.join(ROOT, `${name}.html`), output);
  console.log(`✅ ${name}.html`);
  count++;
}

console.log(`\n${count} páginas generadas.`);
