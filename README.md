# patrimonio-col

**https://patrimonio-del-congreso.vercel.app**

Página con el salario, el patrimonio, los bienes, las deudas y los ingresos que declaran los 285 congresistas de Colombia (2026-2030).

Los montos salen de la declaración de bienes y rentas de la Ley 2013 de 2019, consultada en la [Consulta Ciudadana de Función Pública](https://www.funcionpublica.gov.co/fdci/consultaCiudadana/index) el 23 de diciembre de 2026. Hay cifras de 252 de los 285. No se incluyen cédulas, direcciones ni nombres de familiares.

## Archivos

- `src/datos.json`: un congresista por línea. Los valores están en millones de pesos.
- `src/plantilla.html`: la página.
- `scripts/construir.mjs`: une los dos y genera `public/index.html`.

## Verla en tu computador

```
node scripts/construir.mjs
```

Luego abre `public/index.html`.

## Publicación

Vercel publica cada cambio que llega a la rama `main`.
