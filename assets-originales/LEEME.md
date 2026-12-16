# Assets originales — Luciérnaga (rama main, commit 346399f)

Copia íntegra de `public/` + íconos de `src/app/`. Estructura de carpetas = rutas que usa la web
(ej. `images/servicios/crisis.mp4` se sirve en `/images/servicios/crisis.mp4`).

## Marca
- `marca/icon.png`, `marca/apple-icon.png` (íconos de la app), `favicon.png`, `logo1.png`, `logo2.png`
- Tipografías (Google Fonts vía next/font): **League Spartan** (títulos, 400–900) y **Public Sans** (texto, 300–700)
- Paleta (globals.css):
  - Fondo `#010b14` · Tarjetas `#041424`
  - Azul corporativo `#023566` · Azul eléctrico `#1F3FEA`
  - Magenta `#F33869` · Amarillo "luz" `#FFED00`
  - Texto `#E2E8F0` / `#94A3B8`

## Carpetas
- `escena1.mp4`, `escena2.mp4` — videos de la intro/hero
- `images/servicios` — videos de servicios (los más pesados, 13–24 MB c/u)
- `images/webs` — previews en video del portafolio web
- `images/blog`, `consultorias`, `cursos`, `logos` (clientes), `metodo`, `proyects`, `team`, `ceo.webp`, `fondocontact3.webp`

## No usados por la web
`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` (plantilla de Next.js).

## Externos
- Banderas del formulario de contacto: `https://flagcdn.com/w80/{iso}.png` (CDN externo)
- Textura de ruido `https://grainy-gradients.vercel.app/noise.svg` — **caída (402 DEPLOYMENT_DISABLED)**,
  en la web actual esa textura no carga.
