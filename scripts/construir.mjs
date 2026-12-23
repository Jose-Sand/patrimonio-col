// Genera public/index.html a partir de src/plantilla.html y src/datos.json
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const datos = JSON.stringify(JSON.parse(readFileSync('src/datos.json', 'utf8')));
if (datos.includes('</')) throw new Error('Los datos no pueden contener "</"');

const html = readFileSync('src/plantilla.html', 'utf8')
  .replace(/<meta name="claude:search".*?>\n/, '')
  .replace('/*DATA*/[]', () => datos);

mkdirSync('public', { recursive: true });
writeFileSync('public/index.html', html);
