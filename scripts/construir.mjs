// Genera public/index.html a partir de src/plantilla.html, src/datos.json y src/proyectos.json
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const leer = f => JSON.stringify(JSON.parse(readFileSync(f, 'utf8')));
const datos = leer('src/datos.json'), proyectos = leer('src/proyectos.json');
if ((datos + proyectos).includes('</')) throw new Error('Los datos no pueden contener "</"');

const html = readFileSync('src/plantilla.html', 'utf8')
  .replace(/<meta name="claude:search".*?>\n/, '')
  .replace('/*DATA*/[]', () => datos)
  .replace('/*PROY*/{}', () => proyectos);

mkdirSync('public', { recursive: true });
writeFileSync('public/index.html', html);
cpSync('src/iconos', 'public', { recursive: true });
