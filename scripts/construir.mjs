// Genera public/index.html a partir de src/plantilla.html src/datos.json, src/proyectos.json y src/votos.json
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const leer = f => JSON.stringify(JSON.parse(readFileSync(f, 'utf8')));
const datos = leer('src/datos.json'), proyectos = leer('src/proyectos.json'), votos = leer('src/votos.json');
if ((datos + proyectos + votos).includes('</')) throw new Error('Los datos no pueden contener "</"');

const html = readFileSync('src/plantilla.html', 'utf8')
  .replace(/<meta name="claude:search".*?>\n/, '')
  .replace('/*DATA*/[]', () => datos)
  .replace('/*PROY*/{}', () => proyectos)
  .replace('/*VOTOS*/{}', () => votos);

mkdirSync('public', { recursive: true });
writeFileSync('public/index.html', html);
cpSync('src/iconos', 'public', { recursive: true });
