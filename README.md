# patrimonio-col

**https://patrimonio-del-congreso.vercel.app**

Página con lo que tienen y lo que hacen los congresistas de Colombia (2026-2030): 102 senadores y 182 representantes, según las listas oficiales. Solo usa fuentes del Estado.

El patrimonio sale de la [Consulta Ciudadana de Función Pública](https://www.funcionpublica.gov.co/fdci/consultaCiudadana/index), consultada el 23 de diciembre de 2026:

- El patrimonio y las deudas (`r` en los datos) son los de la declaración de renta ante la DIAN: casillas 29, 30 y 31. Hay cifras de 238 de los 284.
- Los bienes detallados y los ingresos (`k`) son los de la declaración de la Ley 2013 de 2019. Hay cifras de 250.

Lo demás (`o` en los datos) sale de:

- Comisiones, contacto, proyectos, control político, votos e informes: páginas del Senado, de la Cámara y Leyes del Senado.
- Asistencia a plenarias de la Cámara: datos.gov.co, conjunto `48i3-vuny`.
- Estudios (`ed`): perfiles del Congreso, hojas de vida del SIGEP de Función Pública y boletines de prensa del Senado. Hay datos de 239 de los 284.
- Actividad de las empresas: registro mercantil (Confecámaras) en datos.gov.co, conjunto `c82u-588k`.
- Cuentas de campaña (`cp`): Cuentas Claras del Consejo Nacional Electoral, formularios 6B, 6.1B, 6.2B y 7.2B de Congreso y CITREP 2026, consultados el 24 de diciembre de 2026.
- Votaciones de plenaria (`vo`, una letra por votación de `src/votos.json`: S, N, D si la Gaceta pone a la persona en ambos lados, y - si no aparece): registros de la Cámara y actas de la Gaceta del Congreso.
- Condenas: comunicados de la Corte Suprema de Justicia.

No se incluyen cédulas, direcciones ni nombres de familiares.

## Archivos

- `src/datos.json`: un congresista por línea. Los valores están en millones de pesos.
- `src/proyectos.json`: proyectos de ley y proposiciones, que los congresistas citan por posición.
- `src/votos.json`: las votaciones de cada cámara, con fecha, resultado y fuente.
- `src/plantilla.html`: la página.
- `src/iconos/`: el ícono de la pestaña y del celular.
- `scripts/construir.mjs`: los une y genera `public/index.html`.

## Verla en tu computador

```
node scripts/construir.mjs
```

Luego abre `public/index.html`.

## Publicación

Vercel publica cada cambio que llega a la rama `main`.
