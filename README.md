# patrimonio-col

**https://patrimonio-del-congreso.vercel.app**

Página con el patrimonio, las deudas, los bienes y los ingresos que declaran los 285 congresistas de Colombia (2026-2030).

Todo sale de la [Consulta Ciudadana de Función Pública](https://www.funcionpublica.gov.co/fdci/consultaCiudadana/index), consultada el 23 de diciembre de 2026:

- El patrimonio y las deudas (`r` en los datos) son los de la declaración de renta ante la DIAN: casillas 29, 30 y 31. Hay cifras de 239 de los 285.
- Los bienes detallados y los ingresos (`k`) son los de la declaración de la Ley 2013 de 2019. Hay cifras de 252.

No se incluyen cédulas, direcciones ni nombres de familiares.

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
